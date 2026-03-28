import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Banknote, Apple, CheckCircle2 } from 'lucide-react';
import useStore from '../store/useStore';
import { t } from '../i18n';

const methods = [
  { id: 'apple', label: 'Apple Pay', icon: Apple },
  { id: 'google', label: 'Google Pay', icon: () => <span className="font-bold text-sm">G</span> },
  { id: 'card', label: 'Credit / Debit', icon: CreditCard },
  { id: 'cash', labelKey: 'cash', icon: Banknote },
];

export default function PaymentScreen() {
  const { cartItems, paymentMethod, setPaymentMethod, setPaymentDone, setScreen, tableParticipants, currentUser, splitAmount, splitAllocations, lang } = useStore();
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);

  const myItems = cartItems.filter(i => i.addedBy.id === currentUser.id);
  const myTotal = myItems.reduce((s, i) => s + i.menuItem.price * i.quantity, 0);
  const displayTotal = splitAmount !== null ? splitAmount : myTotal;

  const handlePay = () => {
    if (!paymentMethod) return;
    setProcessing(true);
    setTimeout(() => { setProcessing(false); setDone(true); setPaymentDone(true); }, 1800);
    setTimeout(() => setScreen('review'), 3200);
  };

  if (done) return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center">
      <motion.div animate={{ scale: [0, 1.2, 1] }} transition={{ duration: 0.5 }}>
        <CheckCircle2 size={72} className="text-green-500 mb-4" />
      </motion.div>
      <h2 className="text-2xl font-bold mb-2">{t(lang, 'payment_success')}</h2>
      <p className="text-gray-400 text-sm">{t(lang, 'thank_you')}</p>
    </motion.div>
  );

  return (
    <div className="px-4 pt-4 pb-32">
      <div className="bg-[#2D4A3E] text-white rounded-2xl p-5 mb-5 text-center">
        <p className="text-sm opacity-80 mb-1">{splitAmount !== null ? t(lang, 'your_share') : t(lang, 'your_total')}</p>
        <p className="text-4xl font-bold">{displayTotal.toFixed(2)} Lei</p>
        {splitAmount !== null && <p className="text-xs opacity-70 mt-1">{t(lang, 'based_on_split')}</p>}
      </div>

      {splitAmount !== null && splitAllocations ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">{t(lang, 'paying_for')}</p>
          {cartItems.filter(i => i.addedBy.id === currentUser.id).map(ci => {
            const a = splitAllocations[ci.id];
            if (!a) return null;
            const itemTotal = ci.menuItem.price * ci.quantity;
            const share = a.bucket === 'personal' ? itemTotal
              : a.bucket === 'table' ? itemTotal / tableParticipants.length
              : itemTotal / ((a.sharedWith?.length || 0) + 1);
            return (
              <div key={ci.id} className="flex items-start gap-3 py-2.5 border-b border-gray-50 last:border-0">
                <img src={ci.menuItem.image} alt={ci.menuItem.name} className="w-9 h-9 rounded-xl object-cover shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{ci.menuItem.name}</p>
                  {a.bucket === 'personal' && <p className="text-xs text-gray-400">{t(lang, 'paid_by_you')}</p>}
                  {a.bucket === 'table' && <p className="text-xs text-gray-400">{t(lang, 'split_equally')} · {tableParticipants.length} {t(lang, 'people')}</p>}
                  {a.bucket === 'shared' && (
                    <p className="text-xs text-gray-400">
                      {t(lang, 'shared_with')} {a.sharedWith.map(uid => tableParticipants.find(u => u.id === uid)?.name).filter(Boolean).join(', ')}
                    </p>
                  )}
                </div>
                <span className="text-sm font-semibold text-[#C4973B] shrink-0">{share.toFixed(2)} Lei</span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-5">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">{t(lang, 'paying_for')}</p>
          {cartItems.filter(i => i.addedBy.id === currentUser.id).map(ci => (
            <div key={ci.id} className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
              <img src={ci.menuItem.image} alt={ci.menuItem.name} className="w-9 h-9 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{ci.menuItem.name}</p>
                <p className="text-xs text-gray-400">x{ci.quantity}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-500 mb-3 font-medium uppercase tracking-wide">{t(lang, 'payment_method')}</p>
      <div className="bg-white rounded-2xl border border-gray-100 p-3 mb-6">
        <div className="grid grid-cols-2 gap-2">
          {methods.map(m => {
            const Icon = m.icon;
            const label = m.labelKey ? t(lang, m.labelKey) : m.label;
            return (
              <button key={m.id} onClick={() => setPaymentMethod(m.id)}
                className={`flex items-center gap-2 p-4 rounded-xl border text-sm font-medium transition ${paymentMethod === m.id ? 'bg-[#2D4A3E] border-[#2D4A3E] text-white' : 'bg-gray-50 border-gray-200 text-gray-700'}`}>
                <Icon size={18} />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <button onClick={handlePay} disabled={!paymentMethod || processing}
        className={`w-full py-4 rounded-2xl font-semibold text-white transition flex items-center justify-center gap-2 mb-3 ${!paymentMethod ? 'bg-gray-300' : processing ? 'bg-gray-500' : 'bg-[#2D4A3E] hover:bg-[#1E3329]'}`}>
        {processing ? (
          <><motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
            className="w-4 h-4 border-2 border-white border-t-transparent rounded-full" /> {t(lang, 'processing')}</>
        ) : splitAmount !== null
          ? `${t(lang, 'pay_your_share')} · ${displayTotal.toFixed(2)} Lei`
          : `${t(lang, 'pay_total')} · ${displayTotal.toFixed(2)} Lei`}
      </button>
      {splitAmount !== null ? (
        <button onClick={() => setScreen('splitBill')}
          className="w-full py-4 rounded-2xl font-semibold transition border border-gray-200 text-gray-500 hover:bg-gray-50">
          {t(lang, 'change_split')}
        </button>
      ) : (
        <button onClick={() => setScreen('splitBill')}
          className="w-full py-4 rounded-2xl font-semibold transition border border-[#2D4A3E] text-[#2D4A3E] hover:bg-gray-50">
          {t(lang, 'split_bill')}
        </button>
      )}
    </div>
  );
}
