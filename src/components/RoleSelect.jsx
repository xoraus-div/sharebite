import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UtensilsCrossed, BellRing, LayoutDashboard, ChevronDown, Check } from 'lucide-react';
import useStore from '../store/useStore';
import PiazzettaLogo from './PiazzettaLogo';
import { t, LANGUAGES } from '../i18n';

export default function RoleSelect() {
  const { setScreen, lang, setLang } = useStore();
  const [langOpen, setLangOpen] = useState(false);
  const currentLang = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0];

  const roles = [
    { id: 'menu', labelKey: 'roleSelect_client_label', descKey: 'roleSelect_client_desc', icon: UtensilsCrossed },
    { id: 'waiter', labelKey: 'roleSelect_waiter_label', descKey: 'roleSelect_waiter_desc', icon: BellRing },
    { id: 'admin', labelKey: 'roleSelect_admin_label', descKey: 'roleSelect_admin_desc', icon: LayoutDashboard },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12">
      {/* Language picker */}
      <div className="absolute top-6 right-6">
        <button
          onClick={() => setLangOpen(o => !o)}
          className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium shadow-sm">
          <span>{currentLang.flag}</span>
          <span>{currentLang.label}</span>
          <ChevronDown size={14} className={`text-gray-400 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
        </button>
        <AnimatePresence>
          {langOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-1 bg-white border border-gray-100 rounded-2xl shadow-xl overflow-hidden z-50 w-full">
              {LANGUAGES.map(l => (
                <button key={l.code} onClick={() => { setLang(l.code); setLangOpen(false); }}
                  className="w-full flex items-center gap-2.5 px-4 py-3 text-sm hover:bg-gray-50 transition text-left">
                  <span>{l.flag}</span>
                  <span className="flex-1">{l.label}</span>
                  {lang === l.code && <Check size={13} className="text-[#2D4A3E]" />}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center mb-10">
        <PiazzettaLogo size={56} className="mb-4" />
        <h1 className="text-2xl font-bold text-gray-900">Piazzetta degli Amici</h1>
        <p className="text-sm text-gray-400 mt-1">{t(lang, 'roleSelect_subtitle')}</p>
      </motion.div>

      <div className="w-full flex flex-col gap-3">
        {roles.map(({ id, labelKey, descKey, icon: Icon }, i) => (
          <motion.button
            key={id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setScreen(id)}
            className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4 flex items-center gap-4 text-left hover:border-[#2D4A3E]/30 transition">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'rgba(45,74,62,0.08)' }}>
              <Icon size={20} className="text-[#2D4A3E]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 text-sm">{t(lang, labelKey)}</p>
              <p className="text-xs text-gray-400 mt-0.5">{t(lang, descKey)}</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-gray-200 shrink-0" />
          </motion.button>
        ))}
      </div>
    </div>
  );
}
