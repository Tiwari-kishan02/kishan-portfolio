import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="glass glow-border rounded-2xl p-10 max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-6">
          <ShieldAlert size={32} className="text-red-400" />
        </div>
        <h1 className="text-5xl font-mono font-bold text-red-400 mb-2">404</h1>
        <h2 className="text-xl font-bold text-slate-100 mb-3">Page Not Found</h2>
        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          The requested coordinate does not exist or has been relocated to another sector.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-500 text-white font-semibold text-sm hover:bg-brand-600 transition-all shadow-glow-sm"
        >
          <ArrowLeft size={16} /> Return to Base
        </Link>
      </div>
    </div>
  );
}
