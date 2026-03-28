import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Search } from 'lucide-react';
import useStore from '../store/useStore';
import { menuItems, categories, restaurant } from '../data/mockData';
import MenuItemCard from './MenuItemCard';
import PiazzettaLogo from './PiazzettaLogo';
import { t } from '../i18n';
import hero from '../assets/hero.jpg';

export default function MenuList() {
  const { activeCategory, setActiveCategory, lang } = useStore();
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const filtered = menuItems.filter(item => {
    const matchCat = activeCategory === 'All' || item.category === activeCategory;
    const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  const grouped = categories.slice(1).reduce((acc, cat) => {
    const items = filtered.filter(i => i.category === cat);
    if (items.length) acc[cat] = items;
    return acc;
  }, {});

  return (
    <div className="pb-4">
      <div className="relative h-52 overflow-hidden rounded-b-3xl">
        <img src={hero} alt="restaurant" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <PiazzettaLogo size={36} />
                <h1 className="text-white text-xl font-bold leading-tight">{restaurant.name}</h1>
              </div>
              <div className="flex items-center gap-1.5 mt-1">
                <Star size={13} className="fill-amber-400 text-amber-400" />
                <span className="text-white text-xs font-medium">4.8</span>
                <span className="text-white/60 text-xs">· Italian · Fine Dining · $</span>
              </div>
            </div>
            <button onClick={() => setShowSearch(s => !s)}
              className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
              <Search size={16} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showSearch && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-4 pt-3">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input autoFocus value={search} onChange={e => setSearch(e.target.value)}
                placeholder={t(lang, 'search_placeholder')}
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-2xl text-sm focus:outline-none shadow-sm" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-2 px-4 py-4 overflow-x-auto">
        {categories.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat
                ? 'bg-[#2D4A3E] text-white shadow-sm'
                : 'bg-white text-gray-600 shadow-sm border border-gray-200'
            }`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="px-4 flex flex-col gap-3">
        <AnimatePresence mode="wait">
          {activeCategory === 'All'
            ? Object.entries(grouped).map(([cat, items]) => (
              <div key={cat} className="flex flex-col gap-3">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mt-1">{cat}</p>
                {items.map(item => <MenuItemCard key={item.id} item={item} />)}
              </div>
            ))
            : filtered.map(item => <MenuItemCard key={item.id} item={item} />)
          }
        </AnimatePresence>
        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-2">🔍</p>
            <p className="text-sm">{t(lang, 'no_dishes')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
