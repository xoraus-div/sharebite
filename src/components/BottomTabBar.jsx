import { UtensilsCrossed, BellRing, Users, User } from 'lucide-react';
import useStore from '../store/useStore';
import { t } from '../i18n';

export default function BottomTabBar() {
  const { screen, setScreen, setWaiterModal, cartItems, lang } = useStore();
  const tableCount = cartItems.reduce((s, i) => s + i.quantity, 0);
  const solidScreens = ['orderReview', 'cart'];
  const isSolid = solidScreens.includes(screen);

  const tabs = [
    { id: 'menu', labelKey: 'tab_menu', icon: UtensilsCrossed, action: () => setScreen('menu') },
    { id: 'waiter', labelKey: 'tab_waiter', icon: BellRing, action: () => setWaiterModal(true) },
    { id: 'cart', labelKey: 'tab_table', icon: Users, action: () => setScreen('cart'), badge: tableCount > 0 ? tableCount : null },
    { id: 'profile', labelKey: 'tab_profile', icon: User, action: () => {} },
  ];

  const activeTab = ['menu', 'itemDetail'].includes(screen) ? 'menu'
    : ['cart', 'orderReview'].includes(screen) ? 'cart'
    : screen;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 max-w-lg mx-auto z-50 transition-all duration-300 ${
        isSolid
          ? 'bg-white border-t border-gray-100'
          : 'bg-white/20 backdrop-blur-3xl border-t border-white/50'
      }`}
      style={isSolid ? {} : { boxShadow: '0 -1px 0 0 rgba(255,255,255,0.5), 0 -8px 32px 0 rgba(0,0,0,0.08)' }}
    >
      <div className="px-2 pt-2 pb-5 flex items-center justify-around">
        {tabs.map(({ id, labelKey, icon: Icon, action, badge }) => {
          const active = activeTab === id;
          return (
            <button key={id} onClick={action}
              className="flex flex-col items-center gap-1 px-3 py-1 relative">
              <div className={`relative transition-colors ${active ? 'text-[#2D4A3E]' : 'text-gray-500'}`}>
                <Icon size={22} strokeWidth={active ? 2.2 : 1.8} />
                {badge && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#2D4A3E] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-medium transition-colors ${active ? 'text-[#2D4A3E]' : 'text-gray-500'}`}>
                {t(lang, labelKey)}
              </span>
              {active && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#2D4A3E]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
