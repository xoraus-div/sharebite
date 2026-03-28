import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Plus, Check, Info } from 'lucide-react';
import useStore from '../store/useStore';
import { menuItems } from '../data/mockData';
import { t } from '../i18n';

function findSuggestions(input) {
  const lower = input.toLowerCase();

  const tagMap = {
    spicy: ['spicy'],
    vegetarian: ['vegetarian'],
    vegan: ['vegan'],
    healthy: ['healthy', 'gluten-free'],
    'low calorie': ['healthy'],
    seafood: ['seafood'],
    popular: ['popular'],
    alcoholic: ['alcoholic'],
    fish: ['seafood'],
  };

  const catKeywords = {
    pasta: 'Paste', pizza: 'Pizza', risotto: 'Risotti',
    antipasti: 'Antipasti', starter: 'Antipasti',
    fish: 'Secondi di Pesce', seafood: 'Secondi di Pesce',
    meat: 'Secondi di Carne', steak: 'Secondi di Carne', chicken: 'Secondi di Carne',
    dessert: 'Dolce', sweet: 'Dolce',
    drink: 'Bevande', cocktail: 'Bevande', wine: 'Bevande',
  };

  const matchedTagKeys = Object.keys(tagMap).filter(key => lower.includes(key));
  const matchedTags = matchedTagKeys.flatMap(k => tagMap[k]);
  const catEntry = Object.entries(catKeywords).find(([key]) => lower.includes(key));
  const catMatch = catEntry?.[1];
  const catKeyword = catEntry?.[0];

  // Calorie preference
  const wantsLowCal = lower.includes('low calorie') || lower.includes('light') || lower.includes('diet');

  const filtered = menuItems.filter(item => {
    const tagMatch = matchedTags.length === 0 || matchedTags.some(t => item.tags.includes(t));
    const categoryMatch = !catMatch || item.category === catMatch;
    return tagMatch && categoryMatch;
  });

  const sorted = wantsLowCal ? [...filtered].sort((a, b) => a.calories - b.calories) : filtered;

  return sorted.slice(0, 3).map(item => {
    const reasons = [];
    if (matchedTagKeys.includes('spicy') && item.tags.includes('spicy')) reasons.push('spicy');
    if (matchedTagKeys.includes('vegetarian') && item.tags.includes('vegetarian')) reasons.push('vegetarian');
    if (matchedTagKeys.includes('vegan') && item.tags.includes('vegan')) reasons.push('vegan');
    if ((matchedTagKeys.includes('healthy') || matchedTagKeys.includes('low calorie')) && item.tags.includes('healthy')) reasons.push('healthy choice');
    if (matchedTagKeys.includes('seafood') || matchedTagKeys.includes('fish')) {
      if (item.tags.includes('seafood')) reasons.push('seafood');
    }
    if (matchedTagKeys.includes('popular') && item.tags.includes('popular')) reasons.push('popular');
    if (matchedTagKeys.includes('alcoholic') && item.tags.includes('alcoholic')) reasons.push('alcoholic');
    if (catKeyword && item.category === catMatch) reasons.push(catKeyword);
    if (wantsLowCal && item.calories > 0) reasons.push(`${item.calories} kcal`);
    if (item.tags.includes('popular') && reasons.length === 0) reasons.push('popular dish');

    const reason = reasons.length > 0
      ? `${t('en', 'matches')}: ${reasons.join(', ')}`
      : t('en', 'recommended');

    return { ...item, reason };
  });
}

