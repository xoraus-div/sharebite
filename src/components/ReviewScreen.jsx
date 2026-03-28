import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Instagram, Facebook, X, Gift, Percent, Star as StarIcon, Heart, History } from 'lucide-react';
import useStore from '../store/useStore';
import { restaurant } from '../data/mockData';
import { t } from '../i18n';

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
  </svg>
);

function SignupPopup({ onClose, lang }) {
  const perks = [
    { icon: Percent, labelKey: 'perk_discount', highlight: true },
    { icon: StarIcon, labelKey: 'perk_points' },
    { icon: Heart, labelKey: 'perk_prefs' },
    { icon: History, labelKey: 'perk_history' },
  ];

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }} transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-sm mx-auto z-50 bg-white rounded-3xl p-6 shadow-2xl">
        <div className="flex items-start justify-between mb-4">
          <div className="w-11 h-11 rounded-2xl bg-orange-50 flex items-center justify-center">
            <Gift size={22} className="text-[#2D4A3E]" />
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
            <X size={20} />
          </button>
        </div>
        <h2 className="text-xl font-bold mb-1">{t(lang, 'signup_title')}</h2>
        <p className="text-sm text-gray-400 mb-5">{t(lang, 'signup_subtitle')}</p>
        <div className="flex flex-col gap-2 mb-6">
          {perks.map(({ icon: Icon, labelKey, highlight }) => (
            <div key={labelKey}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm ${highlight ? 'bg-[#2D4A3E]/10 text-[#2D4A3E] font-medium' : 'bg-gray-50 text-gray-700'}`}>
              <Icon size={16} className={highlight ? 'text-[#2D4A3E]' : 'text-gray-400'} />
              {t(lang, labelKey)}
            </div>
          ))}
        </div>
        <button className="w-full bg-[#2D4A3E] text-white py-4 rounded-2xl font-bold text-base hover:bg-[#1E3329] transition mb-3">
          {t(lang, 'signup_cta')}
        </button>
        <button onClick={onClose} className="w-full text-sm text-gray-400 hover:text-gray-600 transition py-1">
          {t(lang, 'signup_dismiss')}
        </button>
      </motion.div>
    </>
  );
}

export default function ReviewScreen() {
  const { setScreen, lang } = useStore();
  const [showSignup, setShowSignup] = useState(true);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const socials = [
    { label: 'Instagram', icon: Instagram, color: 'text-pink-500', bg: 'bg-pink-50 border-pink-200', url: 'https://www.instagram.com/piazzettaamici/' },
    { label: 'Facebook', icon: Facebook, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200', url: 'https://www.facebook.com/PiazzettadegliAmici/' },
    { label: 'TikTok', icon: TikTokIcon, color: 'text-gray-900', bg: 'bg-gray-50 border-gray-200', url: '#' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="px-4 pt-8 pb-16">
      <AnimatePresence>
        {showSignup && <SignupPopup onClose={() => setShowSignup(false)} lang={lang} />}
      </AnimatePresence>

      <div className="bg-white rounded-3xl p-6 text-center mb-6 shadow-sm border border-gray-100">
        <p className="text-5xl mb-3">🌟</p>
        <h2 className="text-2xl font-bold">{t(lang, 'how_was')}</h2>
        <p className="text-gray-500 text-sm mt-1">{t(lang, 'at_restaurant')} {restaurant.name}</p>
      </div>

      <div className="bg-white rounded-2xl p-4 flex justify-center gap-3 mb-4 shadow-sm border border-gray-100">
        {[1, 2, 3, 4, 5].map(s => (
          <button key={s} onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)} onClick={() => setRating(s)}>
            <Star size={36} className={`transition ${s <= (hover || rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
          </button>
        ))}
      </div>

      <textarea value={review} onChange={e => setReview(e.target.value)}
        placeholder={t(lang, 'review_placeholder')} rows={3}
        className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-gray-300 mb-4" />

      {!submitted ? (
        <button onClick={() => setSubmitted(true)} disabled={rating === 0}
          className={`w-full py-3.5 rounded-2xl font-semibold text-white mb-6 transition ${rating === 0 ? 'bg-gray-300' : 'bg-[#2D4A3E] hover:bg-[#1E3329]'}`}>
          {t(lang, 'submit_review')}
        </button>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center mb-6">
          <p className="text-green-700 font-semibold">{t(lang, 'thanks_feedback')}</p>
        </motion.div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 p-4">
        <p className="text-sm font-semibold mb-1">{t(lang, 'follow')} {restaurant.name}</p>
        <p className="text-xs text-gray-400 mb-3">{t(lang, 'follow_subtitle')}</p>
        <div className="flex flex-col gap-2">
          {socials.map(({ label, icon: Icon, color, bg, url }) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium transition hover:opacity-80 ${bg}`}>
              <Icon className={color} />
              <span>{t(lang, 'follow_on')} {label}</span>
            </a>
          ))}
        </div>
      </div>

      <button onClick={() => setScreen('menu')} className="w-full mt-4 py-3 text-sm text-gray-400 hover:text-gray-600 transition">
        {t(lang, 'back_to_menu')}
      </button>
    </motion.div>
  );
}
