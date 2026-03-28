import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BellRing, CheckCircle2, HandHelping, Droplets, Sparkles, Receipt, AlertCircle, MoreHorizontal } from 'lucide-react';
import useStore from '../store/useStore';
import { t } from '../i18n';

export default function WaiterModal() {
  const { waiterModalOpen, setWaiterModal, lang } = useStore();
  const [sent, setSent] = useState(false);

  const reasons = [
    { labelKey: 'need_assistance', icon: HandHelping },
    { labelKey: 'water_refill', icon: Droplets },
    { labelKey: 'clean_table', icon: Sparkles },
    { labelKey: 'check_please', icon: Receipt },
    { labelKey: 'food_issue', icon: AlertCircle },
    { labelKey: 'other', icon: MoreHorizontal },
  ];

  const handleSelect = () => {
    setSent(true);
    setTimeout(() => { setSent(false); setWaiterModal(false); }, 2200);
  };
  const handleClose = () => { setSent(false); setWaiterModal(false); };

  return (
    <AnimatePresence>
      {waiterModalOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={handleClose} className="fixed inset-0 bg-black/40 z-50" />
          <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl p-6 shadow-2xl max-w-lg mx-auto border-t border-gray-100">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <BellRing size={20} className="text-[#2D4A3E]" />
                <h3 className="font-bold text-lg">{t(lang, 'call_waiter')}</h3>
              </div>
              <button onClick={handleClose} className="p-2 rounded-full hover:bg-gray-100">
                <X size={18} />
              </button>
            </div>
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.div key="reasons" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="text-sm text-gray-400 mb-4">{t(lang, 'waiter_prompt')}</p>
                  <div className="grid grid-cols-3 gap-3">
                    {reasons.map(({ labelKey, icon: Icon }) => (
                      <motion.button key={labelKey} whileTap={{ scale: 0.94 }} onClick={handleSelect}
                        className="flex flex-col items-center gap-2 py-4 px-2 bg-gray-50 border border-gray-200 rounded-2xl hover:bg-gray-100 transition shadow-sm">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                          <Icon size={18} className="text-gray-700" />
                        </div>
                        <span className="text-[11px] font-medium text-gray-600 text-center leading-tight">{t(lang, labelKey)}</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div key="sent" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-6 text-center">
                  <motion.div animate={{ scale: [0, 1.2, 1] }} transition={{ duration: 0.4 }}>
                    <CheckCircle2 size={52} className="text-green-500 mb-3" />
                  </motion.div>
                  <p className="font-semibold text-lg">{t(lang, 'waiter_notified')}</p>
                  <p className="text-sm text-gray-400 mt-1">{t(lang, 'waiter_shortly')}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
