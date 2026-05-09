/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Loader2, Sparkles, TrendingUp, ShieldCheck, Zap, History, Layout, Share2, User } from "lucide-react";
import { analyzeProduct, generateProductImage, MarketingContent } from "./lib/gemini";
import ProductResult from "./components/ProductResult";

export default function App() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState<MarketingContent | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setContent(null);
    setImageUrl(null);

    try {
      const result = await analyzeProduct(query);
      setContent(result);
      const image = await generateProductImage(result.imagePrompt);
      setImageUrl(image);
    } catch (err) {
      console.error(err);
      setError("Ocorreu um erro ao gerar seu material. Por favor, tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-slate-100 flex font-sans selection:bg-indigo-500/30">
      {/* Sidebar Navigation */}
      <aside className="w-20 lg:w-64 hidden md:flex flex-col border-r border-white/10 backdrop-blur-3xl bg-white/5 sticky top-0 h-screen overflow-y-auto">
        <div className="p-6 flex items-center justify-center lg:justify-start gap-3">
          <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center font-black text-white shadow-lg shadow-indigo-500/20">
            M
          </div>
          <span className="hidden lg:block text-xl font-bold tracking-tight">MarketAI</span>
        </div>

        <nav className="flex-1 px-4 mt-8 space-y-2">
          {[
            { icon: <Layout size={20} />, label: "Dashboard", active: true },
            { icon: <History size={20} />, label: "Recentes", active: false },
            { icon: <Share2 size={20} />, label: "Integrações", active: false },
          ].map((item, i) => (
            <button
              key={i}
              className={`w-full p-3 rounded-xl flex items-center justify-center lg:justify-start gap-3 transition-all ${
                item.active 
                  ? "bg-white/10 border border-white/10 text-white shadow-sm" 
                  : "text-slate-400 hover:bg-white/5 border border-transparent"
              }`}
            >
              {item.icon}
              <span className="hidden lg:block text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 mt-auto border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-400/20 border border-indigo-400/40 flex items-center justify-center text-indigo-300">
              <User size={20} />
            </div>
            <div className="hidden lg:block truncate">
              <div className="text-sm font-medium">Marketing Pro</div>
              <div className="text-[10px] text-indigo-300 uppercase tracking-widest font-bold">Spark Account</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header / Search Bar Top */}
        <header className="h-24 sticky top-0 z-10 backdrop-blur-md bg-slate-950/30 border-b border-white/10 flex items-center px-8 gap-6">
          <form onSubmit={handleSearch} className="flex-1 flex items-center bg-white/5 border border-white/10 rounded-full px-6 py-3 gap-3 focus-within:border-indigo-500/50 transition-all group">
            <Search className="text-slate-400 group-focus-within:text-indigo-400 transition-colors" size={20} />
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Descreva seu produto para criar uma campanha..." 
              className="bg-transparent border-none outline-none text-sm w-full placeholder:text-slate-500" 
              disabled={loading}
            />
          </form>
          <button 
            onClick={handleSearch}
            disabled={loading}
            className="bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 px-8 py-3 rounded-full text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : "GERAR AGORA"}
          </button>
        </header>

        <main className="flex-1 overflow-y-auto px-8 py-12">
          {!content && !loading && !error && (
            <div className="max-w-4xl pt-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase tracking-widest mb-6">
                  <Sparkles size={12} fill="currentColor" /> Nova Geração IA
                </div>
                <h1 className="text-6xl lg:text-7xl font-black tracking-tight leading-[0.95] mb-8 text-white">
                  DOMINE AS REDES <br />
                  <span className="text-indigo-400">COM INTELIGÊNCIA.</span>
                </h1>
                <p className="max-w-2xl text-xl text-slate-400 font-medium leading-relaxed mb-12">
                  Transforme conceitos em ativos de marketing de alta conversão. 
                  Fotos, reels e copys gerados instantaneamente.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { icon: <Zap className="text-indigo-400" />, title: "Instantâneo", desc: "Campanhas criadas em segundos." },
                    { icon: <ShieldCheck className="text-indigo-400" />, title: "High-Res", desc: "Visuals 4K com luz de estúdio." },
                    { icon: <TrendingUp className="text-indigo-400" />, title: "Ready-to-post", desc: "Otimizado para algoritmos." },
                  ].map((item, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ y: -5 }}
                      className="p-6 rounded-3xl backdrop-blur-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                    >
                      <div className="mb-4">{item.icon}</div>
                      <h3 className="font-bold mb-2 text-sm uppercase tracking-tight text-white">{item.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}

          {loading && (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 border-t-4 border-indigo-500 border-r-4 border-r-transparent rounded-full mb-8"
              />
              <h2 className="text-2xl font-black text-white tracking-widest uppercase">
                ESTUDIMARKET <span className="text-indigo-500">LIVE</span>
              </h2>
              <div className="mt-6 flex gap-4 text-slate-500 font-mono text-[9px] uppercase tracking-widest">
                <span className="animate-pulse">ANALYSING SCHEMA</span>
                <span className="opacity-40">•</span>
                <span className="animate-pulse delay-500">RENDERING VISUALS</span>
              </div>
            </div>
          )}

          {error && (
            <div className="max-w-xl mx-auto backdrop-blur-2xl bg-red-500/10 border border-red-500/20 p-8 rounded-3xl text-red-300 text-center font-medium">
              {error}
            </div>
          )}

          <AnimatePresence>
            {content && imageUrl && !loading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                <ProductResult content={content} imageUrl={imageUrl} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="py-8 px-8 border-t border-white/10 flex justify-between items-center text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600">
          <div>MARKETAI v1.0 • SYSTEM ACTIVE</div>
          <div className="flex gap-4">
            <span className="hover:text-indigo-400 transition-colors cursor-pointer">TERMOS</span>
            <span className="hover:text-indigo-400 transition-colors cursor-pointer">PRIVACIDADE</span>
          </div>
        </footer>
      </div>
    </div>
  );
}


