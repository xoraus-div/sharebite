export const revenueData = {
  today: 4820,
  yesterday: 4210,
  forecast: 5100,
  weekly: [3200, 4100, 3800, 4900, 4210, 4820, 5100],
  weekLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Today', 'Forecast'],
};

export const tables = [
  { id: 1, status: 'occupied', guests: 4, order: 'In Kitchen', time: 22 },
  { id: 2, status: 'occupied', guests: 2, order: 'Delivered', time: 45 },
  { id: 3, status: 'free', guests: 0, order: null, time: 0 },
  { id: 4, status: 'occupied', guests: 6, order: 'Ordering', time: 8 },
  { id: 5, status: 'reserved', guests: 3, order: null, time: 0 },
  { id: 6, status: 'free', guests: 0, order: null, time: 0 },
  { id: 7, status: 'occupied', guests: 2, order: 'Payment', time: 58 },
  { id: 8, status: 'occupied', guests: 5, order: 'In Kitchen', time: 15 },
  { id: 9, status: 'free', guests: 0, order: null, time: 0 },
  { id: 10, status: 'reserved', guests: 8, order: null, time: 0 },
  { id: 11, status: 'occupied', guests: 3, order: 'Delivered', time: 38 },
  { id: 12, status: 'free', guests: 0, order: null, time: 0 },
];

export const staff = [
  { id: 1, name: 'Maria P.', role: 'Waiter', status: 'clocked-in', hours: 4.5, performance: 94 },
  { id: 2, name: 'Ion D.', role: 'Chef', status: 'clocked-in', hours: 6.0, performance: 88 },
  { id: 3, name: 'Ana M.', role: 'Waiter', status: 'clocked-in', hours: 3.2, performance: 97 },
  { id: 4, name: 'Radu C.', role: 'Bartender', status: 'clocked-in', hours: 5.1, performance: 91 },
  { id: 5, name: 'Elena V.', role: 'Chef', status: 'break', hours: 5.8, performance: 85 },
  { id: 6, name: 'Mihai T.', role: 'Waiter', status: 'clocked-out', hours: 4.0, performance: 79 },
];

export const inventory = [
  { id: 1, name: 'Shrimp', category: 'perishable', stock: 2.1, unit: 'kg', threshold: 3, status: 'critical', expiry: '2h' },
  { id: 2, name: 'Beef Tenderloin', category: 'perishable', stock: 4.5, unit: 'kg', threshold: 3, status: 'ok', expiry: '2d' },
  { id: 3, name: 'Mozzarella', category: 'perishable', stock: 1.2, unit: 'kg', threshold: 2, status: 'low', expiry: '1d' },
  { id: 4, name: 'Pasta (dry)', category: 'durable', stock: 12, unit: 'kg', threshold: 5, status: 'ok', expiry: null },
  { id: 5, name: 'Olive Oil', category: 'consumable', stock: 3, unit: 'L', threshold: 2, status: 'ok', expiry: null },
  { id: 6, name: 'Napkins', category: 'consumable', stock: 80, unit: 'pcs', threshold: 100, status: 'low', expiry: null },
  { id: 7, name: 'Wine Glasses', category: 'durable', stock: 24, unit: 'pcs', threshold: 20, status: 'ok', expiry: null },
  { id: 8, name: 'Salmon', category: 'perishable', stock: 0.8, unit: 'kg', threshold: 2, status: 'critical', expiry: '4h' },
];

export const aiAlerts = [
  { id: 1, type: 'warning', icon: '🦐', msg: 'Shrimp stock critical — you over-order every Friday. Suggest reducing order by 30%.', action: 'Auto-order optimized amount' },
  { id: 2, type: 'info', icon: '🌧️', msg: 'Rain forecast tonight — delivery orders expected +45%. Prep extra pasta dishes.', action: 'Adjust menu visibility' },
  { id: 3, type: 'success', icon: '📈', msg: 'Table 4 has been ordering for 8 min — upsell opportunity detected.', action: 'Send waiter suggestion' },
  { id: 4, type: 'warning', icon: '👥', msg: 'Peak hour in 45 min (19:00). Current staff may be insufficient.', action: 'Call in backup staff' },
  { id: 5, type: 'info', icon: '🎉', msg: 'Concert at Sala Palatului tonight — post-event rush expected 22:00–23:30.', action: 'Enable fast service mode' },
];

export const topDishes = [
  { name: 'Tagliatelle al Tartufo', orders: 34, revenue: 1360, trend: '+12%' },
  { name: 'Branzino al Forno', orders: 28, revenue: 1540, trend: '+8%' },
  { name: 'Risotto ai Funghi', orders: 22, revenue: 880, trend: '-3%' },
  { name: 'Tiramisù', orders: 41, revenue: 738, trend: '+22%' },
  { name: 'Negroni', orders: 38, revenue: 760, trend: '+15%' },
];

export const aiSuggestions = [
  { id: 1, impact: 'high', icon: '🦐', title: 'Reduce shrimp order by 30%', desc: 'Save ~180 Lei/week in waste', effort: 'Auto' },
  { id: 2, impact: 'high', icon: '📣', title: 'Launch rain-day delivery promo', desc: '+45% delivery revenue expected', effort: '1 click' },
  { id: 3, impact: 'medium', icon: '👨‍🍳', title: 'Add 1 chef for 19:00–21:00', desc: 'Prevent 12 min avg delay spike', effort: 'Notify' },
];

export const hourlyTraffic = [
  { hour: '11', covers: 8 }, { hour: '12', covers: 24 }, { hour: '13', covers: 38 },
  { hour: '14', covers: 32 }, { hour: '15', covers: 18 }, { hour: '16', covers: 12 },
  { hour: '17', covers: 16 }, { hour: '18', covers: 28 }, { hour: '19', covers: 45 },
  { hour: '20', covers: 52 }, { hour: '21', covers: 44 }, { hour: '22', covers: 30 },
];

export const aiChatResponses = {
  profit: { text: "Today's profit is down 3% vs yesterday. Main driver: shrimp waste (+42 Lei) and a slow 15:00–17:00 window with only 12 covers. Recommend: launch a happy hour promo between 15:00–17:00 and reduce shrimp order by 30% this week.", actions: ['Launch happy hour promo', 'Adjust shrimp order'] },
  weekend: { text: "This Saturday: expect peak at 13:00 (42 covers) and 20:00 (58 covers). Sunday: post-church lunch rush 12:30–14:00. Recommend staffing 6 waiters Saturday evening and prepping 20% more pasta dishes.", actions: ['Schedule extra staff', 'Pre-prep pasta'] },
  waste: { text: "Seafood waste is your #1 cost leak — 18% of shrimp and 12% of salmon ordered goes unsold. I recommend reducing Friday shrimp orders by 30% and adding a 'Catch of the Day' special to move surplus salmon.", actions: ['Reduce shrimp order', 'Add daily special'] },
  rush: { text: "Tonight's rush prep: 19:00 peak expected (+35% vs avg). Actions needed: 1) Add 1 chef 18:30–21:30, 2) Pre-prep 15 pasta portions, 3) Chill 20 extra wine glasses, 4) Brief waiters on upsell targets.", actions: ['Schedule chef', 'Pre-prep dishes', 'Brief staff'] },
  default: { text: "I've analyzed your current operations. Revenue is tracking 14% above yesterday. Top opportunity: the 15:00–17:00 slow window — a targeted promo could add ~320 Lei today. Want me to launch it?", actions: ['Launch afternoon promo', 'Show full analysis'] },
};