export default function ChatbotAssistant() {
  const { chatOpen, setChatOpen, chatMessages, addChatMessage, addToCart, setSelectedItem, setScreen, lang } = useStore();
  const [input, setInput] = useState('');
  const [addedIds, setAddedIds] = useState({});
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, chatOpen]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', text: input };
    addChatMessage(userMsg);
    const suggestions = findSuggestions(input);
    setInput('');

    setTimeout(() => {
      if (suggestions.length > 0) {
        addChatMessage({ role: 'bot', text: t(lang, 'chat_suggestions'), suggestions });
      } else {
        addChatMessage({ role: 'bot', text: t(lang, 'chat_no_match') });
      }
    }, 600);
  };

  return (
    <>
      {/* Backdrop — blocks interaction with background when chat is open */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-black/20"
            onClick={() => setChatOpen(false)} />
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-24 left-4 z-40 bg-[#2D4A3E] text-white rounded-full shadow-lg flex items-center gap-2 px-4 py-3 hover:bg-[#1E3329] transition" style={{ maxWidth: 'calc(512px - 2rem)', left: 'max(1rem, calc(50vw - 256px + 1rem))' }}>
        <AnimatePresence mode="wait">
          {chatOpen
            ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}><X size={18} /></motion.div>
            : <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} className="flex items-center gap-2">
                <MessageCircle size={18} />
                <span className="text-sm font-semibold">{t(lang, 'help_decide')}</span>
              </motion.div>
          }
        </AnimatePresence>
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-40 z-40 bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
            style={{ maxHeight: '55vh', left: 'max(1rem, calc(50vw - 256px + 1rem))', right: 'max(1rem, calc(50vw - 256px + 1rem))' }}>
            {/* Header */}
            <div className="bg-[#2D4A3E] text-white px-4 py-3 flex items-center gap-2">
              <MessageCircle size={18} />
              <div>
                <p className="font-semibold text-sm">{t(lang, 'food_assistant')}</p>
                <p className="text-xs opacity-70">{t(lang, 'chat_subtitle')}</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {chatMessages.length === 0 && (
                <div className="text-center text-gray-400 text-sm py-4">
                  <p className="text-2xl mb-2">👋</p>
                  <p>{t(lang, 'chat_hint')}</p>
                </div>
              )}
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`px-4 py-2.5 rounded-2xl text-sm max-w-[85%] ${msg.role === 'user' ? 'bg-[#2D4A3E] text-white rounded-br-sm' : 'bg-gray-100 text-gray-800 rounded-bl-sm'}`}>
                    {msg.text}
                  </div>
                  {msg.suggestions && (
                    <div className="flex flex-col gap-2 mt-2 w-full">
                      {msg.suggestions.map(item => (
                        <div key={item.id} className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl p-2.5"
                          onClick={() => { setSelectedItem(item); setScreen('itemDetail'); setChatOpen(false); }}>
                          <img src={item.image} alt={item.name} className="w-10 h-10 rounded-xl object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold truncate">{item.name}</p>
                            <p className="text-[10px] text-gray-400 truncate">{item.reason}</p>
                            <p className="text-xs text-[#C4973B]">{item.price} Lei</p>
                          </div>
                          <button onClick={(e) => {
                            e.stopPropagation();
                            setSelectedItem(item); setScreen('itemDetail'); setChatOpen(false);
                          }}
                            className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shrink-0 text-gray-500 hover:bg-gray-200 transition">
                            <Info size={13} />
                          </button>
                          <button onClick={(e) => {
                            e.stopPropagation();
                            addToCart(item);
                            setAddedIds(prev => ({ ...prev, [item.id]: true }));
                            setTimeout(() => setAddedIds(prev => ({ ...prev, [item.id]: false })), 1500);
                          }}
                            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${addedIds[item.id] ? 'bg-green-500' : 'bg-[#2D4A3E]'} text-white`}>
                            {addedIds[item.id] ? <Check size={13} /> : <Plus size={13} />}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="border-t border-gray-100 p-3 flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder={t(lang, 'chat_placeholder')}
                className="flex-1 bg-gray-100 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
              <button onClick={handleSend} className="w-9 h-9 bg-[#2D4A3E] text-white rounded-xl flex items-center justify-center hover:bg-[#1E3329] transition">
                <Send size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
