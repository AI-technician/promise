import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { pledgesData } from "../data";
import { 
  Building2, 
  Briefcase, 
  TrainFront, 
  Home, 
  Users, 
  HeartHandshake, 
  Baby, 
  Palette, 
  GraduationCap, 
  Leaf,
  CheckCircle2,
  X,
  Search,
  Share2
} from "lucide-react";

const icons = [
  Building2,
  Briefcase,
  TrainFront,
  Home,
  Users,
  HeartHandshake,
  Baby,
  Palette,
  GraduationCap,
  Leaf
];

const HighlightText = ({ text, highlight }: { text: string; highlight?: string }) => {
  if (!highlight || !highlight.trim()) {
    return <>{text}</>;
  }
  
  const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
  return (
    <>
      {parts.map((part, i) => 
        part.toLowerCase() === highlight.toLowerCase() ? (
          <span key={i} className="text-blue-600 font-bold dark:text-blue-400">{part}</span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
};

const CategoryContent = ({ activeCategory, searchQuery }: { activeCategory: typeof pledgesData[0], searchQuery?: string }) => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    // Determine a clean URL to share (assuming #pledges is the main section ID)
    const baseUrl = window.location.origin + window.location.pathname;
    const url = `${baseUrl}?category=${encodeURIComponent(activeCategory.title)}#pledges`;
    const title = `남양주시 최현덕의 약속 - ${activeCategory.title}`;
    const text = `[10대 핵심 공약] ${activeCategory.title}\n${activeCategory.subtitle}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(`${text}\n${url}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Failed to copy text", err);
      }
    }
  };

  return (
    <>
      <div className="mb-8 lg:mb-10 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3 block transition-colors">
            <HighlightText text={activeCategory.title} highlight={searchQuery} />
          </h2>
          <p className="text-lg text-blue-600 dark:text-blue-400 font-medium pb-6 border-b border-slate-200 dark:border-slate-800 transition-colors">
            "<HighlightText text={activeCategory.subtitle || ''} highlight={searchQuery} />"
          </p>
        </div>
        <div className="relative">
          <button
            onClick={handleShare}
            className="p-2 sm:p-3 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-700/50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors flex items-center justify-center border border-transparent dark:border-slate-600"
            title="공유하기"
            aria-label="공약 공유하기"
          >
            <Share2 className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          
          <AnimatePresence>
            {copied && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute right-0 top-full mt-2 bg-slate-800 dark:bg-slate-700 text-white text-xs px-3 py-2 rounded-lg shadow-lg whitespace-nowrap z-10"
              >
                링크가 복사되었습니다!
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-6 lg:space-y-8">
        {activeCategory.items.map((item, idx) => (
          <div key={idx} className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-5 lg:p-6 border border-slate-100 dark:border-slate-800 transition-colors">
            <h4 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2 transition-colors">
              <span className="w-8 h-8 rounded-full bg-blue-600 dark:bg-blue-500 text-white flex items-center justify-center text-sm shrink-0">
                {idx + 1}
              </span>
              <HighlightText text={item.title} highlight={searchQuery} />
            </h4>
            <ul className="space-y-3 mt-4">
              {item.bullets.map((bullet, bIdx) => (
                <li key={bIdx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base transition-colors">
                    <HighlightText text={bullet} highlight={searchQuery} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
};

export function PledgesViewer() {
  const [activeIndex, setActiveIndex] = useState(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const categoryFromUrl = params.get("category");
      if (categoryFromUrl) {
        const foundIdx = pledgesData.findIndex(p => p.title === categoryFromUrl);
        if (foundIdx !== -1) return foundIdx;
      }
    }
    return 0;
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const activeCategory = pledgesData[activeIndex];

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const lowerQuery = searchQuery.toLowerCase();
    
    return pledgesData.map(category => {
      const matchCategory = category.title.toLowerCase().includes(lowerQuery) || (category.subtitle?.toLowerCase().includes(lowerQuery) || false);
      
      const filteredItems = category.items.filter(item => {
        const matchItemTitle = item.title.toLowerCase().includes(lowerQuery);
        const matchBullets = item.bullets.some(b => b.toLowerCase().includes(lowerQuery));
        return matchCategory || matchItemTitle || matchBullets;
      });
      
      return {
        ...category,
        items: filteredItems
      };
    }).filter(category => category.items.length > 0);
  }, [searchQuery]);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  return (
    <section id="pledges" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900 min-h-screen transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl transition-colors">10대 핵심 공약</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 transition-colors">
            남양주시의 변화를 이끌어갈 구체적인 실천 계획입니다
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-10 w-full">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="관심있는 공약 키워드를 입력하세요 (예: 교통, 청년)" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-3.5 sm:py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                aria-label="검색어 지우기"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {searchQuery.trim() ? (
          <div className="max-w-4xl mx-auto">
            {filteredCategories.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-800 transition-colors shadow-sm"
              >
                <p className="text-lg text-slate-500 dark:text-slate-400">"{searchQuery}"에 대한 검색 결과가 없습니다.</p>
              </motion.div>
            ) : (
              <div className="space-y-8">
                {filteredCategories.map((cat, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={idx} 
                    className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors"
                  >
                    <CategoryContent activeCategory={cat} searchQuery={searchQuery} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Navigation Sidebar */}
          <div className="w-full lg:w-1/3 shrink-0">
            <div className="sticky top-24 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
              <div className="p-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 transition-colors">
                <h3 className="font-semibold text-slate-700 dark:text-slate-200">분야별 공약</h3>
              </div>
              <ul className="divide-y divide-slate-100 dark:divide-slate-700">
                {pledgesData.map((category, idx) => {
                  const Icon = icons[idx] || CheckCircle2;
                  const isActive = activeIndex === idx;
                  return (
                    <li key={idx}>
                      <button
                        onClick={() => {
                          setActiveIndex(idx);
                          setIsModalOpen(true);
                        }}
                        className={`w-full text-left px-5 py-4 flex items-center gap-4 transition-colors ${
                          isActive 
                            ? "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 relative" 
                            : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-slate-900 dark:hover:text-slate-200"
                        }`}
                      >
                        {isActive && (
                          <motion.div 
                            layoutId="active-indicator"
                            className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 dark:bg-blue-500 hidden lg:block"
                          />
                        )}
                        <span className={`flex-shrink-0 p-2 rounded-lg transition-colors ${isActive ? "bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400" : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400"}`}>
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className={`font-medium ${isActive ? "font-semibold" : ""}`}>
                          {category.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Desktop Content Area */}
          <div className="hidden lg:block lg:w-2/3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 p-10 transition-colors"
              >
                <CategoryContent activeCategory={activeCategory} searchQuery={searchQuery} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        )}
      </div>

      {/* Mobile Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center lg:hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full h-[85vh] sm:h-auto sm:max-h-[85vh] sm:w-[90vw] bg-white dark:bg-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden transition-colors"
            >
              <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-sm border border-blue-100 dark:border-blue-800/50 transition-colors">
                    {(() => {
                      const Icon = icons[activeIndex] || CheckCircle2;
                      return <Icon className="w-5 h-5" />;
                    })()}
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-tight">{activeCategory.title}</h3>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto bg-slate-50/50 dark:bg-slate-900/50 transition-colors">
                <CategoryContent activeCategory={activeCategory} searchQuery={searchQuery} />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
