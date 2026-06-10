import { motion } from 'motion/react';
import { Zap, Shield, Smartphone, Globe, Cloud, Layers } from 'lucide-react';

const features = [
  {
    name: '极速响应',
    description: '采用最先进的架构设计，确保每一次点击都能得到瞬间响应，不再等待。',
    icon: Zap,
    iconColor: 'text-cyan-400',
    iconBg: 'bg-cyan-500/20',
  },
  {
    name: '企业级安全',
    description: '银行级别的数据加密，完善的细粒度权限管理系统，全方位保护数据资产。',
    icon: Shield,
    iconColor: 'text-purple-400',
    iconBg: 'bg-purple-500/20',
  },
  {
    name: '全平台同步',
    description: '无论是网页、桌面端还是移动端，您的数据都在云端实时无缝同步。',
    icon: Smartphone,
    iconColor: 'text-emerald-400',
    iconBg: 'bg-emerald-500/20',
  },
  {
    name: '全球加速节点',
    description: '遍布全球的 CDN 节点，确保各类跨国团队都能获得低延迟的用户体验。',
    icon: Globe,
    iconColor: 'text-blue-400',
    iconBg: 'bg-blue-500/20',
  },
  {
    name: '云端协同实时化',
    description: '支持多人同时在线编辑、评论和强大的版本控制体系，沟通从未如此简单。',
    icon: Cloud,
    iconColor: 'text-pink-400',
    iconBg: 'bg-pink-500/20',
  },
  {
    name: '无缝集成生态',
    description: '提供丰富的 API 与插件生态，轻松接入 Slack、GitHub 等你最爱的工具。',
    icon: Layers,
    iconColor: 'text-amber-400',
    iconBg: 'bg-amber-500/20',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-cyan-400 tracking-[0.2em] uppercase mb-3 text-center">核心功能</h2>
          <p className="mt-2 text-3xl md:text-[40px] font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 sm:text-4xl text-center leading-tight">
            为现代团队打造的一切
          </p>
          <p className="mt-6 text-lg text-slate-400 text-center">
            我们重新构思了生产力工具应该有的样子。拒绝无谓的功能堆砌，追求每一个交互细节的深思熟虑。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {features.map((feature, index) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl group hover:bg-white/10 transition-all"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${feature.iconBg}`}>
                <feature.icon className={`h-6 w-6 ${feature.iconColor}`} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feature.name}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Trust Bar inside features section like original frosted glass */}
        <div className="mt-24 flex flex-wrap items-center justify-center gap-12 opacity-40">
          <div className="text-sm font-bold uppercase tracking-widest text-slate-300">Nexus</div>
          <div className="text-sm font-bold uppercase tracking-widest text-slate-300">Quantos</div>
          <div className="text-sm font-bold uppercase tracking-widest text-slate-300">Vantage</div>
          <div className="text-sm font-bold uppercase tracking-widest text-slate-300">Oracle</div>
          <div className="text-sm font-bold uppercase tracking-widest text-slate-300">Aura</div>
        </div>
      </div>
    </section>
  );
}
