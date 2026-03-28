import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, Pencil, Check } from 'lucide-react';
import useStore from '../store/useStore';
import { t } from '../i18n';

export default function TableCart() {
  const { cartItems, cartViewMode, setCartViewMode, removeFromCart, updateQuantity, setScreen, tableParticipants, currentUser, renameUser, lang } = useStore();
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(currentUser.name);
  const inputRef = useRef(null);

  const commitRename = () => {
    const trimmed = nameInput.trim();
    if (trimmed && trimmed !== currentUser.name) renameUser(currentUser.id, trimmed);
    setEditingName(false);
  };

  const byPerson = tableParticipants.map(u => ({
    user: u,
    items: cartItems.filter(i => i.addedBy.id === u.id),
  })).filter(g => g.items.length > 0);

  const byCategory = ['Antipasti', 'Paste', 'Pizza', 'Risotti', 'Secondi di Pesce', 'Secondi di Carne', 'Dolce', 'Bevande'].map(cat => ({
    cat,
    items: cartItems.filter(i => i.menuItem.category === cat),
  })).filter(g => g.items.length > 0);

  const renderItem = (ci) => (
    <motion.div key={ci.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
      <img src={ci.menuItem.image} alt={ci.menuItem.name} className="w-12 h-12 rounded-xl object-cover" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{ci.menuItem.name}</p>
        {ci.customizations.length > 0 && (
          <p className="text-xs text-gray-400 truncate">{ci.customizations.join(', ')}</p>
        )}
      </div>
      <div className="flex items-center gap-2">
        <button onClick={() => ci.quantity > 1 ? updateQuantity(ci.id, ci.quantity - 1) : removeFromCart(ci.id)}
          className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
          <Minus size={11} />
        </button>
        <span className="text-sm font-medium w-4 text-center">{ci.quantity}</span>
        <button onClick={() => updateQuantity(ci.id, ci.quantity + 1)}
          className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
          <Plus size={11} />
        </button>
        <button onClick={() => removeFromCart(ci.id)} className="w-6 h-6 rounded-full bg-red-50 text-red-400 flex items-center justify-center ml-1">
          <Trash2 size={11} />
        </button>
      </div>
    </motion.div>
  );

  return (
    <div className="pb-32 px-4 pt-4">
      {cartItems.length > 0 && (
        <div className="flex items-center justify-between mb-4 bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold">{t(lang, 'table_cart')}</h2>
          <div className="flex bg-gray-100 rounded-xl p-1 text-xs">
            {['person', 'category'].map(m => (
              <button key={m} onClick={() => setCartViewMode(m)}
                className={`px-3 py-1 rounded-lg capitalize transition ${cartViewMode === m ? 'bg-white shadow text-gray-800 font-medium' : 'text-gray-500'}`}>
                {t(lang, m)}
              </button>
            ))}
          </div>
        </div>
      )}

      {cartItems.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-3">🛒</p>
          <p className="text-sm mb-5">{t(lang, 'cart_empty')}</p>
          <button onClick={() => setScreen('menu')}
            className="bg-[#2D4A3E] text-white px-6 py-3 rounded-2xl text-sm font-semibold hover:bg-[#1E3329] transition">
            {t(lang, 'browse_menu')}
          </button>
        </div>
      ) : (
        <AnimatePresence>
          {cartViewMode === 'person'
            ? byPerson.map(({ user, items }) => (
              <div key={user.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-3 px-4">
                <div className="flex items-center gap-2 pt-3 pb-1">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                    style={{ background: user.color }}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  {user.id === currentUser.id ? (
                    editingName ? (
                      <div className="flex items-center gap-1.5 flex-1">
                        <input ref={inputRef} value={nameInput}
                          onChange={e => setNameInput(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && commitRename()}
                          autoFocus
                          className="text-sm font-semibold border-b border-gray-300 outline-none flex-1 bg-transparent"
                          style={{ color: user.color }} />
                        <button onClick={commitRename}
                          className="w-5 h-5 rounded-full bg-[#2D4A3E] flex items-center justify-center shrink-0">
                          <Check size={11} className="text-white" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 flex-1">
                        <span className="text-sm font-semibold" style={{ color: user.color }}>{user.name}</span>
                        <button onClick={() => { setNameInput(user.name); setEditingName(true); }}
                          className="text-gray-300 hover:text-gray-500 transition">
                          <Pencil size={12} />
                        </button>
                      </div>
                    )
                  ) : (
                    <span className="text-sm font-semibold" style={{ color: user.color }}>{user.name}</span>
                  )}
                  {user.id === currentUser.id && !editingName && (
                    <span className="text-[10px] text-gray-300 ml-auto">{t(lang, 'you')}</span>
                  )}
                </div>
                {user.id === currentUser.id && !editingName && (
                  <p className="text-[10px] text-gray-400 pb-2">{t(lang, 'rename_hint')}</p>
                )}
                {items.map(renderItem)}
              </div>
            ))
            : byCategory.map(({ cat, items }) => (
              <div key={cat} className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-3 px-4">
                <p className="text-sm font-semibold pt-3 pb-1 text-gray-600">{cat}</p>
                {items.map(renderItem)}
              </div>
            ))
          }
        </AnimatePresence>
      )}

      {cartItems.length > 0 && (
        <div className="fixed bottom-16 left-0 right-0 max-w-lg mx-auto bg-white border-t border-gray-100 px-4 py-4">
          <button onClick={() => setScreen('orderReview')}
            className="w-full bg-[#2D4A3E] text-white py-3.5 rounded-2xl font-semibold hover:bg-[#1E3329] transition">
            {t(lang, 'review_order')}
          </button>
        </div>
      )}
    </div>
  );
}
