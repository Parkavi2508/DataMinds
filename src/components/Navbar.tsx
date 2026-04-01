import { Link, useLocation } from 'react-router-dom';
import { BrainCircuit, LayoutDashboard, Search, History, BarChart3, Settings, User, MessageSquare } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  
  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/analyze', icon: Search, label: 'Analyze' },
    { path: '/chat', icon: MessageSquare, label: 'Chat' },
    { path: '/history', icon: History, label: 'History' },
    { path: '/insights', icon: BarChart3, label: 'Insights' },
    { path: '/engine', icon: Settings, label: 'Engine' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  if (location.pathname === '/') return null;

  return (
    <nav className="border-b border-white/10 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)] group-hover:scale-110 transition-transform">
            <BrainCircuit className="text-black w-5 h-5" />
          </div>
          <h1 className="text-lg font-bold tracking-tight">Sentix<span className="text-emerald-500">AI</span></h1>
        </Link>
        
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                location.pathname === item.path 
                  ? 'bg-emerald-500/10 text-emerald-500' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 border border-white/20" />
        </div>
      </div>
    </nav>
  );
}
