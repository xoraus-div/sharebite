import { motion } from 'framer-motion';
import { Plus, Info, Flame } from 'lucide-react';
import useStore from '../store/useStore';

const tagBadge = {
  popular: { label: '⭐ Popular', cls: 'bg-orange-50 text-orange-600 border border-orange-100' },
  vegetarian: { label: '🌿 Veggie', cls: 'bg-green-50 text-green-600 border border-green-100' },
  vegan: { label: '🌱 Vegan', cls: 'bg-emerald-50 text-emerald-600 border border-emerald-100' },
  spicy: { label: '🔥 Spicy', cls: 'bg-red-50 text-red-600 border border-red-100' },
  'gluten-free': { label: 'GF', cls: 'bg-yellow-50 text-yellow-600 border border-yellow-100' },
  seafood: { label: '🐟 Seafood', cls: 'bg-blue-50 text-blue-600 border border-blue-100' },
  healthy: { label: '💚 Healthy', cls: 'bg-teal-50 text-teal-600 border border-teal-100' },
  alcoholic: { label: '🍸 Cocktail', cls: 'bg-purple-50 text-purple-600 border border-purple-100' },
};

export default function MenuItemCard({ item }) {
  const { setSelectedItem, setScreen, addToCart } = useStore();

  const allBadges = [
    ...item.tags.filter(t => tagBadge[t]).map(t => ({ key: t, ...tagBadge[t] })),
    ...(item.tags.includes('popular') && item.tags.length >= 2
      ? [{ key: 'chefs', label: "👨‍🍳 Chef's Pick", cls: 'bg-gray-100 text-gray-500 border border-gray-200' }]
      : []),
  ].slice(0, 2);

  return (
    <motion.div
      whileTap={{ scale: 0.985 }}
      onClick={() => { setSelectedItem(item); setScreen('itemDetail'); }}
      className="bg-white rounded-2xl shadow-sm overflow-hidden flex gap-0 cursor-pointer mb-1 border border-gray-100">

      {/* Image */}
      <div className="w-24 shrink-0 self-stretch p-2">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-2xl shadow-sm" />
      </div>

      {/* Content */}
      <div className="flex-1 px-3 py-3 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-start justify-between gap-2">
            <p className="font-semibold text-sm leading-snug flex-1">{item.name}</p>
            <span className="font-bold text-sm text-[#C4973B] shrink-0 whitespace-nowrap">{item.price} Lei</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-0.5 line-clamp-2 leading-relaxed">{item.description}</p>
        </div>

        {/* Tags + actions */}
        <div className="flex items-center justify-between mt-2 gap-2">
          <div className="flex gap-1.5 items-center">
            {allBadges.map(badge => (
              <span key={badge.key} className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${badge.cls}`}>
                {badge.label}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 ml-2">
            <button
              onClick={e => { e.stopPropagation(); setSelectedItem(item); setScreen('itemDetail'); }}
              className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 transition">
              <Info size={13} />
            </button>
            <button
              onClick={e => { e.stopPropagation(); addToCart(item); }}
              className="w-7 h-7 bg-[#2D4A3E] text-white rounded-full flex items-center justify-center hover:bg-[#1E3329] transition">
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
