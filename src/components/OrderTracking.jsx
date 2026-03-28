import { motion } from 'framer-motion';
import { Check, ChefHat, Truck, UtensilsCrossed, ClipboardList } from 'lucide-react';
import useStore from '../store/useStore';
import { t } from '../i18n';

export default function OrderTracking() {
  const { orderStatus, setScreen, cartItems, lang } = useStore();

  const steps = [
    { labelKey: 'order_placed', subKey: 'order_placed_sub', icon: ClipboardList },
    { labelKey: 'preparing', subKey: 'preparing_sub', icon: ChefHat },
    { labelKey: 'on_the_way', subKey: 'on_the_way_sub', icon: Truck },
    { labelKey: 'delivered', subKey: 'delivered_sub', icon: UtensilsCrossed },
  ];

  return (
    <div className="px-4 pt-6 pb-10">
      <div className="bg-white rounded-3xl p-5 mb-5 shadow-sm border border-gray-100 text-center">
        <motion.div animate={{ scale: [1, 1.12, 1] }} transition={{ repeat: Infinity, duration: 2 }}
          className="text-5xl mb-3">
          {orderStatus >= 5 ? '🎉' : '🍳'}
        </motion.div>
        <h2 className="text-xl font-bold">{orderStatus >= 5 ? t(lang, 'enjoy_meal') : t(lang, 'order_in_progress')}</h2>
        <p className="text-sm text-gray-500 mt-1">Table 12 · {cartItems.reduce((s, i) => s + i.quantity, 0)} {t(lang, 'items')}</p>
      </div>

      <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const done = i < orderStatus;
          const active = i === orderStatus;
          const upcoming = i > orderStatus;
          return (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <motion.div
                  initial={false}
                  animate={{ backgroundColor: done ? '#22c55e' : active ? '#1f2937' : '#e5e7eb', scale: active ? 1.15 : 1 }}
                  transition={{ duration: 0.3 }}
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10">
                  {done
                    ? <Check size={14} className="text-white" strokeWidth={2.5} />
                    : active
                      ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                          className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full" />
                      : <Icon size={14} className="text-gray-400" />
                  }
                </motion.div>
                {i < steps.length - 1 && (
                  <div className="w-0.5 flex-1 my-1 rounded-full overflow-hidden bg-gray-200" style={{ minHeight: 28 }}>
                    <motion.div className="w-full bg-green-500 rounded-full"
                      initial={{ height: '0%' }} animate={{ height: done ? '100%' : '0%' }} transition={{ duration: 0.4 }} />
                  </div>
                )}
              </div>
              <div className={`pb-6 flex-1 ${i === steps.length - 1 ? 'pb-2' : ''}`}>
                <p className={`text-sm font-semibold leading-tight ${upcoming ? 'text-gray-400' : 'text-gray-800'}`}>
                  {t(lang, step.labelKey)}
                </p>
                <p className={`text-xs mt-0.5 ${upcoming ? 'text-gray-400' : active ? 'text-[#2D4A3E]' : 'text-gray-500'}`}>
                  {active ? t(lang, 'in_progress') : t(lang, step.subKey)}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
        <button onClick={() => setScreen('payment')}
          className="w-full bg-[#2D4A3E] text-white py-3.5 rounded-2xl font-semibold hover:bg-[#1E3329] transition">
          {t(lang, 'proceed_payment')}
        </button>
      </motion.div>
    </div>
  );
}
