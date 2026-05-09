import { motion } from "motion/react";
import { Download, Share2, Instagram, Facebook, Send, Rocket, Eye, Smartphone } from "lucide-react";
import { MarketingContent } from "../lib/gemini";
import AnimatedReel from "./AnimatedReel";

interface ProductResultProps {
  content: MarketingContent;
  imageUrl: string;
}

export default function ProductResult({ content, imageUrl }: ProductResultProps) {
  const handleDownload = async () => {
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `${content.productName.toLowerCase().replace(/\s+/g, "-")}-marketing.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: content.productName,
          text: content.socialCaption,
          url: window.location.href,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      navigator.clipboard.writeText(content.socialCaption);
      alert("Legenda copiada para a área de transferência!");
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
      {/* Visual Assets Pane */}
      <div className="xl:col-span-12 flex flex-col gap-6">
        <div className="flex items-center justify-between mb-2">
            <h2 className="text-3xl font-black text-white tracking-tight">
              {content.productName}
            </h2>
            <div className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
              <Rocket size={12} /> Campanha Ativa
            </div>
          </div>
          <p className="text-lg text-slate-400 font-medium italic mb-4 max-w-3xl">
            "{content.shortDescription}"
          </p>
      </div>

      <div className="xl:col-span-8 space-y-6">
        {/* Main Preview Card */}
        <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/20 group">
          <img 
            src={imageUrl} 
            alt={content.productName} 
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
          
          <div className="absolute top-6 left-6 flex gap-2">
            <div className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Eye size={12} /> Visual Preview
            </div>
            <div className="px-3 py-1 rounded-full bg-indigo-500/40 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-wider text-white">
              4K Studio Quality
            </div>
          </div>

          <div className="absolute bottom-8 left-8 right-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 p-4 rounded-2xl">
                <div className="text-indigo-400 text-[10px] font-black uppercase mb-1 tracking-widest">Destaque 01</div>
                <div className="text-sm text-slate-200 line-clamp-2 font-medium">{content.benefits[0]}</div>
              </div>
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 p-4 rounded-2xl">
                <div className="text-indigo-400 text-[10px] font-black uppercase mb-1 tracking-widest">Destaque 02</div>
                <div className="text-sm text-slate-200 line-clamp-2 font-medium">{content.advantages[0]}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits & Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <section className="backdrop-blur-2xl bg-white/5 border border-white/10 p-6 rounded-3xl">
            <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" /> Benefícios do Produto
            </h4>
            <ul className="space-y-4">
              {content.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed">
                  <div className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5 border border-indigo-500/30">
                    {i + 1}
                  </div>
                  {benefit}
                </li>
              ))}
            </ul>
          </section>

          <section className="backdrop-blur-2xl bg-white/5 border border-white/10 p-6 rounded-3xl">
            <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Vantagens Competitivas
            </h4>
            <ul className="space-y-4">
              {content.advantages.map((adv, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed">
                   <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5 border border-emerald-500/30">
                    <Zap size={10} />
                  </div>
                   {adv}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Social & Sharing Pane */}
      <div className="xl:col-span-4 flex flex-col gap-6">
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col gap-6 shadow-2xl">
          <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
            <Smartphone size={20} className="text-indigo-400" /> Prontos para Postar
          </h3>
          
          {/* Action Buttons */}
          <div className="space-y-3">
             <button 
                onClick={handleShare}
                className="w-full py-4 px-4 bg-indigo-500 hover:bg-indigo-600 border border-indigo-400/50 rounded-2xl flex items-center justify-center gap-3 text-sm font-black transition-all shadow-lg shadow-indigo-500/20"
              >
                <Share2 size={18} /> COMPARTILHAR AGORA
             </button>
             
             <div className="grid grid-cols-2 gap-3">
               <button 
                  onClick={handleDownload}
                  className="py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-[10px] font-bold text-white flex items-center justify-center gap-2 transition-all"
                >
                  <Download size={14} /> FOTO HD
               </button>
               <button 
                  className="py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-[10px] font-bold text-white flex items-center justify-center gap-2 transition-all"
                  onClick={() => alert("Reels Animado gerado no componente. Use o vídeo ao lado para visualização.")}
                >
                  <Rocket size={14} /> REELS MP4
               </button>
             </div>
          </div>

          <div className="h-px bg-white/10 my-1"></div>

          {/* Social Caption Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Suggested Copy</h4>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(content.socialCaption);
                  alert("Copiado!");
                }}
                className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase"
              >
                Copiar
              </button>
            </div>
            <div className="bg-slate-950/50 p-4 rounded-2xl border border-white/5 font-mono text-[11px] leading-relaxed text-slate-400 whitespace-pre-wrap max-h-48 overflow-y-auto custom-scrollbar">
              {content.socialCaption}
            </div>
          </div>

          {/* Network Icons */}
          <div className="flex gap-2 justify-center pt-2">
            {[Instagram, Facebook, Send].map((Icon, i) => (
              <button key={i} className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 transition-all hover:text-white">
                <Icon size={18} />
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Reels Preview */}
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-4 flex flex-col gap-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <Layout className="w-24 h-24" />
          </div>
          <h4 className="text-[10px] font-black text-indigo-300 uppercase tracking-widest pl-2">Live Reel Preview</h4>
          <AnimatedReel content={content} imageUrl={imageUrl} />
        </div>

        {/* Insight Box */}
        <div className="backdrop-blur-2xl bg-indigo-500/5 border border-indigo-500/10 rounded-3xl p-6">
          <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-3 flex items-center gap-2">
            Insight de Marketing
          </h4>
          <p className="text-xs leading-relaxed text-slate-400 italic">
            "A IA otimizou o contraste e os destaques visuais para maximizar a retenção nos Reels. 
            A copy utiliza gatilhos de prova social e escassez para converter leads qualificados."
          </p>
        </div>
      </div>
    </div>
  );
}

