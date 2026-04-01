import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { BrainCircuit, ArrowRight, Zap, Shield, Globe } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden">
      {/* Hero Section - Recipe 2: Editorial */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[120px] animate-pulse delay-1000" />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <span className="text-emerald-500 font-bold text-xs uppercase tracking-widest">v2.5 Release</span>
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <span className="text-white/60 text-xs font-medium">Multimodal Hybrid Pipeline</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[12vw] md:text-[10vw] font-black leading-[0.85] tracking-tighter uppercase mb-8"
          >
            Sentiment<br />
            <span className="text-emerald-500">Redefined.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-2xl mx-auto text-xl md:text-2xl text-white/40 font-medium leading-relaxed mb-12"
          >
            The world's first multimodal sentiment platform that understands sarcasm, 
            emotion, and intent across text and voice.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link 
              to="/analyze" 
              className="group px-10 py-5 bg-emerald-500 text-black text-xl font-black rounded-2xl hover:bg-emerald-400 transition-all flex items-center gap-3 shadow-[0_0_40px_rgba(16,185,129,0.3)]"
            >
              Start Analyzing
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/dashboard" 
              className="px-10 py-5 bg-white/5 text-white text-xl font-black rounded-2xl border border-white/10 hover:bg-white/10 transition-all"
            >
              View Dashboard
            </Link>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 px-6">
          {[
            { icon: Zap, title: "Hybrid Pipeline", desc: "Switch between static ML and Transformers for optimal speed and accuracy." },
            { icon: Globe, title: "Multilingual", desc: "Native support for 100+ languages with automatic translation and detection." },
            { icon: Shield, title: "Enterprise Ready", desc: "Secure feedback loops and continuous learning for production environments." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all group"
            >
              <feature.icon className="w-10 h-10 text-emerald-500 mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-white/40 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Marquee - Recipe 5: Brutalist */}
      <div className="py-20 border-y border-white/10 bg-emerald-500 text-black overflow-hidden select-none">
        <div className="flex animate-[marquee_20s_linear_infinite] whitespace-nowrap">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-6xl font-black uppercase tracking-tighter mx-8">
              Real-time Analysis • Multimodal Intelligence • Sarcasm Detection • Aspect Insights • 
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
