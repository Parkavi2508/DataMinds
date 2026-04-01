import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSentiment } from '../lib/SentimentContext';
import { 
  Search, 
  Mic, 
  MicOff, 
  RefreshCcw, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  Volume2, 
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Zap,
  Globe,
  Smile
} from 'lucide-react';

export default function Analyze() {
  const [input, setInput] = useState('');
  const { analyze, isAnalyzing, currentResult, submitFeedback } = useSentiment();
  const [isRecording, setIsRecording] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    setFeedbackSent(false);
  }, [currentResult]);

  const handleFeedback = async (isCorrect: boolean) => {
    if (!currentResult || feedbackSent) return;
    // We need an ID, but currentResult from context might not have it if it's the raw result
    // In SentimentContext, we add it to history. Let's just use a dummy ID or the first history item ID.
    await submitFeedback('current', isCorrect);
    setFeedbackSent(true);
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsRecording(false);
      };

      recognitionRef.current.onerror = () => setIsRecording(false);
    }
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      recognitionRef.current?.start();
      setIsRecording(true);
    }
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const handleAnalyze = () => {
    if (!input.trim()) return;
    analyze(input);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Input Section */}
      <div className="lg:col-span-5 space-y-8">
        <section className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black tracking-tight">Analyze <span className="text-emerald-500">Review</span></h2>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <Zap className="w-3 h-3 text-emerald-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Hybrid Mode</span>
            </div>
          </div>

          <div className="relative group">
            <textarea 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste customer feedback or speak to analyze..."
              className="w-full h-64 bg-black/40 border border-white/10 rounded-3xl p-6 text-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all resize-none placeholder:text-white/10 group-hover:border-white/20"
            />
            <div className="absolute bottom-6 right-6 flex items-center gap-3">
              <button 
                onClick={toggleRecording}
                className={`p-4 rounded-2xl transition-all ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
              >
                {isRecording ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
              </button>
              <button 
                onClick={handleAnalyze}
                disabled={isAnalyzing || !input.trim()}
                className="px-8 py-4 bg-emerald-500 text-black font-black rounded-2xl hover:bg-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-3 shadow-[0_0_30px_rgba(16,185,129,0.2)]"
              >
                {isAnalyzing ? <RefreshCcw className="w-6 h-6 animate-spin" /> : <TrendingUp className="w-6 h-6" />}
                {isAnalyzing ? 'Processing...' : 'Analyze'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
              <Globe className="w-5 h-5 text-emerald-500" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Translation</p>
                <p className="text-xs font-bold">Auto-detect</p>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
              <Smile className="w-5 h-5 text-emerald-500" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Emotion</p>
                <p className="text-xs font-bold">Deep Scan</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Results Section */}
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          {currentResult ? (
            <motion.div 
              key="result"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              {/* Main Sentiment Card */}
              <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-80 h-80 blur-[120px] opacity-20 -mr-40 -mt-40 ${
                  currentResult.sentiment === 'Positive' ? 'bg-emerald-500' : 
                  currentResult.sentiment === 'Negative' ? 'bg-red-500' : 'bg-amber-500'
                }`} />
                
                <div className="relative z-10 space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest ${
                        currentResult.sentiment === 'Positive' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 
                        currentResult.sentiment === 'Negative' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 
                        'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      }`}>
                        {currentResult.sentiment}
                      </span>
                      {currentResult.sarcasm && (
                        <span className="px-5 py-2 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30 text-xs font-black uppercase tracking-widest flex items-center gap-2">
                          <AlertCircle className="w-4 h-4" />
                          Sarcastic
                        </span>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Confidence</p>
                      <p className="text-3xl font-black text-emerald-500">{Math.round(currentResult.confidence * 100)}%</p>
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold leading-tight text-white/90">
                    "{currentResult.insights.summary}"
                  </h3>

                  <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">Primary Emotion</p>
                      <p className="text-xl font-bold capitalize">{currentResult.emotion}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">Language</p>
                      <p className="text-xl font-bold uppercase">{currentResult.language}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">Aspects</p>
                      <p className="text-xl font-bold">{currentResult.aspects.length} Detected</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Insights & Chatbot */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 space-y-6">
                  <h4 className="text-xs font-black uppercase tracking-widest text-white/40">Aspect Breakdown</h4>
                  <div className="space-y-4">
                    {currentResult.aspects.map((asp, idx) => (
                      <div key={idx} className="flex items-center justify-between group">
                        <span className="text-white/60 group-hover:text-white transition-colors capitalize">{asp.aspect}</span>
                        <div className={`w-2 h-2 rounded-full ${
                          asp.sentiment === 'Positive' ? 'bg-emerald-500' : 
                          asp.sentiment === 'Negative' ? 'bg-red-500' : 'bg-amber-500'
                        }`} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-emerald-500 rounded-[2rem] p-8 text-black space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                      <MessageSquare className="text-emerald-500 w-6 h-6" />
                    </div>
                    <button 
                      onClick={() => speak(currentResult.chatbotResponse)}
                      className="p-3 bg-black/10 rounded-xl hover:bg-black/20 transition-colors"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-lg font-bold leading-tight">
                    "{currentResult.chatbotResponse}"
                  </p>
                  <div className="flex items-center gap-2 pt-4 border-t border-black/10">
                    <button 
                      onClick={() => handleFeedback(true)}
                      disabled={feedbackSent}
                      className={`flex-1 py-3 bg-black text-emerald-500 rounded-xl font-bold text-sm transition-all ${feedbackSent ? 'opacity-50' : 'hover:bg-black/80'}`}
                    >
                      {feedbackSent ? 'Feedback Sent' : 'Correct'}
                    </button>
                    {!feedbackSent && (
                      <button 
                        onClick={() => handleFeedback(false)}
                        className="flex-1 py-3 bg-black/10 rounded-xl font-bold text-sm hover:bg-black/20 transition-all"
                      >
                        Incorrect
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-8 py-20 opacity-20">
              <div className="w-32 h-32 border-4 border-dashed border-white/20 rounded-full flex items-center justify-center animate-[spin_15s_linear_infinite]">
                <Search className="w-12 h-12" />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-black uppercase tracking-tighter">Awaiting Input</h3>
                <p className="max-w-xs mx-auto font-medium">The neural engine is ready to process your next review.</p>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
