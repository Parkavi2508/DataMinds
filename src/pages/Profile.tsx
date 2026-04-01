import { User, Mail, Shield, Key, Bell, Globe, LogOut } from 'lucide-react';
import { motion } from 'motion/react';

export default function Profile() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-12">
      <header className="flex items-center gap-8">
        <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-tr from-emerald-500 to-teal-400 border-4 border-white/10 shadow-2xl" />
        <div>
          <h2 className="text-4xl font-black tracking-tight mb-2">Janani <span className="text-emerald-500">NP</span></h2>
          <p className="text-white/40 font-medium">Senior AI/ML Engineer • Enterprise Tier</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-8">
          <h3 className="text-xs font-black uppercase tracking-widest text-white/40">Account Details</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-emerald-500" />
                <div>
                  <p className="text-xs text-white/40">Email Address</p>
                  <p className="font-bold">janani.np6@gmail.com</p>
                </div>
              </div>
              <button className="text-xs font-bold text-emerald-500">Edit</button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Shield className="w-5 h-5 text-emerald-500" />
                <div>
                  <p className="text-xs text-white/40">Account Status</p>
                  <p className="font-bold">Verified Professional</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-8">
          <h3 className="text-xs font-black uppercase tracking-widest text-white/40">Security</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Key className="w-5 h-5 text-emerald-500" />
                <div>
                  <p className="text-xs text-white/40">API Access</p>
                  <p className="font-bold">Active Key: ••••••••</p>
                </div>
              </div>
              <button className="text-xs font-bold text-emerald-500">Rotate</button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Bell className="w-5 h-5 text-emerald-500" />
                <div>
                  <p className="text-xs text-white/40">Notifications</p>
                  <p className="font-bold">Enabled</p>
                </div>
              </div>
              <div className="w-10 h-5 bg-emerald-500 rounded-full relative">
                <div className="absolute right-1 top-1 w-3 h-3 bg-black rounded-full" />
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="flex items-center justify-between p-8 bg-red-500/5 border border-red-500/10 rounded-[2rem]">
        <div className="flex items-center gap-4">
          <LogOut className="w-6 h-6 text-red-500" />
          <div>
            <p className="font-bold text-red-500">Sign Out</p>
            <p className="text-xs text-red-500/40">End your current session securely.</p>
          </div>
        </div>
        <button className="px-6 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-all">
          Logout
        </button>
      </div>
    </div>
  );
}
