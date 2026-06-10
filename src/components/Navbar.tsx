import { Hexagon } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0f172a]/20 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2" style={{ cursor: 'pointer' }}>
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg shadow-lg shadow-cyan-500/20 flex items-center justify-center">
            <Hexagon className="h-5 w-5 text-white" fill="currentColor" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">Nova</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          <a href="#features" className="hover:text-white transition-colors">功能特性</a>
          <a href="#pricing" className="hover:text-white transition-colors">价格</a>
          <a href="#about" className="hover:text-white transition-colors">关于</a>
        </div>
        <div className="flex items-center gap-4 text-slate-300">
          <button className="hidden md:block text-sm font-semibold hover:text-white transition-colors">登录</button>
          <button className="px-6 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full text-sm font-semibold text-white transition-all">
            免费试用
          </button>
        </div>
      </div>
    </nav>
  );
}
