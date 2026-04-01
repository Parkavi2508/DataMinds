import { useState } from 'react';
import { motion } from 'motion/react';
import { Settings, Cpu, Zap, Shield, RefreshCcw, Database, Terminal } from 'lucide-react';

export default function Engine() {
  const [activeModel, setActiveModel] = useState('hybrid');
  const [threshold, setThreshold] = useState(75);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-12">
      <header>
        <h2 className="text-4xl font-black tracking-tight mb-2">Neural <span className="text-emerald-500">Engine</span></h2>
        <p className="text-white/40 font-medium">Configure the hybrid pipeline and model routing logic.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Model Selection */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-xs font-black uppercase tracking-widest text-white/40">Pipeline Configuration</h3>
          <div className="space-y-4">
            {[
              { id: 'static', name: 'Static ML', desc: 'TF-IDF + Logistic Regression', icon: Database },
              { id: 'hybrid', name: 'Hybrid Mode', desc: 'Confidence-based Routing', icon: Zap },
              { id: 'transformer', name: 'Transformer', desc: 'Gemini 3.1 Flash Preview', icon: Cpu }
            ].map((model) => (
              <button
                key={model.id}
                onClick={() => setActiveModel(model.id)}
                className={`w-full text-left p-6 rounded-[2rem] border transition-all flex items-center gap-4 ${
                  activeModel === model.id 
                    ? 'bg-emerald-500 border-emerald-500 text-black' 
                    : 'bg-white/5 border-white/10 text-white hover:border-white/20'
                }`}
              >
                <div className={`p-3 rounded-xl ${activeModel === model.id ? 'bg-black/10' : 'bg-white/5'}`}>
                  <model.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold">{model.name}</p>
                  <p className={`text-xs ${activeModel === model.id ? 'text-black/60' : 'text-white/40'}`}>{model.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Engine Settings */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 space-y-10">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xl font-bold">Confidence Threshold</h4>
                <span className="text-2xl font-black text-emerald-500">{threshold}%</span>
              </div>
              <p className="text-sm text-white/40 max-w-md">
                Determines when the system routes requests from Static ML to the Transformer engine.
              </p>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={threshold}
                onChange={(e) => setThreshold(parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-white/5">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-emerald-500" />
                  <h4 className="font-bold">Sarcasm Awareness</h4>
                </div>
                <p className="text-xs text-white/40 leading-relaxed">
                  Automatically force Transformer routing when linguistic patterns suggest sarcasm.
                </p>
                <div className="w-12 h-6 bg-emerald-500 rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-black rounded-full" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <RefreshCcw className="w-5 h-5 text-emerald-500" />
                  <h4 className="font-bold">Continuous Learning</h4>
                </div>
                <p className="text-xs text-white/40 leading-relaxed">
                  Periodically retrain the static model using stored user feedback data.
                </p>
                <div className="w-12 h-6 bg-white/10 rounded-full relative">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white/20 rounded-full" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-black border border-white/10 rounded-[2rem] p-8 font-mono text-xs text-emerald-500/60 overflow-hidden relative">
            <div className="absolute top-4 right-4 flex gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500/50" />
              <div className="w-2 h-2 rounded-full bg-amber-500/50" />
              <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
            </div>
            <p className="mb-2 text-white/20"># Neural Engine Console v2.5.0</p>
            <p className="mb-1">Initializing hybrid_pipeline...</p>
            <p className="mb-1">Loading static_weights: 100%</p>
            <p className="mb-1">Connecting to Gemini API: OK</p>
            <p className="mb-1">Routing threshold set to {threshold}%</p>
            <p className="animate-pulse">_</p>
          </div>
        </div>
      </div>
    </div>
  );
}
