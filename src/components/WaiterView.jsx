import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Brain, ChevronRight, CheckCircle2, Bell, BanknoteIcon, Utensils, ArrowLeft, AlertCircle, Plus, Check } from 'lucide-react';
import useStore from '../store/useStore';
import { tables } from './admin/mockAdminData';
import { menuItems } from '../data/mockData';
import { t } from '../i18n';

const TABLE_ORDERS = {
  1: { items: [{ name: 'Tagliatelle al Tartufo', qty: 2, price: 52 }, { name: 'Branzino al Forno', qty: 1, price: 78 }, { name: 'Negroni', qty: 2, price: 28 }], notes: 'One guest is lactose intolerant' },
  2: { items: [{ name: 'Risotto ai Funghi', qty: 2, price: 44 }], notes: '' },
  4: { items: [{ name: 'Pizza Margherita', qty: 2, price: 38 }, { name: 'Antipasto Misto', qty: 1, price: 42 }, { name: 'Tiramisù', qty: 3, price: 22 }, { name: 'Prosecco', qty: 2, price: 32 }], notes: 'Birthday celebration — bring candle' },
  7: { items: [{ name: 'Branzino al Forno', qty: 1, price: 78 }, { name: 'Insalata Caprese', qty: 1, price: 32 }], notes: '' },
  8: { items: [{ name: 'Tagliatelle al Tartufo', qty: 3, price: 52 }, { name: 'Costata di Manzo', qty: 2, price: 88 }, { name: 'Tiramisu', qty: 2, price: 22 }], notes: 'Guest at seat 3 has nut allergy' },
  11: { items: [{ name: 'Risotto ai Funghi', qty: 1, price: 44 }, { name: 'Negroni', qty: 3, price: 28 }], notes: '' },
};

const AI_INSIGHTS = {
  1: [
    { icon: '🍷', textKey: 'insight_1_1', actionKey: 'insight_1_1_action' },
    { icon: '⚠️', textKey: 'insight_1_2', actionKey: 'insight_1_2_action' },
    { icon: '⏱️', textKey: 'insight_1_3', actionKey: null },
  ],
  2: [
    { icon: '🍽️', textKey: 'insight_2_1', actionKey: 'insight_2_1_action' },
    { icon: '⏱️', textKey: 'insight_2_2', actionKey: 'insight_2_2_action' },
  ],
  4: [
    { icon: '🎂', textKey: 'insight_4_1', actionKey: 'insight_4_1_action' },
    { icon: '🍾', textKey: 'insight_4_2', actionKey: 'insight_4_2_action' },
    { icon: '⏱️', textKey: 'insight_4_3', actionKey: null },
  ],
  7: [
    { icon: '💳', textKey: 'insight_7_1', actionKey: 'insight_7_1_action' },
    { icon: '⭐', textKey: 'insight_7_2', actionKey: 'insight_7_2_action' },
  ],
  8: [
    { icon: '🥜', textKey: 'insight_8_1', actionKey: 'insight_8_1_action' },
    { icon: '🍷', textKey: 'insight_8_2', actionKey: 'insight_8_2_action' },
    { icon: '⏱️', textKey: 'insight_8_3', actionKey: null },
  ],
  11: [
    { icon: '🍸', textKey: 'insight_11_1', actionKey: 'insight_11_1_action' },
    { icon: '⏱️', textKey: 'insight_11_2', actionKey: 'insight_11_2_action' },
  ],
};

const NOTIFICATIONS_DATA = [
  { id: 1, tableId: 4, msgKey: 'notif_1', timeKey: 'notif_time_2', icon: '🔔' },
  { id: 2, tableId: 8, msgKey: 'notif_2', timeKey: 'notif_time_4', icon: '⚠️' },
  { id: 3, tableId: 2, msgKey: 'notif_3', timeKey: 'notif_time_6', icon: '✅' },
  { id: 4, tableId: 7, msgKey: 'notif_4', timeKey: 'notif_time_8', icon: '💳' },
];

const STATUS_KEYS = ['status_ordering', 'status_kitchen', 'status_delivered', 'status_payment', 'status_done'];

const statusColor = {
  status_ordering: 'bg-blue-100 text-blue-700',
  status_kitchen: 'bg-amber-100 text-amber-700',
  status_delivered: 'bg-green-100 text-green-700',
  status_payment: 'bg-purple-100 text-purple-700',
  status_done: 'bg-gray-100 text-gray-500',
};

