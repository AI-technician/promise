import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-900 text-slate-50 py-20 lg:py-32">
      <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1514565111-b7120dbf038f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 to-slate-900"></div>
      
      <div className="relative mx-auto max-w-5xl px-6 lg:px-8 z-10 text-center">
        <motion.h1 
          className="mt-8 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          남양주시 최현덕의 <span className="text-blue-400">약속</span>
        </motion.h1>
        
        <motion.p 
          className="mt-6 text-xl leading-8 text-slate-300 max-w-2xl mx-auto font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          직접 참여하고 결정하는 주민 주권도시, <br className="hidden sm:block" />
          남양주의 더 나은 미래를 위해 10가지 핵심 정책을 추진합니다.
        </motion.p>
        
        <motion.div 
          className="mt-10 flex items-center justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a
            href="#pledges"
            className="rounded-md bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 inline-flex items-center gap-2 transition-all"
          >
            핵심 공약 보기
            <ChevronRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
