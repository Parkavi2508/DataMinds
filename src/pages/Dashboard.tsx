import { motion } from 'motion/react';
import { useSentiment } from '../lib/SentimentContext';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  BarChart3, 
  PieChart as PieChartIcon, 
  Activity,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell,
  BarChart,
  Bar,
  CartesianGrid
} from 'recharts';
import { Link } from 'react-router-dom';

const COLORS = ['#10b981', '#ef4444', '#f59e0b'];

export default function Dashboard() {
  const { history } = useSentiment();

  const sentimentStats = [
    { name: 'Positive', value: history.filter(h => h.sentiment === 'Positive').length },
    { name: 'Negative', value: history.filter(h => h.sentiment === 'Negative').length },
    { name: 'Neutral', value: history.filter(h => h.sentiment === 'Neutral').length },
  ];

  // Reverse to show chronological order (oldest to newest in the last 5)
  const recentActivity = [...history].slice(0, 5).reverse().map(h => ({
    time: new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    confidence: Math.round(h.confidence * 100)
  }));

  const stats = [
    { label: 'Total Analyzed', value: history.length, icon: Activity, color: 'text-blue-500' },
    { label: 'Avg Confidence', value: history.length ? `${Math.round(history.reduce((acc, h) => acc + h.confidence, 0) / history.length * 100)}%` : '0%', icon: TrendingUp, color: 'text-emerald-500' },
    { label: 'Sarcasm Rate', value: history.length ? `${Math.round(history.filter(h => h.sarcasm).length / history.length * 100)}%` : '0%', icon: BarChart3, color: 'text-purple-500' },
    { label: 'Top Emotion', value: history.length ? history.reduce((acc, h) => {
        acc[h.emotion] = (acc[h.emotion] || 0) + 1;
        return acc;
      }, {} as any) : 'N/A', icon: PieChartIcon, color: 'text-amber-500' }
  ];

  // Get the actual top emotion string
  const topEmotion = (stats[3].value && typeof stats[3].value === 'object')
    ? Object.entries(stats[3].value as Record<string, number>).sort((a, b) => b[1] - a[1])[0]?.[0] || 'None'
    : stats[3].value;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-tight mb-2">System <span className="text-emerald-500">Overview</span></h2>
          <p className="text-white/40 font-medium">Real-time performance metrics and sentiment distribution.</p>
        </div>
        <Link 
          to="/analyze" 
          className="px-6 py-3 bg-emerald-500 text-black font-bold rounded-xl hover:bg-emerald-400 transition-all flex items-center gap-2"
        >
          New Analysis
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </header>

      {/* Stats Grid - Recipe 1: Technical */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            drag
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            dragElastic={0.1}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 group hover:border-emerald-500/30 transition-all cursor-grab active:cursor-grabbing z-10"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/20">Live Data</span>
            </div>
            <p className="text-3xl font-black mb-1">{i === 3 ? topEmotion : stat.value}</p>
            <p className="text-xs font-bold uppercase tracking-widest text-white/40">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <motion.div 
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.05}
          className="lg:col-span-8 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-8 cursor-grab active:cursor-grabbing z-10"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-500" />
              Confidence Trends
            </h3>
            <div className="flex items-center gap-4 text-xs font-bold text-white/40 uppercase tracking-widest">
              <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500" /> Accuracy</span>
              <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-white/10" /> Latency</span>
            </div>
          </div>
          <div className="h-80 pointer-events-none">
            {history.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={recentActivity}>
                  <defs>
                    <linearGradient id="colorConf" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis dataKey="time" stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a1a', border: 'none', borderRadius: '12px', color: '#fff' }}
                    itemStyle={{ color: '#10b981' }}
                  />
                  <Area type="monotone" dataKey="confidence" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorConf)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-white/20 font-bold uppercase tracking-widest">No Trend Data Available</div>
            )}
          </div>
        </motion.div>

        <motion.div 
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.05}
          className="lg:col-span-4 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-8 cursor-grab active:cursor-grabbing z-10"
        >
          <h3 className="text-xl font-bold flex items-center gap-2">
            <PieChartIcon className="w-5 h-5 text-emerald-500" />
            Distribution
          </h3>
          <div className="h-64 pointer-events-none">
            {history.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentStats}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {sentimentStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a1a', border: 'none', borderRadius: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-white/20 font-bold uppercase tracking-widest">No Distribution Data</div>
            )}
          </div>
          <div className="space-y-4">
            {sentimentStats.map((stat, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-sm font-medium text-white/60">{stat.name}</span>
                </div>
                <span className="text-sm font-bold">{stat.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent History Preview */}
      <section className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-500" />
            Recent Analyses
          </h3>
          <Link to="/history" className="text-xs font-bold uppercase tracking-widest text-emerald-500 hover:text-emerald-400">View All</Link>
        </div>
        <div className="space-y-4">
          {history.slice(0, 3).map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${
                  item.sentiment === 'Positive' ? 'bg-emerald-500' : 
                  item.sentiment === 'Negative' ? 'bg-red-500' : 'bg-amber-500'
                }`} />
                <p className="text-sm font-medium text-white/80 line-clamp-1 max-w-md">{item.text}</p>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-xs font-bold text-white/40">{new Date(item.timestamp).toLocaleDateString()}</span>
                <span className="text-xs font-black text-emerald-500">{Math.round(item.confidence * 100)}%</span>
              </div>
            </div>
          ))}
          {history.length === 0 && (
            <div className="text-center py-10 text-white/20 font-medium">No recent activity detected.</div>
          )}
        </div>
      </section>
    </div>
  );
}
