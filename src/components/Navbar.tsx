import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { MapPin, Moon, Sun } from "lucide-react";
import { useDarkMode } from "../useDarkMode";

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isDark, toggle } = useDarkMode();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    
    setIsScrolled(latest > 50);
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        isScrolled 
          ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-b border-slate-200 dark:border-slate-800" 
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg ${
              isScrolled 
                ? "bg-blue-600 dark:bg-blue-500 text-white" 
                : "bg-white/20 text-white backdrop-blur-md"
            }`}>
              <MapPin className="h-5 w-5" />
            </div>
            <span className={`font-bold text-lg tracking-tight ${
              isScrolled ? "text-slate-900 dark:text-white" : "text-white"
            }`}>
              최현덕의 약속
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <a 
              href="#pledges" 
              className={`text-sm font-semibold transition-colors px-4 py-2 rounded-md ${
                isScrolled 
                  ? "text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/30" 
                  : "text-white hover:bg-white/10"
              }`}
            >
              공약 보기
            </a>
            <button
              onClick={toggle}
              className={`p-2 rounded-md transition-colors ${
                isScrolled 
                  ? "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" 
                  : "text-white hover:bg-white/10"
              }`}
              aria-label="Toggle Dark Mode"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
