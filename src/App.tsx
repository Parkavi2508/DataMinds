import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SentimentProvider } from './lib/SentimentContext';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Analyze from './pages/Analyze';
import History from './pages/History';
import Insights from './pages/Insights';
import Engine from './pages/Engine';
import Profile from './pages/Profile';
import Chat from './pages/Chat';

export default function App() {
  return (
    <SentimentProvider>
      <Router>
        <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-emerald-500/30">
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/analyze" element={<Analyze />} />
            <Route path="/history" element={<History />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/engine" element={<Engine />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/chat" element={<Chat />} />
          </Routes>
        </div>
      </Router>
    </SentimentProvider>
  );
}
