import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import useStore from './store/useStore';
import { t } from './i18n';
import Navbar from './components/Navbar';
import BottomTabBar from './components/BottomTabBar';
import MenuList from './components/MenuList';
import MenuItemDetail from './components/MenuItemDetail';
import TableCart from './components/TableCart';
import OrderReview from './components/OrderReview';
import OrderTracking from './components/OrderTracking';
import PaymentScreen from './components/PaymentScreen';
import ReviewScreen from './components/ReviewScreen';
import SplitBill from './components/SplitBill';
import WaiterModal from './components/WaiterModal';
import ChatbotAssistant from './components/ChatbotAssistant';
import RestaurantPattern from './components/RestaurantPattern';

import RoleSelect from './components/RoleSelect';
import SplashScreen from './components/SplashScreen';

import AdminView from './components/AdminView';
import WaiterView from './components/WaiterView';

const screens = {
  splash: SplashScreen,
  roleSelect: RoleSelect,
  menu: MenuList,
  cart: TableCart,
  orderReview: OrderReview,
  tracking: OrderTracking,
  payment: PaymentScreen,
  splitBill: SplitBill,
  review: ReviewScreen,
  admin: AdminView,
  waiter: WaiterView,
};

const noBottomBar = ['splash', 'roleSelect', 'tracking', 'payment', 'splitBill', 'review', 'admin', 'waiter'];

export default function App() {
  const { screen, toast, lang } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const scrollRef = useRef(null);
  const Screen = screens[screen] || MenuList;
  const showBottom = !noBottomBar.includes(screen);

  // Reset scroll + state on screen change
  useEffect(() => {
    setScrolled(false);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [screen]);

  const handleScroll = () => {
    if (scrollRef.current) setScrolled(scrollRef.current.scrollTop > 8);
  };

  return (
    // h-screen + overflow-hidden forces scroll to happen inside #scroll-container, not on body
    <div className="flex justify-center bg-gray-200 h-screen overflow-hidden">
      <div className="relative w-full max-w-lg bg-[#f0ede8] flex flex-col h-screen overflow-hidden">
        {/* Pattern layer */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <RestaurantPattern />
        </div>

        {/* Fixed navbar — glass kicks in on scroll */}
        <Navbar scrolled={scrolled} />

        {/* Scroll container — constrained height so scroll stays here */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className={`flex-1 overflow-y-auto relative z-10 ${showBottom ? 'pb-20' : ''}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.18 }}>
              <Screen />
            </motion.div>
          </AnimatePresence>
        </div>

        {showBottom && <BottomTabBar />}

        <WaiterModal />
        <MenuItemDetail />
        {(screen === 'menu' || screen === 'itemDetail') && <ChatbotAssistant />}

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="fixed bottom-20 left-0 right-0 max-w-lg mx-auto px-4 z-50 pointer-events-none">
              <div className="bg-[#2D4A3E] text-white rounded-2xl px-4 py-3 flex items-center gap-3 shadow-lg">
                <ShoppingBag size={16} className="text-[#C4973B] shrink-0" />
                <p className="text-sm font-medium flex-1 truncate">{toast.itemName} {t(lang, 'added_to_table')}</p>
                <span className="text-xs text-white/60">{toast.guestName}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
