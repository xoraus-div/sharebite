import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GripVertical, ChevronRight } from 'lucide-react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import useStore from '../store/useStore';
import { t } from '../i18n';

const FIRST = 'FIRST';
const SECOND = 'SECOND';

function expandToUnits(cartItems) {
  return cartItems.flatMap(ci =>
    Array.from({ length: ci.quantity }, (_, idx) => ({
      unitId: `${ci.id}__${idx}`,
      cartItemId: ci.id,
      menuItem: ci.menuItem,
      addedBy: ci.addedBy,
      customizations: ci.customizations,
    }))
  );
}

function ServingPopup({ cartItems, onDone, lang }) {
  const units = useMemo(() => expandToUnits(cartItems), [cartItems]);
  const [selected, setSelected] = useState(new Set());
  const [showList, setShowList] = useState(false);

  const toggle = (unitId) =>
    setSelected(s => { const n = new Set(s); n.has(unitId) ? n.delete(unitId) : n.add(unitId); return n; });

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 z-50" />
      <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 60 }}
        transition={{ type: 'spring', damping: 28, stiffness: 280 }}
        className="fixed bottom-16 left-0 right-0 max-w-lg mx-auto z-50 bg-white rounded-t-3xl p-5 shadow-2xl"
        style={{ maxHeight: '75vh', display: 'flex', flexDirection: 'column' }}>
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
        <h3 className="text-base font-bold mb-1">{t(lang, 'serve_title')}</h3>
        <p className="text-xs text-gray-400 mb-4">{t(lang, 'serve_subtitle')}</p>

        <button onClick={() => onDone('together')}
          className="w-full bg-[#2D4A3E] text-white py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 mb-3">
          {t(lang, 'bring_together')}
        </button>

        {!showList ? (
          <button onClick={() => setShowList(true)}
            className="w-full border border-gray-200 text-gray-600 py-3 rounded-2xl text-sm font-medium hover:bg-gray-50 transition">
            {t(lang, 'stages_btn')}
          </button>
        ) : (
          <>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">{t(lang, 'select_first')}</p>
            <div className="overflow-y-auto flex-1 flex flex-col gap-2 mb-4">
              {units.map((unit) => {
                const siblings = units.filter(u => u.cartItemId === unit.cartItemId);
                const showNum = siblings.length > 1;
                const unitNum = siblings.findIndex(u => u.unitId === unit.unitId) + 1;
                return (
                  <button key={unit.unitId} onClick={() => toggle(unit.unitId)}
                    className={`flex items-center gap-3 px-3 py-3 rounded-2xl border text-left transition ${selected.has(unit.unitId) ? 'border-[#2D4A3E] bg-gray-50' : 'border-gray-100 bg-white'}`}>
                    <img src={unit.menuItem.image} alt={unit.menuItem.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {unit.menuItem.name}{showNum ? ` #${unitNum}` : ''}
                      </p>
                      <p className="text-xs text-gray-400">{unit.addedBy.name}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition ${selected.has(unit.unitId) ? 'border-[#2D4A3E] bg-[#2D4A3E]' : 'border-gray-300'}`}>
                      {selected.has(unit.unitId) && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                  </button>
                );
              })}
            </div>
            <button onClick={() => onDone(selected, units)}
              className="w-full bg-[#2D4A3E] text-white py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2">
              {t(lang, 'confirm_serving')} <ChevronRight size={16} />
            </button>
            <button onClick={() => onDone(new Set(), units)}
              className="w-full mt-2 py-2.5 text-sm text-gray-400 hover:text-gray-600 transition">
              {t(lang, 'skip_serving')}
            </button>
          </>
        )}
      </motion.div>
    </>
  );
}

function SortableItem({ ci, onMove, otherLabel, hideMove, lang }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: ci.id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  const moveLabel = otherLabel === FIRST ? '1st' : '2nd';

  return (
    <div ref={setNodeRef} style={style}
      className="flex items-center gap-3 bg-white rounded-2xl border border-gray-100 px-3 py-3 mb-2 shadow-sm">
      <button {...attributes} {...listeners} className="text-gray-300 cursor-grab active:cursor-grabbing shrink-0">
        <GripVertical size={16} />
      </button>
      <img src={ci.menuItem.image} alt={ci.menuItem.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">
          {ci.menuItem.name}{ci._unitLabel ? ` ${ci._unitLabel}` : ci.quantity > 1 ? ` ×${ci.quantity}` : ''}
        </p>
        <p className="text-xs text-gray-400">{ci.addedBy.name}</p>
      </div>
      {!hideMove && (
        <button onClick={() => onMove(ci.id)}
          className="text-[10px] text-gray-400 border border-gray-200 rounded-lg px-2 py-1 hover:bg-gray-50 transition shrink-0 whitespace-nowrap">
          → {moveLabel}
        </button>
      )}
    </div>
  );
}

export default function OrderReview() {
  const { cartItems, setCartItems, placeOrder, servingPopupSeen, setServingPopupSeen, lang } = useStore();
  const [showPopup, setShowPopup] = useState(!servingPopupSeen && cartItems.length > 1);
  const [confirmed, setConfirmed] = useState(false);
  const sensors = useSensors(useSensor(PointerSensor));

  const totalUnits = cartItems.reduce((s, i) => s + i.quantity, 0);

  const handlePopupDone = (selectedUnitIds, units) => {
    if (selectedUnitIds === 'together' || (selectedUnitIds instanceof Set && selectedUnitIds.size === 0)) {
      setCartItems(cartItems.map(i => ({ ...i, course: FIRST })));
    } else {
      const newItems = [];
      cartItems.forEach(ci => {
        const ciUnits = units.filter(u => u.cartItemId === ci.id);
        const firstCount = ciUnits.filter(u => selectedUnitIds.has(u.unitId)).length;
        const secondCount = ciUnits.length - firstCount;
        if (firstCount === 0) {
          newItems.push({ ...ci, course: SECOND });
        } else if (secondCount === 0) {
          newItems.push({ ...ci, course: FIRST });
        } else {
          newItems.push({ ...ci, id: `${ci.id}_f`, quantity: firstCount, course: FIRST, _unitLabel: firstCount === 1 ? '#1' : `×${firstCount}` });
          newItems.push({ ...ci, id: `${ci.id}_s`, quantity: secondCount, course: SECOND, _unitLabel: secondCount === 1 ? `#${firstCount + 1}` : `×${secondCount}` });
        }
      });
      setCartItems(newItems);
    }
    setServingPopupSeen();
    setShowPopup(false);
  };

  const handleDragEnd = ({ active, over }) => {
    if (active.id !== over?.id) {
      const oldIdx = cartItems.findIndex(i => i.id === active.id);
      const newIdx = cartItems.findIndex(i => i.id === over.id);
      setCartItems(arrayMove(cartItems, oldIdx, newIdx));
    }
  };

  const moveItem = (id, toCourse) => {
    setCartItems(cartItems.map(i => i.id === id ? { ...i, course: toCourse } : i));
  };

  const firstItems = cartItems.filter(i => i.course === FIRST);
  const secondItems = cartItems.filter(i => !i.course || i.course === SECOND);
  const allTogether = secondItems.length === 0 && firstItems.length > 0;

  return (
    <div className="px-4 pt-4 pb-32">
      <AnimatePresence>
        {showPopup && <ServingPopup cartItems={cartItems} onDone={handlePopupDone} lang={lang} />}
      </AnimatePresence>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={cartItems.map(i => i.id)} strategy={verticalListSortingStrategy}>
          {totalUnits === 1 ? (
            cartItems.map(ci => <SortableItem key={ci.id} ci={ci} onMove={() => {}} otherLabel={SECOND} hideMove lang={lang} />)
          ) : (
            <>
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-gray-800 uppercase tracking-widest">{t(lang, 'bringing_first')}</span>
                  <div className="flex-1 h-px bg-gray-200" />
                  <span className="text-xs text-gray-400">{firstItems.reduce((s, i) => s + i.quantity, 0)} {t(lang, 'items')}</span>
                </div>
                {firstItems.length === 0
                  ? <div className="border-2 border-dashed border-gray-200 rounded-2xl py-5 text-center text-xs text-gray-300">{t(lang, 'no_items_assigned')}</div>
                  : firstItems.map(ci => <SortableItem key={ci.id} ci={ci} onMove={id => moveItem(id, SECOND)} otherLabel={SECOND} hideMove={false} lang={lang} />)
                }
              </div>
              {!allTogether && (
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-gray-800 uppercase tracking-widest">{t(lang, 'bringing_second')}</span>
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-xs text-gray-400">{secondItems.reduce((s, i) => s + i.quantity, 0)} {t(lang, 'items')}</span>
                  </div>
                  {secondItems.length === 0
                    ? <div className="border-2 border-dashed border-gray-200 rounded-2xl py-5 text-center text-xs text-gray-300">{t(lang, 'no_items_assigned')}</div>
                    : secondItems.map(ci => <SortableItem key={ci.id} ci={ci} onMove={id => moveItem(id, FIRST)} otherLabel={FIRST} hideMove={false} lang={lang} />)
                  }
                </div>
              )}
            </>
          )}
        </SortableContext>
      </DndContext>

      {totalUnits > 1 && (
        <button onClick={() => setShowPopup(true)} className="text-xs text-gray-400 underline mb-4 block">
          {t(lang, 'reselect_serving')}
        </button>
      )}

      <div className="fixed bottom-16 left-0 right-0 max-w-lg mx-auto bg-white border-t border-gray-100 px-4 py-4">
        {!confirmed ? (
          <button onClick={() => setConfirmed(true)}
            className="w-full bg-[#2D4A3E] text-white py-3.5 rounded-2xl font-semibold hover:bg-[#1E3329] transition">
            {t(lang, 'place_order')}
          </button>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <p className="font-semibold text-amber-800 mb-1">{t(lang, 'table_done_title')}</p>
            <p className="text-xs text-amber-700 mt-0.5 mb-4">{t(lang, 'table_done_body')}</p>
            <button onClick={placeOrder}
              className="w-full bg-[#2D4A3E] text-white py-3 rounded-xl font-semibold hover:bg-[#1E3329] transition">
              {t(lang, 'send_to_kitchen')}
            </button>
            <button onClick={() => setConfirmed(false)}
              className="w-full mt-2 py-2 text-sm text-gray-400 hover:text-gray-600 transition">
              {t(lang, 'go_back')}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
