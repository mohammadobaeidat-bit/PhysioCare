import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { ChatMessage } from '@/src/types';
import { cn } from '@/src/lib/utils';
import { useTranslation } from 'react-i18next';
import { getReply } from '@/server/data/chatbotRules'; // ← عدّل المسار إذا لزم

export default function Chatbot() {
  const { t, i18n } = useTranslation();
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    { role: 'model', text: t('chatbot.welcome') }
  ]);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    // محاكاة تأخير بسيط لإظهار مؤشر التحميل
    await new Promise(res => setTimeout(res, 600));

    const lang = i18n.language?.startsWith('ar') ? 'ar' : 'en';
    const reply = getReply(userMessage, lang);

    setMessages(prev => [...prev, { role: 'model', text: reply }]);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl border border-teal-100 shadow-2xl overflow-hidden flex flex-col h-[600px]">
      {/* Header */}
      <div className="bg-teal-600 p-6 flex items-center gap-3 text-white">
        <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
          <Bot className="w-6 h-6" />
        </div>
        <div className="text-start">
          <h3 className="font-bold text-lg tracking-tight flex items-center gap-2">
            {t('chatbot.title')}
            <Sparkles className="w-4 h-4 text-teal-200" />
          </h3>
          <p className="text-teal-100 text-xs font-medium">Powered by PhysioCare AI</p>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-teal-50/30 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex gap-3 max-w-[85%]",
                msg.role === 'user' ? "ltr:ml-auto ltr:flex-row-reverse rtl:mr-auto rtl:flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                msg.role === 'user' ? "bg-teal-600 text-white" : "bg-white text-teal-600"
              )}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={cn(
                "p-4 rounded-2xl text-sm leading-relaxed shadow-sm text-start",
                msg.role === 'user'
                  ? "bg-teal-600 text-white ltr:rounded-tr-none rtl:rounded-tl-none"
                  : "bg-white text-gray-700 ltr:rounded-tl-none rtl:rounded-tr-none border border-teal-50"
              )}>
                <div className="markdown-body prose prose-sm max-w-none">
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-white text-teal-600 flex items-center justify-center shadow-sm border border-teal-50">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white p-4 rounded-2xl ltr:rounded-tl-none rtl:rounded-tr-none shadow-sm border border-teal-50 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-teal-600" />
              <span className="text-xs font-medium text-gray-400">...</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-4 bg-white border-t border-teal-50 flex gap-2">
        <input
          type="text"
          placeholder={t('chatbot.placeholder')}
          className="flex-1 px-4 py-3 rounded-xl border border-gray-100 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-teal-600 text-white p-3 rounded-xl hover:bg-teal-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-5 h-5 rtl:rotate-180" />
        </button>
      </form>
    </div>
  );
}
