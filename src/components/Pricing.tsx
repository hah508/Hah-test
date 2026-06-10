import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-cyan-400 tracking-[0.2em] uppercase mb-3">简单的定价</h2>
          <p className="mt-2 text-3xl md:text-[40px] font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 sm:text-4xl text-center leading-tight">
            选择适合您的方案
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl flex flex-col hover:bg-white/10 transition-all"
          >
            <h3 className="text-2xl font-bold text-white mb-2">基础版</h3>
            <p className="text-slate-400 mb-6 flex-grow text-sm">适合个人和小团队的轻量级管理</p>
            <div className="mb-8">
              <span className="text-5xl font-extrabold text-white">免费</span>
            </div>
            <ul className="space-y-4 mb-8">
              {['最多支持 5 个协作者', '基础任务与知识管理', '1GB 云端存储空间', '社区交流反馈'].map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-slate-300 text-sm">
                  <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="h-3 w-3 text-cyan-400" />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className="w-full py-4 px-4 bg-white/5 border border-white/10 backdrop-blur-xl text-white font-bold rounded-2xl hover:bg-white/10 transition-all">
              免费注册
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-gradient-to-b from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 backdrop-blur-2xl shadow-2xl relative overflow-hidden flex flex-col hover:bg-white/10 transition-all"
          >
            <div className="absolute top-0 right-0 bg-gradient-to-r from-cyan-400 to-blue-600 text-white text-[10px] font-bold px-4 py-2 rounded-bl-2xl uppercase tracking-widest shadow-lg shadow-cyan-500/20">最受欢迎</div>
            <h3 className="text-2xl font-bold text-white mb-2">专业版</h3>
            <p className="text-cyan-100/70 text-sm mb-6 flex-grow">释放团队全部生产力的最佳选择</p>
            <div className="mb-8 flex items-baseline gap-1">
              <span className="text-5xl font-extrabold text-white">¥49</span>
              <span className="text-cyan-100/70 font-medium">/月</span>
            </div>
            <ul className="space-y-4 mb-8">
              {['无限制的团队协作者', '高级项目视图 (甘特图等)', '100GB 云端存储空间', '24/7 专属在线客服支持', '高级角色与权限控制'].map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-slate-100 text-sm">
                  <div className="w-5 h-5 rounded-full bg-cyan-400 flex items-center justify-center flex-shrink-0">
                    <Check className="h-3 w-3 text-[#0f172a]" />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className="w-full py-4 px-4 bg-white text-slate-900 font-bold rounded-2xl shadow-xl shadow-white/10 hover:scale-[1.02] active:scale-[0.98] transition-all">
              开始 14 天免费试用
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
