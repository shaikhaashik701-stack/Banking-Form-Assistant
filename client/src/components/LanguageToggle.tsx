import { useLanguage } from "@/hooks/use-language";
import { motion } from "framer-motion";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="bg-secondary p-1 rounded-full flex items-center relative shadow-inner">
      <motion.div
        className="absolute bg-white rounded-full shadow-sm h-7 w-9 top-1"
        initial={false}
        animate={{
          x: language === 'hi' ? 4 : 44
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      />
      
      <button
        onClick={() => setLanguage('hi')}
        className={`relative z-10 px-3 py-1 text-sm font-semibold rounded-full transition-colors ${
          language === 'hi' ? 'text-primary' : 'text-muted-foreground'
        }`}
      >
        हिंदी
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`relative z-10 px-3 py-1 text-sm font-semibold rounded-full transition-colors ${
          language === 'en' ? 'text-primary' : 'text-muted-foreground'
        }`}
      >
        ENG
      </button>
    </div>
  );
}