function TableDetail({ table, onBack, lang }) {
  const order = TABLE_ORDERS[table.id] || { items: [], notes: '' };
  const insights = AI_INSIGHTS[table.id] || [];

  const initialStatusKey = STATUS_KEYS.find(k => t('en', k) === table.order) || 'status_ordering';
  const [statusKey, setStatusKey] = useState(initialStatusKey);
  const [cashModal, setCashModal] = useState(false);
  const [cashPaid, setCashPaid] = useState(false);
  const [addingItem, setAddingItem] = useState(false);
  const [addedItem, setAddedItem] = useState(null);
  const [localItems, setLocalItems] = useState(order.items);
  const [dismissedInsights, setDismissedInsights] = useState([]);

  const statusIdx = STATUS_KEYS.indexOf(statusKey);
  const nextStatusKey = STATUS_KEYS[statusIdx + 1];
  const runningTotal = localItems.reduce((s, i) => s + i.price * i.qty, 0);
  const quickAddItems = menuItems.slice(0, 6).map(m => ({ name: m.name, price: m.price }));

  const handleAddItem = (item) => {
    setLocalItems(prev => {
      const ex = prev.find(i => i.name === item.name);
      if (ex) return prev.map(i => i.name === item.name ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { name: item.name, qty: 1, price: item.price }];
    });
    setAddedItem(item.name);
    setTimeout(() => { setAddedItem(null); setAddingItem(false); }, 1200);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <div className="bg-[#1a2e26] text-white px-4 pt-10 pb-4">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={onBack} className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition">
            <ArrowLeft size={18} />
          </button>
          <div className="flex-1">
            <p className="text-[10px] text-white/50 uppercase tracking-widest">{t(lang, 'waiter_view')}</p>
            <h1 className="text-lg font-bold">Table {table.id}</h1>
          </div>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColor[statusKey]}`}>{t(lang, statusKey)}</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-white/60">
          <span>👥 {table.guests} {t(lang, 'guests')}</span>
          <span>⏱️ {table.time} {t(lang, 'min_seated')}</span>
          <span className="text-[#C4973B] font-semibold">{runningTotal} Lei {t(lang, 'total').toLowerCase()}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4 pb-8">
        {insights.filter(ins => !dismissedInsights.includes(ins.textKey)).length > 0 && (
          <div className="bg-[#2D4A3E] rounded-2xl p-4 text-white">
            <div className="flex items-center gap-2 mb-3">
              <Brain size={15} />
              <p className="text-sm font-semibold">{t(lang, 'ai_insights_table')}</p>
            </div>
            <div className="flex flex-col gap-2">
              {insights.filter(ins => !dismissedInsights.includes(ins.textKey)).map((ins, i) => (
                <div key={i} className="bg-white/10 rounded-xl p-3 flex items-start gap-3">
                  <span className="text-lg shrink-0 mt-0.5">{ins.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs leading-relaxed">{t(lang, ins.textKey)}</p>
                    {ins.actionKey && (
                      <button onClick={() => setDismissedInsights(d => [...d, ins.textKey])}
                        className="mt-1.5 text-[11px] bg-white text-[#2D4A3E] font-bold px-3 py-1 rounded-lg">
                        ✓ {t(lang, ins.actionKey)}
                      </button>
                    )}
                  </div>
                  <button onClick={() => setDismissedInsights(d => [...d, ins.textKey])} className="text-white/40 hover:text-white/70 shrink-0">
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold">{t(lang, 'order')}</p>
            <button onClick={() => setAddingItem(v => !v)}
              className="flex items-center gap-1 text-xs text-[#2D4A3E] font-medium border border-[#2D4A3E]/30 px-2.5 py-1 rounded-xl hover:bg-[#2D4A3E]/5 transition">
              <Plus size={12} /> {t(lang, 'add_item')}
            </button>
          </div>
          <AnimatePresence>
            {addingItem && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden mb-3">
                <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-2">{t(lang, 'quick_add')}</p>
                <div className="flex flex-col gap-1.5">
                  {quickAddItems.map(item => (
                    <button key={item.name} onClick={() => handleAddItem(item)}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl border text-sm transition ${addedItem === item.name ? 'border-green-400 bg-green-50' : 'border-gray-100 bg-gray-50 hover:border-[#2D4A3E]/30'}`}>
                      <span className="truncate">{item.name}</span>
                      <span className="flex items-center gap-1.5 shrink-0 ml-2">
                        <span className="text-[#C4973B] text-xs font-medium">{item.price} Lei</span>
                        {addedItem === item.name ? <Check size={13} className="text-green-500" /> : <Plus size={13} className="text-gray-400" />}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="flex flex-col gap-2">
            {localItems.map((item, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                <div className="w-6 h-6 rounded-lg bg-[#2D4A3E]/10 flex items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold text-[#2D4A3E]">{item.qty}x</span>
                </div>
                <p className="text-sm flex-1 truncate">{item.name}</p>
                <p className="text-sm font-semibold text-[#C4973B] shrink-0">{item.price * item.qty} Lei</p>
              </div>
            ))}
          </div>
          {order.notes ? (
            <div className="mt-3 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 flex items-start gap-2">
              <AlertCircle size={13} className="text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700">{order.notes}</p>
            </div>
          ) : null}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
            <span className="text-sm text-gray-500">{t(lang, 'total')}</span>
            <span className="text-base font-bold text-gray-900">{runningTotal} Lei</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <p className="text-sm font-semibold mb-3">{t(lang, 'order_status')}</p>
          <div className="flex gap-1.5 mb-4">
            {STATUS_KEYS.map((sk, i) => (
              <div key={sk} className="flex-1 flex flex-col items-center gap-1">
                <div className={`w-full h-1.5 rounded-full ${i <= statusIdx ? 'bg-[#2D4A3E]' : 'bg-gray-200'}`} />
                <span className={`text-[8px] text-center leading-tight ${i === statusIdx ? 'text-[#2D4A3E] font-bold' : 'text-gray-400'}`}>{t(lang, sk)}</span>
              </div>
            ))}
          </div>
          {nextStatusKey && (
            <button onClick={() => setStatusKey(nextStatusKey)}
              className="w-full bg-[#2D4A3E] text-white py-3 rounded-xl font-semibold text-sm hover:bg-[#1E3329] transition flex items-center justify-center gap-2">
              <ChevronRight size={16} /> {t(lang, 'mark_as')} {t(lang, nextStatusKey)}
            </button>
          )}
          {statusKey === 'status_done' && (
            <div className="flex items-center justify-center gap-2 py-3 text-green-600">
              <CheckCircle2 size={18} />
              <span className="text-sm font-semibold">{t(lang, 'table_complete')}</span>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <p className="text-sm font-semibold mb-3">{t(lang, 'payment_method')}</p>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setCashModal(true)}
              className="flex items-center justify-center gap-2 py-3 rounded-xl border border-[#2D4A3E] text-[#2D4A3E] text-sm font-semibold hover:bg-[#2D4A3E]/5 transition">
              <BanknoteIcon size={16} /> {t(lang, 'accept_cash')}
            </button>
            <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#2D4A3E] text-white text-sm font-semibold hover:bg-[#1E3329] transition">
              <Utensils size={16} /> {t(lang, 'send_to_pos')}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {cashModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50" onClick={() => setCashModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.92, y: 20 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-sm mx-auto z-50 bg-white rounded-3xl p-6 shadow-2xl">
              {!cashPaid ? (
                <>
                  <div className="text-center mb-5">
                    <p className="text-4xl mb-2">💵</p>
                    <h2 className="text-xl font-bold">{t(lang, 'cash_payment')}</h2>
                    <p className="text-3xl font-bold text-[#2D4A3E] mt-2">{runningTotal} Lei</p>
                    <p className="text-xs text-gray-400 mt-1">Table {table.id} · {table.guests} {t(lang, 'guests')}</p>
                  </div>
                  <button onClick={() => { setCashPaid(true); setStatusKey('status_done'); }}
                    className="w-full bg-[#2D4A3E] text-white py-4 rounded-2xl font-bold text-base hover:bg-[#1E3329] transition mb-3">
                    {t(lang, 'confirm_cash')}
                  </button>
                  <button onClick={() => setCashModal(false)} className="w-full text-sm text-gray-400 py-1">{t(lang, 'cancel')}</button>
                </>
              ) : (
                <div className="text-center py-4">
                  <motion.div animate={{ scale: [0, 1.2, 1] }} transition={{ duration: 0.4 }}>
                    <CheckCircle2 size={56} className="text-green-500 mx-auto mb-3" />
                  </motion.div>
                  <p className="text-lg font-bold">{t(lang, 'payment_confirmed')}</p>
                  <p className="text-sm text-gray-400 mt-1">Table {table.id} {t(lang, 'table_marked_done')}</p>
                  <button onClick={() => { setCashModal(false); setCashPaid(false); onBack(); }}
                    className="mt-4 w-full bg-[#2D4A3E] text-white py-3 rounded-2xl font-semibold">
                    {t(lang, 'back_to_floor')}
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function WaiterView() {
  const { setScreen, lang } = useStore();
  const [selectedTable, setSelectedTable] = useState(null);
  const [notifications, setNotifications] = useState(NOTIFICATIONS_DATA);
  const [showNotifs, setShowNotifs] = useState(false);

  if (selectedTable) {
    return <TableDetail table={selectedTable} onBack={() => setSelectedTable(null)} lang={lang} />;
  }

  const tColors = { occupied: '#2D4A3E', free: '#d1fae5', reserved: '#fef3c7' };
  const tText = { occupied: '#fff', free: '#065f46', reserved: '#92400e' };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <div className="bg-[#1a2e26] text-white px-4 pt-10 pb-4">
        <div className="flex items-center justify-between mb-1">
          <div>
            <p className="text-[10px] text-white/50 uppercase tracking-widest">{t(lang, 'waiter_view')}</p>
            <h1 className="text-lg font-bold">{t(lang, 'floor_plan')}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowNotifs(v => !v)} className="relative w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition">
              <Bell size={16} />
              {notifications.length > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] flex items-center justify-center font-bold">{notifications.length}</span>}
            </button>
            <button onClick={() => setScreen('roleSelect')} className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition">
              <X size={16} />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs text-white/60 mt-1">
          <span>🟢 {tables.filter(t => t.status === 'occupied').length} {t(lang, 'occupied').toLowerCase()}</span>
          <span>⬜ {tables.filter(t => t.status === 'free').length} {t(lang, 'free').toLowerCase()}</span>
          <span>🟡 {tables.filter(t => t.status === 'reserved').length} {t(lang, 'reserved').toLowerCase()}</span>
        </div>
      </div>

      <AnimatePresence>
        {showNotifs && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden bg-white border-b border-gray-100 shadow-sm">
            <div className="px-4 py-3">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold">{t(lang, 'notifications')}</p>
                <button onClick={() => setNotifications([])} className="text-xs text-[#2D4A3E] font-medium">{t(lang, 'clear_all')}</button>
              </div>
              {notifications.length === 0 ? (
                <p className="text-xs text-gray-400 py-2">{t(lang, 'all_clear')}</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {notifications.map(n => (
                    <div key={n.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                      <span className="text-lg shrink-0">{n.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-800">{t(lang, n.msgKey)}</p>
                        <p className="text-[10px] text-gray-400">{t(lang, n.timeKey)}</p>
                      </div>
                      <button onClick={() => { setSelectedTable(tables.find(tb => tb.id === n.tableId)); setShowNotifs(false); }}
                        className="text-xs text-[#2D4A3E] font-semibold shrink-0">{t(lang, 'go')} →</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-4 mt-4 bg-[#2D4A3E] rounded-2xl px-4 py-3 flex items-start gap-3 text-white">
        <Brain size={16} className="shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold mb-0.5">{t(lang, 'ai_tip')}</p>
          <p className="text-xs opacity-80">{t(lang, 'waiter_ai_tip')}</p>
        </div>
      </div>

      <div className="flex gap-4 px-4 mt-3 mb-1">
        {['occupied', 'free', 'reserved'].map((k, i) => (
          <div key={k} className="flex items-center gap-1.5 text-xs text-gray-500">
            <div className="w-3 h-3 rounded-sm" style={{ background: [tColors.occupied, tColors.free, tColors.reserved][i], border: '1px solid rgba(0,0,0,0.08)' }} />
            {t(lang, k)}
          </div>
        ))}
      </div>

      <div className="px-4 mt-2 grid grid-cols-3 gap-3 pb-8">
        {tables.map(tbl => {
          const hasNotif = notifications.some(n => n.tableId === tbl.id);
          const statusKey = STATUS_KEYS.find(k => t('en', k) === tbl.order);
          return (
            <motion.button key={tbl.id} whileTap={{ scale: 0.95 }}
              onClick={() => tbl.status !== 'free' && setSelectedTable(tbl)}
              className="relative rounded-2xl p-4 text-left shadow-sm border transition"
              style={{ background: tColors[tbl.status], borderColor: 'rgba(0,0,0,0.06)', opacity: tbl.status === 'free' ? 0.7 : 1 }}>
              {hasNotif && <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 rounded-full text-[9px] text-white flex items-center justify-center font-bold z-10">!</span>}
              <p className="text-base font-bold" style={{ color: tText[tbl.status] }}>T{tbl.id}</p>
              {tbl.guests > 0 && <p className="text-[11px] mt-0.5" style={{ color: tText[tbl.status], opacity: 0.8 }}>👥 {tbl.guests}</p>}
              {statusKey && <span className={`mt-1.5 inline-block text-[9px] font-semibold px-2 py-0.5 rounded-full ${statusColor[statusKey]}`}>{t(lang, statusKey)}</span>}
              {tbl.status === 'free' && <p className="text-[11px] mt-0.5" style={{ color: tText[tbl.status], opacity: 0.6 }}>{t(lang, 'available')}</p>}
              {tbl.status === 'reserved' && <p className="text-[11px] mt-0.5" style={{ color: tText[tbl.status], opacity: 0.8 }}>{t(lang, 'reserved')}</p>}
              {tbl.time > 0 && <p className="text-[9px] mt-1" style={{ color: tText[tbl.status], opacity: 0.6 }}>{tbl.time}{t(lang, 'min')}</p>}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
