import { useSentiment } from '../lib/SentimentContext';
import { motion } from 'motion/react';
import { History as HistoryIcon, Search, Trash2, Calendar, Clock, ChevronRight } from 'lucide-react';

export default function History() {
  const { history, clearHistory } = useSentiment();

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-black tracking-tight mb-2">Analysis <span className="text-emerald-500">History</span></h2>
          <p className="text-white/40 font-medium">Archive of all processed reviews and their results.</p>
        </div>
        <button 
          onClick={clearHistory}
          className="px-6 py-3 bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl font-bold hover:bg-red-500 hover:text-white transition-all flex items-center gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Clear All
        </button>
      </header>

      <div className="space-y-4">
        {history.length > 0 ? (
          history.map((item, i) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:border-emerald-500/30 transition-all group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      item.sentiment === 'Positive' ? 'bg-emerald-500/20 text-emerald-400' : 
                      item.sentiment === 'Negative' ? 'bg-red-500/20 text-red-400' : 
                      'bg-amber-500/20 text-amber-400'
                    }`}>
                      {item.sentiment}
                    </span>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-white/20 uppercase tracking-widest">
                      <Calendar className="w-3 h-3" />
                      {new Date(item.timestamp).toLocaleDateString()}
                      <Clock className="w-3 h-3 ml-2" />
                      {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                  <p className="text-lg font-medium text-white/80 line-clamp-2">
                    "{item.text}"
                  </p>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Confidence</p>
                    <p className="text-2xl font-black text-emerald-500">{Math.round(item.confidence * 100)}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Emotion</p>
                    <p className="text-2xl font-black capitalize">{item.emotion}</p>
                  </div>
                  <button className="p-4 bg-white/5 rounded-2xl group-hover:bg-emerald-500 group-hover:text-black transition-all">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="py-32 flex flex-col items-center justify-center text-center space-y-6 opacity-20">
            <HistoryIcon className="w-20 h-20" />
            <div className="space-y-2">
              <h3 className="text-2xl font-bold uppercase tracking-tighter">No History Found</h3>
              <p className="max-w-xs mx-auto">Start analyzing reviews to see your history archive grow.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
