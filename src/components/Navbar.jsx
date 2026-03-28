import { ChevronLeft, ShoppingBag } from 'lucide-react';
import useStore from '../store/useStore';
import { t } from '../i18n';

export default function Navbar({ scrolled = false }) {
  const { screen, screenHistory, goBack, cartItems, lang } = useStore();
  const canGoBack = screenHistory.length > 0;
  const totalItems = cartItems.reduce((s, i) => s + i.quantity, 0);

  const titles = {
    cart: t(lang, 'nav_cart'),
    orderReview: t(lang, 'nav_orderReview'),
    tracking: t(lang, 'nav_tracking'),
    payment: t(lang, 'nav_payment'),
    splitBill: t(lang, 'nav_splitBill'),
    review: t(lang, 'nav_review'),
  };

  if (screen === 'splash' || screen === 'roleSelect' || screen === 'menu' || screen === 'itemDetail' || screen === 'admin' || screen === 'waiter') return null;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 max-w-lg mx-auto z-50 px-4 py-4 flex items-center justify-between transition-all duration-300 ${
        scrolled
          ? 'bg-white/20 backdrop-blur-3xl border-b border-white/50'
          : 'bg-transparent'
      }`}
      style={scrolled ? { boxShadow: '0 1px 0 0 rgba(255,255,255,0.4), 0 4px 16px 0 rgba(0,0,0,0.08)' } : {}}
      >
        {canGoBack ? (
          <button onClick={goBack}
            className="w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-sm backdrop-blur-sm">
            <ChevronLeft size={20} className="text-gray-700" />
          </button>
        ) : <div className="w-9" />}

        <h1 className="font-semibold text-base">{titles[screen] || ''}</h1>

        {screen === 'cart' || screen === 'orderReview' ? (
          <div className="relative w-9 flex items-center justify-center">
            <ShoppingBag size={20} className="text-gray-700" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#2D4A3E] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </div>
        ) : <div className="w-9" />}
      </nav>
      <div className="h-[60px]" />
    </>
  );
}
