import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Package, Users, BarChart2, Brain, TrendingUp, TrendingDown, AlertTriangle, Send, X, Bell, Utensils } from 'lucide-react';
import useStore from '../store/useStore';
import { revenueData, tables, staff, inventory, aiAlerts, topDishes, aiSuggestions, hourlyTraffic, aiChatResponses } from './admin/mockAdminData';
import { t } from '../i18n';

const fmt = (n) => n.toLocaleString('ro-RO');
const pct = (a, b) => (((a - b) / b) * 100).toFixed(1);

function StatCard({ label, value, sub, trend, icon: Icon, color = '#2D4A3E' }) {
  const up = parseFloat(trend) >= 0;
  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
      <div className="flex items-start justify-between mb-2">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${color}18` }}>
          <Icon size={18} style={{ color }} />
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-semibold flex items-center gap-0.5 ${up ? 'text-green-600' : 'text-red-500'}`}>
            {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}{Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="text-xl font-bold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500 mt-0.5">{label}</p>
      {sub && <p className="text-[10px] text-gray-400 mt-0.5">{sub}</p>}
    </div>
  );
}

function MiniBar({ data, lk, vk, color = '#2D4A3E' }) {
  const max = Math.max(...data.map(d => d[vk]));
  return (
    <div className="flex items-end gap-0.5 h-14">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
          <div className="w-full rounded-t-sm" style={{ height: `${(d[vk] / max) * 48}px`, background: color, opacity: i === data.length - 2 ? 1 : 0.35 }} />
          {i % 2 === 0 && <span className="text-[7px] text-gray-400">{d[lk]}</span>}
        </div>
      ))}
    </div>
  );
}

function TableGrid() {
  const c = { occupied: '#2D4A3E', free: '#d1fae5', reserved: '#C4973B' };
  const tc = { occupied: '#fff', free: '#065f46', reserved: '#fff' };
  return (
    <div className="grid grid-cols-4 gap-2">
      {tables.map(t => (
        <motion.div key={t.id} whileTap={{ scale: 0.93 }} className="rounded-xl p-2 text-center cursor-pointer" style={{ background: c[t.status] }}>
          <p className="text-xs font-bold" style={{ color: tc[t.status] }}>T{t.id}</p>
          {t.guests > 0 && <p className="text-[9px]" style={{ color: tc[t.status], opacity: 0.8 }}>{t.guests}p</p>}
          {t.order && <p className="text-[8px] truncate" style={{ color: tc[t.status], opacity: 0.7 }}>{t.order}</p>}
        </motion.div>
      ))}
    </div>
  );
}

