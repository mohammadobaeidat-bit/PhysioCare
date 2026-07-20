import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertCircle, RefreshCcw } from "lucide-react";
import i18n from '@/src/i18n';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {     //Receives props , include state
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {        //It works automatically if an error occurs.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {       //Error recording
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {                                                    //Responsible for the presentation
    if (this.state.hasError) {
      let errorMessage = i18n.t('error.unexpected');
      try {
        const parsedError = JSON.parse(this.state.error?.message || "");         //(Error analysis) , It attempts to convert the error message to JSON.
        if (parsedError.error) {
          errorMessage = `Firestore Error: ${parsedError.error} (${parsedError.operationType} on ${parsedError.path})`; //If successful, it displays a clearer message to the user.
        }
      } catch (e) {                                                  //If it fails 
        errorMessage = this.state.error?.message || errorMessage;   //it displays the original screen
      }

      return (                          //Error screen
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
          <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-red-100 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8 text-red-600" />                        //أيقونة الخطأ
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{i18n.t('error.title')}</h2>            //Error title
            <p className="text-gray-600 mb-8 text-sm leading-relaxed">
              {errorMessage}                                                                              //Description of the error
            </p>
            <button                                                                          //Reload button
              onClick={() => window.location.reload()}                                       //بعيد تحميل الصفحة بالكامل
              className="w-full bg-teal-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-teal-700 transition-all shadow-lg"
            >
              <RefreshCcw className="w-5 h-5" />
              {i18n.t('error.reload')}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;                     //It displays the components inside.
  }
}

export default ErrorBoundary;
