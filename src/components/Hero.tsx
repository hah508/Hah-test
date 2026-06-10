import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl tracking-tight text-sm font-medium mb-6"
        >
          <Sparkles className="h-4 w-4 text-cyan-400" />
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-cyan-300">Nova 2.0 现已发布</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-[48px] md:text-[72px] font-extrabold leading-[1.05] tracking-tight mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent"
        >
          更智能的工作流，<br className="hidden md:block" />
          释放你的创造力
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Nova 是一款将任务管理、团队协同与知识沉淀融为一体的现代生产力工具，帮助你和你的团队保持专注，高效达成每一个目标。
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full"
        >
          <button className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold text-lg shadow-2xl shadow-white/10 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
            立即开始使用
            <ArrowRight className="h-5 w-5" />
          </button>
          <button className="px-8 py-4 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl font-bold text-lg hover:bg-white/10 transition-all text-white w-full sm:w-auto">
            观看演示视频
          </button>
        </motion.div>
      </div>
    </section>
  );
}
