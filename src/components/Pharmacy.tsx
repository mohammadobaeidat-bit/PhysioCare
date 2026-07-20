import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Pill, Activity, Package, Search, Filter, Plus, Minus } from 'lucide-react';
import { Service } from '@/src/types';
import { cn } from '@/src/lib/utils';
import { serviceService } from '@/src/services/serviceService';   //get data from Backend
import { useTranslation } from 'react-i18next';
import { Product } from '@/src/types';
import { productService } from '@/src/services/productService';   //get data from Backend
type PharmacyItem = {       //TypeScript Type
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  icon?: string;
};

export default function Pharmacy() {
  const { t, i18n } = useTranslation();
  const [products, setProducts] = React.useState<PharmacyItem[]>([]);  //Storage of all products
  const [activeCategory, setActiveCategory] = React.useState<string>('All');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [cart, setCart] = React.useState<Record<string, number>>({});

  React.useEffect(() => {
  const fetchProducts = async () => {
    try {
      const oldProducts = await productService.getAll(activeCategory);       //get products
      const newServices = await serviceService.getAll();                     //get Services

      const mappedOldProducts: PharmacyItem[] = oldProducts.map((item: any) => ({          //old products
        id: item.id,
        title: item.name,
        description: item.description,
        price: item.price,
        category: item.category,
        image: item.image,
        icon: item.icon,
      }));

      const mappedNewServices: PharmacyItem[] = newServices.map((item: any) => ({
        id: item.id || item._id,
        title: item.title,
        description: item.description,
        price: item.price,
        category: item.category,
        image: item.image,
        icon: item.icon,
      }));

      const allItems = [...mappedOldProducts, ...mappedNewServices];        //دمج البيانات

      const filteredByCategory = allItems.filter((item) => {                //Category Filtering
        if (activeCategory === 'All') return true;
        if (activeCategory === 'Medication') return item.category === 'medication';
        if (activeCategory === 'Equipment') return item.category === 'equipment';
        if (activeCategory === 'Treatment') return item.category === 'treatment';
        return true;
      });

      setProducts(filteredByCategory);
    } catch (error) {
      console.error('Failed to fetch pharmacy items:', error);
    }
  };

  fetchProducts();
}, [activeCategory]);
  const filteredProducts = products.filter((p) => {
  const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
  return matchesSearch;
});
  const addToCart = (id: string) => {                                //add to cart
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {                           //remove from cart
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[id] > 1) newCart[id]--;
      else delete newCart[id];
      return newCart;
    });
  };

  const cartTotal = Object.entries(cart).reduce((total, [id, qty]) => {       //cart Total
    const product = products.find(p => p.id === id);
    return total + (product?.price || 0) * qty;
  }, 0);

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);           //cart count

  const categories = [                                                        //Categories
    { id: 'All', label: t('pharmacy.categories.all'), icon: null },
    { id: 'Medication', label: t('pharmacy.categories.medication'), icon: <Pill className="w-4 h-4" /> },
    { id: 'Equipment', label: t('pharmacy.categories.equipment'), icon: <Package className="w-4 h-4" /> },
    { id: 'Treatment', label: t('pharmacy.categories.treatment'), icon: <Activity className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-12">
      {/* Header & Search */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-teal-900 tracking-tight">{t('pharmacy.title')}</h2>
        <p className="text-gray-500">{t('services.pharmacyDesc')}</p>
        
        <div className="relative mt-8">
          <Search className="absolute ltr:left-4 rtl:right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder={t('pharmacy.search')}
            className="w-full ltr:pl-12 ltr:pr-4 rtl:pr-12 rtl:pl-4 py-4 rounded-2xl border border-teal-100 shadow-sm focus:border-teal-500 focus:ring-4 focus:ring-teal-50 outline-none transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Categories */}                    
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map(cat => (                                        //Categories Rendering
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              "px-6 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2",
              activeCategory === cat.id 
                ? "bg-teal-600 text-white shadow-lg shadow-teal-100" 
                : "bg-white text-teal-700 border border-teal-100 hover:bg-teal-50"
            )}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product, idx) => (                                 //Products Grid
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2, delay: idx * 0.05 }}
              className="bg-white rounded-3xl border border-teal-50 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col group"
            >
              <div className="h-48 bg-teal-50 relative overflow-hidden">
                <img                                                        //image
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 ltr:right-4 rtl:left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-teal-700 uppercase tracking-wider shadow-sm">
                  {product.category}
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col text-start">
                <h3 className="text-lg font-bold text-teal-900 mb-2">{product.title}</h3>
                <p className="text-gray-500 text-sm mb-6 flex-1">{product.description}</p>
                
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl font-bold text-teal-600">{product.price} JOD</span>
                  
                  {cart[product.id] ? (                    //Conditional Rendering
                    <div className="flex items-center gap-3 bg-teal-50 rounded-xl p-1 border border-teal-100">
                      <button 
                        onClick={() => removeFromCart(product.id)}
                        className="w-8 h-8 bg-white text-teal-600 rounded-lg flex items-center justify-center hover:bg-teal-600 hover:text-white transition-colors shadow-sm"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-bold text-teal-900 min-w-[20px] text-center">{cart[product.id]}</span>
                      <button 
                        onClick={() => addToCart(product.id)}
                        className="w-8 h-8 bg-white text-teal-600 rounded-lg flex items-center justify-center hover:bg-teal-600 hover:text-white transition-colors shadow-sm"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(product.id)}
                      className="bg-teal-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-teal-700 transition-all flex items-center gap-2 shadow-md shadow-teal-100"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      {t('pharmacy.addToCart')}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Cart Summary (Floating) */}
      {cartCount > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4"
        >
          <div className="bg-teal-900 text-white p-6 rounded-3xl shadow-2xl flex items-center justify-between border border-teal-800 backdrop-blur-md">
            <div className="flex items-center gap-4">
              <div className="relative">
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-2 ltr:-right-2 rtl:-left-2 bg-teal-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-teal-900">
                  {cartCount}
                </span>
              </div>
              <div className="text-start">
                <p className="text-xs text-teal-400 font-medium">{t('pharmacy.total')}</p>
                <p className="text-xl font-bold">{cartTotal} JOD</p>
              </div>
            </div>
            <button className="bg-teal-600 hover:bg-teal-500 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg">
              {t('pharmacy.checkout')}
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