function AICommand({ lang }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ role: 'ai', text: "Hello! I'm your AI operations manager. Ask me anything — profit analysis, rush prep, waste reduction.", actions: [] }]);
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  const getResp = (q) => {
    const l = q.toLowerCase();
    if (l.includes('profit') || l.includes('drop')) return aiChatResponses.profit;
    if (l.includes('weekend') || l.includes('saturday')) return aiChatResponses.weekend;
    if (l.includes('waste') || l.includes('seafood') || l.includes('shrimp')) return aiChatResponses.waste;
    if (l.includes('rush') || l.includes('tonight') || l.includes('prep')) return aiChatResponses.rush;
    return aiChatResponses.default;
  };
  const send = () => {
    if (!input.trim()) return;
    const q = input;
    setMessages(m => [...m, { role: 'user', text: q }]);
    setInput('');
    setTyping(true);
    setTimeout(() => { setMessages(m => [...m, { role: 'ai', ...getResp(q) }]); setTyping(false); }, 900);
  };
  const quick = ['Why did profits drop?', 'Weekend rush forecast', 'Reduce seafood waste', 'Prep for tonight'];
  return (
    <div className="flex flex-col" style={{ height: 400 }}>
      <div className="flex-1 overflow-y-auto flex flex-col gap-3 pb-2">
        {messages.map((msg, i) => (
          <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            {msg.role === 'ai' && <div className="flex items-center gap-1 mb-1"><div className="w-5 h-5 rounded-full bg-[#2D4A3E] flex items-center justify-center"><Brain size={10} className="text-white" /></div><span className="text-[10px] text-gray-400 font-medium">{t(lang, 'ai_manager')}</span></div>}
            <div className={`px-3 py-2.5 rounded-2xl text-sm max-w-[92%] leading-relaxed ${msg.role === 'user' ? 'bg-[#2D4A3E] text-white rounded-br-sm' : 'bg-gray-100 text-gray-800 rounded-bl-sm'}`}>{msg.text}</div>
            {msg.actions?.length > 0 && <div className="flex flex-wrap gap-1.5 mt-1.5">{msg.actions.map(a => <button key={a} className="text-[11px] bg-[#2D4A3E]/10 text-[#2D4A3E] font-medium px-3 py-1 rounded-full border border-[#2D4A3E]/20 hover:bg-[#2D4A3E]/20 transition">⚡ {a}</button>)}</div>}
          </div>
        ))}
        {typing && <div className="flex items-center gap-1.5"><div className="w-5 h-5 rounded-full bg-[#2D4A3E] flex items-center justify-center"><Brain size={10} className="text-white" /></div><div className="bg-gray-100 rounded-2xl px-3 py-2 flex gap-1">{[0,1,2].map(i => <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-gray-400" animate={{ y: [0,-4,0] }} transition={{ repeat: Infinity, duration: 0.6, delay: i*0.15 }} />)}</div></div>}
        <div ref={bottomRef} />
      </div>
      <div className="flex flex-wrap gap-1.5 mb-2 mt-1">{quick.map(p => <button key={p} onClick={() => setInput(p)} className="text-[10px] bg-white border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full hover:border-[#2D4A3E] transition">{p}</button>)}</div>
      <div className="flex gap-2">
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder={t(lang, 'ask_anything')} className="flex-1 bg-gray-100 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D4A3E]/30" />
        <button onClick={send} className="w-10 h-10 bg-[#2D4A3E] text-white rounded-xl flex items-center justify-center hover:bg-[#1E3329] transition shrink-0"><Send size={15} /></button>
      </div>
    </div>
  );
}

function OverviewTab({ lang }) {
  const [auto, setAuto] = useState(false);
  const occ = tables.filter(t => t.status === 'occupied').length;
  return (
    <div className="flex flex-col gap-4 pb-6">
      <div className="bg-[#2D4A3E] rounded-2xl p-4 text-white">
        <div className="flex items-center justify-between mb-3"><div className="flex items-center gap-2"><Brain size={16} /><p className="font-semibold text-sm">{t(lang, 'what_next')}</p></div><span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full">{t(lang, 'live_status')} · Live</span></div>
        <div className="flex flex-col gap-2">{aiSuggestions.map(s => (<div key={s.id} className="bg-white/10 rounded-xl p-3 flex items-center gap-3"><span className="text-xl shrink-0">{s.icon}</span><div className="flex-1 min-w-0"><p className="text-sm font-semibold truncate">{s.title}</p><p className="text-xs opacity-70">{s.desc}</p></div><button className="shrink-0 bg-white text-[#2D4A3E] text-xs font-bold px-3 py-1.5 rounded-xl">{s.effort}</button></div>))}</div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <StatCard label={t(lang, 'revenue_today')} value={`${fmt(revenueData.today)} Lei`} sub={`${t(lang, 'forecast')}: ${fmt(revenueData.forecast)} Lei`} trend={pct(revenueData.today, revenueData.yesterday)} icon={TrendingUp} />
        <StatCard label={t(lang, 'active_tables')} value={`${occ}/${tables.length}`} sub={`${tables.filter(t => t.status === 'reserved').length} ${t(lang, 'reserved').toLowerCase()}`} icon={Utensils} color="#C4973B" />
        <StatCard label={t(lang, 'staff_on_duty')} value={staff.filter(s => s.status === 'clocked-in').length} sub={`${staff.filter(s => s.status === 'break').length} ${t(lang, 'on_break')}`} icon={Users} color="#6366f1" />
        <StatCard label={t(lang, 'inventory_alerts')} value={inventory.filter(i => i.status === 'critical').length} sub={`${inventory.filter(i => i.status === 'low').length} ${t(lang, 'low_stock_count')}`} icon={AlertTriangle} color="#ef4444" />
      </div>
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-3"><p className="text-sm font-semibold">{t(lang, 'todays_traffic')}</p><span className="text-xs text-[#2D4A3E] font-medium">{t(lang, 'peak')}: 20:00</span></div>
        <MiniBar data={hourlyTraffic} lk="hour" vk="covers" />
      </div>
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <p className="text-sm font-semibold mb-3">{t(lang, 'needs_attention')}</p>
        <div className="flex flex-col gap-2">{aiAlerts.map(a => (<div key={a.id} className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0"><span className="text-lg shrink-0">{a.icon}</span><div className="flex-1 min-w-0"><p className="text-xs text-gray-700 leading-relaxed">{a.msg}</p><button className="text-[10px] text-[#2D4A3E] font-semibold mt-1 hover:underline">{a.action} →</button></div></div>))}</div>
      </div>
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between"><div><p className="text-sm font-semibold">{t(lang, 'autonomous_mode')}</p><p className="text-xs text-gray-400 mt-0.5">{t(lang, 'autonomous_desc')}</p></div><button onClick={() => setAuto(v => !v)} className={`w-12 h-6 rounded-full transition-colors relative ${auto ? 'bg-[#2D4A3E]' : 'bg-gray-200'}`}><motion.div animate={{ x: auto ? 24 : 2 }} className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm" /></button></div>
        {auto && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-3 rounded-xl p-3" style={{ background: 'rgba(45,74,62,0.08)' }}><p className="text-xs text-[#2D4A3E] font-medium">{t(lang, 'autonomous_active')}</p></motion.div>}
      </div>
    </div>
  );
}

function TablesTab({ lang }) {
  return (
    <div className="flex flex-col gap-4 pb-6">
      <div className="grid grid-cols-3 gap-2">{[{ labelKey: 'occupied', value: tables.filter(t => t.status === 'occupied').length, color: '#2D4A3E' }, { labelKey: 'free', value: tables.filter(t => t.status === 'free').length, color: '#22c55e' }, { labelKey: 'reserved', value: tables.filter(t => t.status === 'reserved').length, color: '#C4973B' }].map(s => (<div key={s.labelKey} className="bg-white rounded-2xl p-3 text-center border border-gray-100 shadow-sm"><p className="text-xl font-bold" style={{ color: s.color }}>{s.value}</p><p className="text-[10px] text-gray-500">{t(lang, s.labelKey)}</p></div>))}</div>
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"><p className="text-sm font-semibold mb-3">{t(lang, 'floor_plan_label')}</p><TableGrid /></div>
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <p className="text-sm font-semibold mb-3">{t(lang, 'active_orders')}</p>
        <div className="flex flex-col gap-2">{tables.filter(t => t.status === 'occupied').map(tbl => (<div key={tbl.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0"><div className="w-8 h-8 rounded-xl bg-[#2D4A3E]/10 flex items-center justify-center"><span className="text-xs font-bold text-[#2D4A3E]">T{tbl.id}</span></div><div className="flex-1"><p className="text-sm font-medium">{tbl.guests} {t(lang, 'guests')} · {tbl.order}</p><p className="text-xs text-gray-400">{tbl.time} {t(lang, 'min')}</p></div><span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${tbl.order === 'Payment' ? 'bg-amber-100 text-amber-700' : tbl.order === 'In Kitchen' ? 'bg-blue-100 text-blue-700' : tbl.order === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{tbl.order}</span></div>))}</div>
      </div>
    </div>
  );
}

function InventoryTab({ lang }) {
  const sc = { ok: 'text-green-600 bg-green-50', low: 'text-amber-600 bg-amber-50', critical: 'text-red-600 bg-red-50' };
  const ci = { perishable: '🥩', durable: '🍷', consumable: '🧻' };
  return (
    <div className="flex flex-col gap-4 pb-6">
      <div className="grid grid-cols-3 gap-2">{[{ labelKey: 'critical', value: inventory.filter(i => i.status === 'critical').length, color: '#ef4444' }, { labelKey: 'low_stock', value: inventory.filter(i => i.status === 'low').length, color: '#f59e0b' }, { labelKey: 'ok', value: inventory.filter(i => i.status === 'ok').length, color: '#22c55e' }].map(s => (<div key={s.labelKey} className="bg-white rounded-2xl p-3 text-center border border-gray-100 shadow-sm"><p className="text-xl font-bold" style={{ color: s.color }}>{s.value}</p><p className="text-[10px] text-gray-500">{t(lang, s.labelKey)}</p></div>))}</div>
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-3"><p className="text-sm font-semibold">{t(lang, 'stock_levels')}</p><button className="text-xs text-[#2D4A3E] font-medium">{t(lang, 'auto_order_all')}</button></div>
        <div className="flex flex-col gap-2">{inventory.map(item => (<div key={item.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0"><span className="text-lg shrink-0">{ci[item.category]}</span><div className="flex-1 min-w-0"><div className="flex items-center gap-2"><p className="text-sm font-medium truncate">{item.name}</p><span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${sc[item.status]}`}>{t(lang, item.status === 'ok' ? 'ok' : item.status === 'low' ? 'low_stock' : 'critical')}</span></div><div className="flex items-center gap-2 mt-0.5"><div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${Math.min(100, (item.stock / (item.threshold * 2)) * 100)}%`, background: item.status === 'critical' ? '#ef4444' : item.status === 'low' ? '#f59e0b' : '#22c55e' }} /></div><span className="text-[10px] text-gray-400 shrink-0">{item.stock} {item.unit}</span></div>{item.expiry && <p className="text-[10px] text-red-500 mt-0.5">{t(lang, 'expires_in')} {item.expiry}</p>}</div>{item.status !== 'ok' && <button className="shrink-0 text-[10px] bg-[#2D4A3E] text-white px-2.5 py-1 rounded-lg font-medium">{t(lang, 'order')}</button>}</div>))}</div>
      </div>
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4"><p className="text-xs font-semibold text-amber-800 mb-1">{t(lang, 'ai_waste_insight')}</p><p className="text-xs text-amber-700">{t(lang, 'waste_insight_text')}</p><button className="mt-2 text-xs bg-amber-600 text-white px-3 py-1.5 rounded-xl font-medium">{t(lang, 'apply_ai')}</button></div>
    </div>
  );
}

function StaffTab({ lang }) {
  const sc = { 'clocked-in': 'bg-green-100 text-green-700', 'break': 'bg-amber-100 text-amber-700', 'clocked-out': 'bg-gray-100 text-gray-500' };
  return (
    <div className="flex flex-col gap-4 pb-6">
      <div className="grid grid-cols-3 gap-2">{[{ labelKey: 'on_duty', value: staff.filter(s => s.status === 'clocked-in').length, color: '#22c55e' }, { labelKey: 'on_break', value: staff.filter(s => s.status === 'break').length, color: '#f59e0b' }, { labelKey: 'off', value: staff.filter(s => s.status === 'clocked-out').length, color: '#9ca3af' }].map(s => (<div key={s.labelKey} className="bg-white rounded-2xl p-3 text-center border border-gray-100 shadow-sm"><p className="text-xl font-bold" style={{ color: s.color }}>{s.value}</p><p className="text-[10px] text-gray-500">{t(lang, s.labelKey)}</p></div>))}</div>
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
        <p className="text-sm font-semibold mb-3">{t(lang, 'team_performance')}</p>
        <div className="flex flex-col gap-3">{staff.map(s => (<div key={s.id} className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-[#2D4A3E]/10 flex items-center justify-center shrink-0"><span className="text-xs font-bold text-[#2D4A3E]">{s.name.charAt(0)}</span></div><div className="flex-1 min-w-0"><div className="flex items-center gap-2"><p className="text-sm font-medium">{s.name}</p><span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${sc[s.status]}`}>{s.status}</span></div><div className="flex items-center gap-2 mt-0.5"><div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-[#2D4A3E] rounded-full" style={{ width: `${s.performance}%` }} /></div><span className="text-[10px] text-gray-500 shrink-0">{s.performance}%</span></div></div><div className="text-right shrink-0"><p className="text-xs font-medium text-gray-700">{s.role}</p><p className="text-[10px] text-gray-400">{s.hours}h</p></div></div>))}</div>
      </div>
      <div className="rounded-2xl p-4 border border-[#2D4A3E]/20" style={{ background: 'rgba(45,74,62,0.06)' }}><p className="text-xs font-semibold text-[#2D4A3E] mb-1">{t(lang, 'ai_staffing_alert')}</p><p className="text-xs text-gray-700">{t(lang, 'staffing_alert_text')}</p><button className="mt-2 text-xs bg-[#2D4A3E] text-white px-3 py-1.5 rounded-xl font-medium">{t(lang, 'notify_staff')}</button></div>
    </div>
  );
}

function AnalyticsTab({ lang }) {
  return (
    <div className="flex flex-col gap-4 pb-6">
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"><p className="text-sm font-semibold mb-1">{t(lang, 'weekly_revenue')}</p><p className="text-xs text-gray-400 mb-3">{t(lang, 'vs_forecast')}</p><MiniBar data={revenueData.weekly.map((v, i) => ({ label: revenueData.weekLabels[i], value: v }))} lk="label" vk="value" /></div>
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"><p className="text-sm font-semibold mb-3">{t(lang, 'top_dishes')}</p><div className="flex flex-col gap-2">{topDishes.map((d, i) => (<div key={d.name} className="flex items-center gap-3 py-1.5 border-b border-gray-50 last:border-0"><span className="text-xs font-bold text-gray-400 w-4">#{i + 1}</span><div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{d.name}</p><p className="text-xs text-gray-400">{d.orders} {t(lang, 'orders')}</p></div><div className="text-right shrink-0"><p className="text-xs font-semibold text-[#C4973B]">{d.revenue} Lei</p><p className={`text-[10px] font-medium ${d.trend.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>{d.trend}</p></div></div>))}</div></div>
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"><p className="text-sm font-semibold mb-3">{t(lang, 'external_intel')}</p><div className="flex flex-col gap-2">{[{ icon: '🌧️', label: 'Rain tonight', impact: '+45% delivery orders expected' }, { icon: '🎵', label: 'Concert nearby (22:00)', impact: 'Post-event rush +35% at 22:30' }, { icon: '📅', label: 'No public holidays this week', impact: 'Normal traffic expected' }, { icon: '🌡️', label: 'High temp tomorrow (28°C)', impact: '+20% cold drinks demand' }].map(e => (<div key={e.label} className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0"><span className="text-base shrink-0">{e.icon}</span><div><p className="text-xs font-semibold text-gray-800">{e.label}</p><p className="text-xs text-gray-500">{e.impact}</p></div></div>))}</div></div>
    </div>
  );
}

export default function AdminView() {
  const { setScreen, lang } = useStore();
  const [tab, setTab] = useState('overview');

  const TABS = [
    { id: 'overview', labelKey: 'tab_overview', icon: LayoutDashboard },
    { id: 'tables', labelKey: 'tab_tables', icon: Utensils },
    { id: 'inventory', labelKey: 'tab_inventory', icon: Package },
    { id: 'staff', labelKey: 'tab_staff', icon: Users },
    { id: 'analytics', labelKey: 'tab_analytics', icon: BarChart2 },
    { id: 'ai', labelKey: 'tab_ai', icon: Brain },
  ];

  return (
    <div className="flex flex-col bg-gray-50" style={{ minHeight: '100vh' }}>
      <div className="bg-[#1a2e26] text-white px-4 pt-10 pb-3 shrink-0">
        <div className="flex items-center justify-between mb-1">
          <div><p className="text-[10px] text-white/50 uppercase tracking-widest">{t(lang, 'admin_dashboard')}</p><h1 className="text-lg font-bold">Piazzetta degli Amici</h1></div>
          <div className="flex items-center gap-2">
            <div className="relative"><div className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center"><Bell size={16} /></div><span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] flex items-center justify-center font-bold">{aiAlerts.length}</span></div>
            <button onClick={() => setScreen('roleSelect')} className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition"><X size={16} /></button>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-1"><div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /><p className="text-xs text-white/60">{t(lang, 'live_status')} · {fmt(revenueData.today)} Lei · {tables.filter(t => t.status === 'occupied').length} {t(lang, 'tables_active')}</p></div>
      </div>
      <div className="bg-[#1a2e26] px-2 pb-2 shrink-0">
        <div className="flex gap-1 overflow-x-auto">{TABS.map(({ id, labelKey, icon: Icon }) => (<button key={id} onClick={() => setTab(id)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition shrink-0 ${tab === id ? 'bg-white text-[#1a2e26]' : 'text-white/60 hover:text-white hover:bg-white/10'}`}><Icon size={12} />{t(lang, labelKey)}</button>))}</div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.15 }}>
            {tab === 'overview' && <OverviewTab lang={lang} />}
            {tab === 'tables' && <TablesTab lang={lang} />}
            {tab === 'inventory' && <InventoryTab lang={lang} />}
            {tab === 'staff' && <StaffTab lang={lang} />}
            {tab === 'analytics' && <AnalyticsTab lang={lang} />}
            {tab === 'ai' && (
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 mb-4"><div className="w-8 h-8 rounded-xl bg-[#2D4A3E] flex items-center justify-center"><Brain size={16} className="text-white" /></div><div><p className="text-sm font-bold">{t(lang, 'ai_command_center')}</p><p className="text-xs text-gray-400">{t(lang, 'ai_command_desc')}</p></div></div>
                <AICommand lang={lang} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
