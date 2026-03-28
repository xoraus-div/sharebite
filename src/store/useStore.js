import { create } from 'zustand';
import { users } from '../data/mockData';

const useStore = create((set, get) => ({
  // Session
  currentUser: users[0],
  tableParticipants: users,
  screen: 'splash',
  screenHistory: [], // navigation stack
  lang: 'en',

  // Menu
  selectedItem: null,
  activeCategory: 'All',

  // Cart: [{ id, menuItem, quantity, customizations, addedBy, groupId }]
  cartItems: [],
  cartViewMode: 'person', // person | category

  // Order
  orderPlaced: false,
  orderStatus: 0, // 0-5 steps
  orderGroups: [], // [{ id, name, itemIds }]
  servingPopupSeen: false,

  // Payment
  paymentTab: 'personal',
  selectedPayers: [],
  paymentMethod: null,
  paymentDone: false,
  splitAmount: null, // computed share from SplitBill screen
  splitAllocations: null, // { [cartItemId]: { bucket, sharedWith: [userId] } }

  // Waiter
  waiterModalOpen: false,

  // Chatbot
  chatOpen: false,
  chatMessages: [],

  // Toast
  toast: null, // { itemName, avatar }

  // Actions
  setScreen: (screen) => set(s => ({ screen, screenHistory: [...s.screenHistory, s.screen] })),
  setLang: (lang) => set({ lang }),
  goBack: () => set(s => {
    const history = [...s.screenHistory];
    const prev = history.pop() || 'menu';
    return { screen: prev, screenHistory: history };
  }),
  setSelectedItem: (item) => set({ selectedItem: item }),
  setActiveCategory: (cat) => set({ activeCategory: cat }),

  addToCart: (menuItem, quantity = 1, customizations = []) => {
    const { currentUser, cartItems } = get();
    const existing = cartItems.find(
      (i) => i.menuItem.id === menuItem.id && i.addedBy.id === currentUser.id &&
        JSON.stringify(i.customizations) === JSON.stringify(customizations)
    );
    if (existing) {
      set({ cartItems: cartItems.map(i => i === existing ? { ...i, quantity: i.quantity + quantity } : i) });
    } else {
      set({
        cartItems: [...cartItems, {
          id: `ci-${Date.now()}`,
          menuItem,
          quantity,
          customizations,
          addedBy: currentUser,
          groupId: null,
        }]
      });
    }
    // Show toast — reset serving popup so it shows again on review screen
    set({ toast: { itemName: menuItem.name, guestName: currentUser.name }, servingPopupSeen: false });
    setTimeout(() => set({ toast: null }), 2000);
  },

  removeFromCart: (cartItemId) =>
    set({ cartItems: get().cartItems.filter(i => i.id !== cartItemId) }),

  updateQuantity: (cartItemId, qty) =>
    set({ cartItems: get().cartItems.map(i => i.id === cartItemId ? { ...i, quantity: qty } : i) }),

  setCartViewMode: (mode) => set({ cartViewMode: mode }),

  placeOrder: () => {
    set({ orderPlaced: true, orderStatus: 0, screen: 'tracking' });
    // Simulate order progression
    const steps = [500, 2000, 4000, 6000, 8000];
    steps.forEach((delay, i) => {
      setTimeout(() => set({ orderStatus: i + 1 }), delay);
    });
  },

  setCartItems: (items) => set({ cartItems: items }),
  setServingPopupSeen: () => set({ servingPopupSeen: true }),

  setPaymentTab: (tab) => set({ paymentTab: tab }),
  setPaymentMethod: (method) => set({ paymentMethod: method }),
  setPaymentDone: (val) => set({ paymentDone: val }),
  setSplitAmount: (amount) => set({ splitAmount: amount }),
  setSplitAllocations: (allocs) => set({ splitAllocations: allocs }),

  setWaiterModal: (open) => set({ waiterModalOpen: open }),

  setChatOpen: (open) => set({ chatOpen: open }),
  addChatMessage: (msg) => set({ chatMessages: [...get().chatMessages, msg] }),

  switchUser: (user) => set({ currentUser: user }),

  renameUser: (userId, newName) => set(s => ({
    currentUser: s.currentUser.id === userId ? { ...s.currentUser, name: newName } : s.currentUser,
    tableParticipants: s.tableParticipants.map(u => u.id === userId ? { ...u, name: newName } : u),
    cartItems: s.cartItems.map(i => i.addedBy.id === userId ? { ...i, addedBy: { ...i.addedBy, name: newName } } : i),
  })),
}));

export default useStore;
