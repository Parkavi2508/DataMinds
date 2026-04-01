import { useSentiment } from '../lib/SentimentContext';
import { motion } from 'motion/react';
import { BarChart3, TrendingUp, AlertCircle, CheckCircle2, ArrowRight, Lightbulb } from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

export default function Insights() {
  const { history } = useSentiment();

  const emotionData = history.length ? Object.entries(
    history.reduce((acc, h) => {
      acc[h.emotion] = (acc[h.emotion] || 0) + 1;
      return acc;
    }, {} as any)
  ).map(([name, value]) => ({ name, value: value as number })) : [];

  const aspectData = history.length ? Object.entries(
    history.reduce((acc, h) => {
      h.aspects.forEach(a => {
        acc[a.aspect] = (acc[a.aspect] || 0) + (a.sentiment === 'Positive' ? 1 : a.sentiment === 'Negative' ? -1 : 0);
      });
      return acc;
    }, {} as any)
  ).map(([name, value]) => ({ name, value: value as number })) : [];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-12">
      <header>
        <h2 className="text-4xl font-black tracking-tight mb-2">Deep <span className="text-emerald-500">Insights</span></h2>
        <p className="text-white/40 font-medium">Advanced behavioral patterns and semantic intelligence.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Emotion Radar */}
        <motion.div 
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.05}
          className="bg-white/5 border border-white/10 rounded-[3rem] p-10 space-y-8 cursor-grab active:cursor-grabbing z-10"
        >
          <h3 className="text-xl font-bold flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            Emotional Landscape
          </h3>
          <div className="h-80 pointer-events-none">
            {emotionData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={emotionData}>
                  <PolarGrid stroke="#ffffff10" />
                  <PolarAngleAxis dataKey="name" stroke="#ffffff40" fontSize={12} />
                  <PolarRadiusAxis stroke="#ffffff10" />
                  <Radar
                    name="Emotions"
                    dataKey="value"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.5}
                  />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-white/20 font-bold uppercase tracking-widest">No Emotion Data</div>
            )}
          </div>
        </motion.div>

        {/* Aspect Performance */}
        <motion.div 
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.05}
          className="bg-white/5 border border-white/10 rounded-[3rem] p-10 space-y-8 cursor-grab active:cursor-grabbing z-10"
        >
          <h3 className="text-xl font-bold flex items-center gap-3">
            <BarChart3 className="w-5 h-5 text-emerald-500" />
            Aspect Performance
          </h3>
          <div className="h-80 pointer-events-none">
            {aspectData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={aspectData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="#ffffff40" fontSize={12} width={100} />
                  <Tooltip 
                    cursor={{ fill: '#ffffff05' }}
                    contentStyle={{ backgroundColor: '#1a1a1a', border: 'none', borderRadius: '12px' }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {aspectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.value >= 0 ? '#10b981' : '#ef4444'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-white/20 font-bold uppercase tracking-widest">No Aspect Data</div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Actionable Recommendations */}
      <section className="space-y-6">
        <h3 className="text-xl font-bold flex items-center gap-3">
          <Lightbulb className="w-5 h-5 text-emerald-500" />
          Strategic Recommendations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Product Quality", impact: "High", action: "Address battery life concerns in the next hardware revision." },
            { title: "Customer Service", impact: "Medium", action: "Reduce response times for technical support tickets." },
            { title: "Pricing Strategy", impact: "Low", action: "Consider seasonal discounts to improve value perception." }
          ].map((rec, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              drag
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.1}
              className="bg-white/5 border border-white/10 rounded-[2rem] p-8 space-y-4 cursor-grab active:cursor-grabbing z-10"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Impact: {rec.impact}</span>
                <ArrowRight className="w-4 h-4 text-white/20" />
              </div>
              <h4 className="text-xl font-bold">{rec.title}</h4>
              <p className="text-sm text-white/40 leading-relaxed">{rec.action}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
