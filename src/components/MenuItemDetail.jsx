import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Flame, Plus, Minus, Check, X } from 'lucide-react';
import useStore from '../store/useStore';
import { t } from '../i18n';

export default function MenuItemDetail() {
  const { selectedItem: item, addToCart, screen, setScreen, lang } = useStore();
  const [qty, setQty] = useState(1);
  const [selected, setSelected] = useState([]);
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(false);

  const isOpen = screen === 'itemDetail' && !!item;

  useEffect(() => {
    if (isOpen) { setQty(1); setSelected([]); setNote(''); setAdded(false); }
  }, [item?.id]);

  const close = () => setScreen('menu');

  const toggleCustom = (label) =>
    setSelected(s => s.includes(label) ? s.filter(x => x !== label) : [...s, label]);

  const extra = selected.reduce((s, l) => {
    const c = item?.customizations.find(c => c.label === l);
    return s + (c?.price || 0);
  }, 0);
  const total = item ? (item.price + extra) * qty : 0;

  const handleAdd = () => {
    const allCustomizations = note.trim() ? [...selected, `Note: ${note.trim()}`] : selected;
    addToCart(item, qty, allCustomizations);
    setAdded(true);
    setTimeout(() => { close(); }, 900);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close} className="fixed inset-0 bg-black/50 z-40" />
          <motion.div
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl flex flex-col max-w-lg mx-auto border-t border-gray-100"
            style={{ maxHeight: '90vh' }}>
            <div className="overflow-y-auto flex-1 pb-28">
              <div className="relative h-56 w-full shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-t-3xl rounded-b-3xl" />
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 bg-white/60 rounded-full" />
                <button onClick={close}
                  className="absolute top-4 right-4 w-8 h-8 bg-black/40 rounded-full flex items-center justify-center">
                  <X size={16} className="text-white" />
                </button>
              </div>
              <div className="px-4 pt-4">
                <div className="flex items-start justify-between gap-3 mb-1">
                  <h2 className="text-xl font-bold flex-1 leading-snug">{item.name}</h2>
                  <span className="text-xl font-bold text-[#C4973B] shrink-0">{item.price} Lei</span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>

                {item.calories > 0 && (
                  <div className="flex items-center gap-3 mt-3 flex-wrap">
                    <div className="flex items-center gap-1.5 text-sm text-gray-400">
                      <Flame size={14} className="text-orange-400" />
                      <span>{item.calories} kcal</span>
                    </div>
                    {item.macros && (
                      <>
                        <div className="w-px h-3 bg-gray-200" />
                        {[
                          { label: 'Protein', value: item.macros.protein, color: 'bg-blue-100 text-blue-600' },
                          { label: 'Carbs', value: item.macros.carbs, color: 'bg-amber-100 text-amber-600' },
                          { label: 'Fat', value: item.macros.fat, color: 'bg-rose-100 text-rose-500' },
                        ].map(m => (
                          <span key={m.label} className={`text-xs font-medium px-2 py-0.5 rounded-full ${m.color}`}>
                            {m.value}g {m.label}
                          </span>
                        ))}
                      </>
                    )}
                  </div>
                )}

                <div className="mt-5">
                  <p className="text-sm font-semibold mb-2.5">{t(lang, 'ingredients')}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.ingredients.map(ing => (
                      <span key={ing} className="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded-full">{ing}</span>
                    ))}
                  </div>
                </div>

                {item.allergens.length > 0 && (
                  <div className="mt-4 bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex gap-2.5">
                    <ShieldAlert size={16} className="text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-amber-700">{t(lang, 'allergens')}</p>
                      <p className="text-xs text-amber-600 mt-0.5">{item.allergens.join(', ')}</p>
                    </div>
                  </div>
                )}

                {item.customizations.length > 0 && (
                  <div className="mt-5">
                    <p className="text-sm font-semibold mb-2.5">{t(lang, 'customizations')}</p>
                    <div className="flex flex-col gap-2">
                      {item.customizations.map(c => (
                        <button key={c.label} onClick={() => toggleCustom(c.label)}
                          className={`flex items-center justify-between px-4 py-3 rounded-2xl border text-sm transition ${selected.includes(c.label) ? 'border-[#2D4A3E] bg-gray-50' : 'border-gray-200 bg-white'}`}>
                          <span className={selected.includes(c.label) ? 'font-medium' : ''}>{c.label}</span>
                          <div className="flex items-center gap-2">
                            {c.price > 0 && <span className="text-gray-400 text-xs">+{c.price} Lei</span>}
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${selected.includes(c.label) ? 'border-[#2D4A3E] bg-[#2D4A3E]' : 'border-gray-300'}`}>
                              {selected.includes(c.label) && <Check size={11} className="text-white" />}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-5 mb-2">
                  <p className="text-sm font-semibold mb-2.5">{t(lang, 'special_requests')}</p>
                  <textarea value={note} onChange={e => setNote(e.target.value)}
                    placeholder={t(lang, 'special_requests_placeholder')}
                    rows={3}
                    className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 resize-none outline-none focus:border-gray-400 transition" />
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-4 flex items-center gap-3">
              <div className="flex items-center gap-3 bg-gray-100 rounded-2xl px-4 py-2.5">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="text-gray-600"><Minus size={15} /></button>
                <span className="font-semibold w-4 text-center text-sm">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="text-gray-600"><Plus size={15} /></button>
              </div>
              <button onClick={handleAdd}
                className={`flex-1 py-3.5 rounded-2xl font-semibold text-sm transition flex items-center justify-center gap-2 ${added ? 'bg-green-500 text-white' : 'bg-[#2D4A3E] text-white hover:bg-[#1E3329]'}`}>
                {added ? <><Check size={16} /> {t(lang, 'added')}</> : `${t(lang, 'add_to_table')} · ${total} Lei`}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
