import { Hexagon } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-12 bg-[#0f172a]/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-blue-600 rounded flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Hexagon className="h-3.5 w-3.5 text-white" fill="currentColor" />
            </div>
            <span className="font-semibold text-lg text-white tracking-tight">Nova</span>
          </div>
          <div className="flex gap-6 text-sm text-slate-400 font-medium">
            <a href="#" className="hover:text-white transition-colors">关于</a>
            <a href="#" className="hover:text-white transition-colors">博客</a>
            <a href="#" className="hover:text-white transition-colors">服务条款</a>
            <a href="#" className="hover:text-white transition-colors">隐私政策</a>
          </div>
          <p className="text-sm text-slate-500 font-medium">
            © {new Date().getFullYear()} Nova Inc. 保留所有权利。
          </p>
        </div>
      </div>
    </footer>
  );
}
