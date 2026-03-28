import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, User, Share2 } from 'lucide-react';
import useStore from '../store/useStore';
import { t } from '../i18n';

function GuestDot({ user }) {
  return (
    <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0"
      style={{ background: user.color }}>
      {user.name.charAt(0).toUpperCase()}
    </div>
  );
}

function itemShare(ci, alloc, tableParticipants) {
  const itemTotal = ci.menuItem.price * ci.quantity;
  if (!alloc || alloc.bucket === 'personal') return itemTotal;
  if (alloc.bucket === 'table') return itemTotal / tableParticipants.length;
  if (alloc.bucket === 'shared') {
    const count = (alloc.sharedWith?.length || 0) + 1;
    return itemTotal / count;
  }
  return itemTotal;
}

function ItemRow({ ci, allocation, onChange, tableParticipants, currentUser, lang }) {
  const bucket = allocation?.bucket || 'personal';
  const sharedWith = allocation?.sharedWith || [];
  const others = tableParticipants.filter(u => u.id !== currentUser.id);
  const share = itemShare(ci, allocation, tableParticipants);
  const itemTotal = ci.menuItem.price * ci.quantity;

  const BUCKETS = [
    { id: 'personal', labelKey: 'bucket_personal', icon: User },
    { id: 'shared', labelKey: 'bucket_shared', icon: Share2 },
    { id: 'table', labelKey: 'bucket_table', icon: Users },
  ];

  const setBucket = (b) => onChange({ bucket: b, sharedWith: b === 'shared' ? sharedWith : [] });
  const togglePerson = (uid) => {
    const next = sharedWith.includes(uid) ? sharedWith.filter(x => x !== uid) : [...sharedWith, uid];
    onChange({ bucket: 'shared', sharedWith: next });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 mb-3 overflow-hidden">
      <div className="flex items-center gap-3 px-4 pt-3 pb-2">
        <img src={ci.menuItem.image} alt={ci.menuItem.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{ci.menuItem.name}</p>
          <p className="text-xs text-gray-400">x{ci.quantity} · {itemTotal.toFixed(2)} Lei total</p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-sm font-bold text-[#C4973B]">{share.toFixed(2)} Lei</p>
          <p className="text-[10px] text-gray-400">{t(lang, 'your_share_label')}</p>
        </div>
      </div>

      <div className="flex gap-1.5 px-4 pb-3">
        {BUCKETS.map(b => {
          const Icon = b.icon;
          const active = bucket === b.id;
          return (
            <button key={b.id} onClick={() => setBucket(b.id)}
              className={`flex-1 py-2 rounded-xl text-xs font-medium transition border flex flex-col items-center gap-0.5
                ${active ? 'bg-[#2D4A3E] text-white border-[#2D4A3E]' : 'bg-gray-50 text-gray-500 border-gray-100'}`}>
              <Icon size={13} />
              {t(lang, b.labelKey)}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {bucket === 'shared' && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="px-4 pb-3 border-t border-gray-50 pt-2">
              <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-2">{t(lang, 'split_with')}</p>
              <div className="flex flex-wrap gap-2">
                {others.map(u => {
                  const sel = sharedWith.includes(u.id);
                  return (
                    <button key={u.id} onClick={() => togglePerson(u.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs transition
                        ${sel ? 'border-[#2D4A3E] bg-gray-50 text-gray-800 font-medium' : 'border-gray-200 text-gray-500'}`}>
                      <GuestDot user={u} />
                      {u.name}
                    </button>
                  );
                })}
              </div>
              {sharedWith.length === 0 && (
                <p className="text-[10px] text-amber-500 mt-1.5">{t(lang, 'select_person')}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function SplitBill() {
  const { cartItems, tableParticipants, currentUser, setSplitAmount, setSplitAllocations, setScreen, lang } = useStore();
  const myItems = cartItems.filter(i => i.addedBy.id === currentUser.id);

  const BUCKETS = [
    { id: 'personal', labelKey: 'bucket_personal', descKey: 'bucket_personal_desc', icon: User },
    { id: 'shared', labelKey: 'bucket_shared', descKey: 'bucket_shared_desc', icon: Share2 },
    { id: 'table', labelKey: 'bucket_table', descKey: 'bucket_table_desc', icon: Users },
  ];

  const [allocations, setAllocations] = useState(() =>
    Object.fromEntries(myItems.map(ci => [ci.id, { bucket: 'personal', sharedWith: [] }]))
  );

  const setAlloc = (id, val) => setAllocations(a => ({ ...a, [id]: val }));

  const isValid = myItems.every(ci => {
    const a = allocations[ci.id];
    return a.bucket !== 'shared' || a.sharedWith.length > 0;
  });

  const myTotal = myItems.reduce((sum, ci) => sum + itemShare(ci, allocations[ci.id], tableParticipants), 0);

  const handleConfirm = () => {
    setSplitAmount(Math.round(myTotal * 100) / 100);
    setSplitAllocations(allocations);
    setScreen('payment');
  };

  return (
    <div className="px-4 pt-4 pb-40">
      <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-5">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">{t(lang, 'how_splitting')}</p>
        <div className="flex flex-col gap-2.5">
          {BUCKETS.map(b => {
            const Icon = b.icon;
            return (
              <div key={b.id} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                  <Icon size={14} className="text-gray-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-800">{t(lang, b.labelKey)}</p>
                  <p className="text-xs text-gray-400">{t(lang, b.descKey)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-5">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">{t(lang, 'at_table')}</p>
        <div className="flex flex-col gap-2">
          {tableParticipants.map(u => {
            const items = cartItems.filter(i => i.addedBy.id === u.id);
            return (
              <div key={u.id} className="flex items-start gap-3">
                <GuestDot user={u} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium" style={{ color: u.color }}>{u.name}</p>
                    {u.id === currentUser.id && (
                      <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{t(lang, 'you')}</span>
                    )}
                  </div>
                  {items.length === 0
                    ? <p className="text-xs text-gray-300">{t(lang, 'no_items')}</p>
                    : <p className="text-xs text-gray-400 truncate">{items.map(i => i.menuItem.name).join(', ')}</p>
                  }
                </div>
                <p className="text-xs text-gray-400 shrink-0">{items.length} {t(lang, items.length !== 1 ? 'items' : 'item')}</p>
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">{t(lang, 'your_items')}</p>
      {myItems.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-8">{t(lang, 'no_items_added')}</p>
      ) : (
        myItems.map(ci => (
          <ItemRow key={ci.id} ci={ci}
            allocation={allocations[ci.id]}
            onChange={val => setAlloc(ci.id, val)}
            tableParticipants={tableParticipants}
            currentUser={currentUser}
            lang={lang} />
        ))
      )}

      <div className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-white border-t border-gray-100 px-4 py-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-gray-500">{t(lang, 'total_after_split')}</span>
          <span className="text-lg font-bold text-[#C4973B]">{myTotal.toFixed(2)} Lei</span>
        </div>
        <button disabled={!isValid} onClick={handleConfirm}
          className={`w-full py-3.5 rounded-2xl font-semibold transition ${isValid ? 'bg-[#2D4A3E] text-white hover:bg-[#1E3329]' : 'bg-gray-200 text-gray-400'}`}>
          {t(lang, 'confirm_split')}
        </button>
      </div>
    </div>
  );
}
