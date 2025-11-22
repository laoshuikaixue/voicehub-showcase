import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Music, Users, Calendar, Heart, Activity, RefreshCw, Home, List, Bell, Shield, Settings } from 'lucide-react';

interface ShowcaseProps {
    lang: string;
    content: any;
}

export const InteractiveShowcase: React.FC<ShowcaseProps> = ({ lang, content }) => {
  const { scrollYProgress } = useScroll();
  const rotateX = useTransform(scrollYProgress, [0, 0.3], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0.3, 1]);
  const y = useTransform(scrollYProgress, [0, 0.3], [100, 0]);

  return (
    <section className="py-32 px-4 perspective-1000 relative z-20 bg-dark-950 overflow-hidden">
      {/* Background Glow behind dashboard */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-brand-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          style={{ rotateX, scale, opacity, y }}
          className="relative rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-dark-900"
        >
            <div className="flex h-[800px] md:h-[700px]">
                
                {/* Sidebar - Imitating the Screenshot */}
                <div className="hidden md:flex w-64 bg-dark-sidebar border-r border-white/5 flex-col p-4 gap-1">
                    <div className="flex items-center gap-3 px-4 py-6 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center font-bold text-xl">V</div>
                        <div className="flex flex-col">
                            <span className="font-bold text-white tracking-tight">VoiceHub</span>
                            <span className="text-[10px] text-white/40 uppercase tracking-widest">Dashboard</span>
                        </div>
                    </div>

                    <SidebarItem icon={Home} label={content.systemStatus} active />
                    <div className="h-px bg-white/5 my-2 mx-4" />
                    <div className="px-4 py-2 text-[10px] text-white/30 uppercase tracking-wider font-bold">Content</div>
                    <SidebarItem icon={Calendar} label={content.manageSchedule} />
                    <SidebarItem icon={Music} label={content.quickActions} />
                    <SidebarItem icon={Activity} label={content.recentActivity} />
                    <div className="px-4 py-2 text-[10px] text-white/30 uppercase tracking-wider font-bold mt-4">User</div>
                    <SidebarItem icon={Users} label={content.registeredUsers} />
                    <SidebarItem icon={Shield} label="Admin" />
                </div>

                {/* Main Content Area */}
                <div className="flex-1 bg-black p-6 md:p-8 overflow-hidden flex flex-col">
                    <h2 className="text-2xl font-bold text-white mb-8 font-display">{content.systemStatus}</h2>

                    {/* Stats Row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <StatCard 
                            icon={Music} 
                            value="985" 
                            label={content.totalSongs} 
                            trend="42%" 
                            color="text-brand-500"
                            borderColor="border-brand-500/20"
                        />
                        <StatCard 
                            icon={Users} 
                            value="783" 
                            label={content.registeredUsers} 
                            color="text-emerald-500" 
                        />
                        <StatCard 
                            icon={Calendar} 
                            value="12" 
                            label={content.todaySchedule} 
                            color="text-purple-500" 
                        />
                        <StatCard 
                            icon={Heart} 
                            value="70" 
                            label={content.weeklyRequests} 
                            trend="37%" 
                            color="text-orange-500" 
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 flex-1 min-h-0">
                        {/* Activity Feed */}
                        <div className="md:col-span-7 bg-dark-card rounded-xl border border-white/5 p-6 flex flex-col">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-white/90">{content.recentActivity}</h3>
                                <RefreshCw className="w-4 h-4 text-white/30" />
                            </div>
                            <div className="space-y-6 overflow-hidden">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex gap-4 group">
                                        <div className="relative mt-1">
                                            <div className="w-8 h-8 rounded bg-brand-500/10 flex items-center justify-center text-brand-500">
                                                <Music className="w-4 h-4" />
                                            </div>
                                            {i !== 3 && <div className="absolute top-8 left-1/2 -translate-x-1/2 w-px h-10 bg-white/5" />}
                                        </div>
                                        <div>
                                            <div className="text-sm text-white/90 font-medium mb-1">{content.newSubmission}</div>
                                            <div className="text-xs text-white/50 mb-1">User_{100+i} submitted "Midnight City"</div>
                                            <div className="text-[10px] text-white/30">10 mins ago</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Column: System Status & Quick Actions */}
                        <div className="md:col-span-5 flex flex-col gap-6">
                            
                            {/* System Status */}
                            <div className="bg-dark-card rounded-xl border border-white/5 p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="font-bold text-white/90">{content.systemStatus}</h3>
                                    <span className="px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-500 text-xs font-bold border border-emerald-500/20">{content.online}</span>
                                </div>
                                <div className="space-y-4">
                                    <StatusRow label={content.dbConnection} status={content.normal} />
                                    <StatusRow label={content.apiService} status={content.normal} />
                                    <StatusRow label="Redis Cache" status={content.normal} />
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="bg-dark-card rounded-xl border border-white/5 p-6 flex-1">
                                <h3 className="font-bold text-white/90 mb-4">{content.quickActions}</h3>
                                <div className="space-y-3">
                                    <button className="w-full py-3 px-4 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-sm font-medium transition-colors text-left flex items-center gap-3">
                                        <Calendar className="w-4 h-4" />
                                        {content.manageSchedule}
                                    </button>
                                    <button className="w-full py-3 px-4 rounded-lg bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-colors text-left border border-white/5 flex items-center gap-3">
                                        <Bell className="w-4 h-4" />
                                        Send Notification
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

const SidebarItem = ({ icon: Icon, label, active }: any) => (
    <div className={`flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-all ${active ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/50' : 'text-white/50 hover:text-white hover:bg-white/5'}`}>
        <Icon className="w-4 h-4" />
        <span className="text-sm font-medium">{label}</span>
    </div>
);

const StatCard = ({ icon: Icon, value, label, trend, color, borderColor }: any) => (
    <div className={`bg-dark-card rounded-xl border p-5 relative overflow-hidden group hover:bg-white/[0.02] transition-colors ${borderColor || 'border-white/5'}`}>
        <div className="flex justify-between items-start mb-4">
            <div className={`w-10 h-10 rounded-lg ${color.replace('text-', 'bg-')}/10 flex items-center justify-center ${color}`}>
                <Icon className="w-5 h-5" />
            </div>
            {trend && (
                <div className="flex items-center gap-1 text-xs text-red-400 bg-red-400/10 px-2 py-1 rounded-full border border-red-400/20">
                    <Activity className="w-3 h-3" />
                    {trend}
                </div>
            )}
        </div>
        <div className="text-3xl font-bold text-white mb-1 tracking-tight">{value}</div>
        <div className="text-xs text-white/40 font-medium uppercase tracking-wide">{label}</div>
    </div>
);

const StatusRow = ({ label, status }: any) => (
    <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-white/60">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {label}
        </div>
        <span className="text-white/40">{status}</span>
    </div>
);