import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlayCircle, 
  UserCheck, 
  BarChart3, 
  History, 
  TrendingUp, 
  Zap,
  HelpCircle,
  Code2,
  Users,
  Cpu,
  Sparkles,
  SlidersHorizontal
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ isOpen, setIsOpen }) {
  const { activeModel, openModelModal } = useAuth();

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'New Interview', path: '/interview/new', icon: PlayCircle, highlight: true },
    { label: 'Candidate Profile', path: '/profile', icon: UserCheck },
    { label: 'Performance', path: '/performance', icon: BarChart3 },
    { label: 'Interview History', path: '/history', icon: History },
    { label: 'Skill Improvement', path: '/improvement', icon: TrendingUp },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-30 md:hidden"
        />
      )}

      <aside
        className={`fixed md:sticky top-16 z-30 h-[calc(100vh-4rem)] w-64 bg-slate-950 border-r border-slate-800/80 p-4 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full justify-between">
          <div className="space-y-6">
            <div className="px-3 py-2">
              <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-3">
                Main Menu
              </p>
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all duration-200 ${
                          isActive
                            ? 'bg-indigo-600/15 text-indigo-300 border border-indigo-500/30 shadow-sm shadow-indigo-500/10'
                            : item.highlight
                            ? 'bg-indigo-600/10 text-indigo-400 hover:bg-indigo-600/20'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}

                {/* AI Model Settings Menu Trigger */}
                <button
                  type="button"
                  onClick={openModelModal}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs text-cyan-400 bg-cyan-950/20 hover:bg-cyan-950/40 border border-cyan-500/30 transition-all duration-200 mt-2"
                >
                  <Cpu className="w-4 h-4 shrink-0" />
                  <span className="font-semibold">AI Model Settings</span>
                </button>
              </nav>
            </div>

            {/* AI Interview Modes Banner */}
            <div className="px-3">
              <div className="p-3.5 rounded-2xl bg-gradient-to-b from-indigo-950/40 to-slate-900 border border-indigo-900/30">
                <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs mb-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>Interview Modes</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                  Practice Technical live code & HR behavioral scenarios.
                </p>
                <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-300">
                  <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-slate-900 border border-slate-800">
                    <Code2 className="w-3 h-3 text-cyan-400" />
                    <span>Technical</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-slate-900 border border-slate-800">
                    <Users className="w-3 h-3 text-emerald-400" />
                    <span>HR Round</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive AI Model Footer Card */}
          <div 
            onClick={openModelModal}
            className="cursor-pointer p-3 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-indigo-500/40 transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5 text-indigo-400">
                <Cpu size={14} className="group-hover:rotate-45 transition-transform" />
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Active AI Model</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">
                Change
              </span>
            </div>
            <p className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">
              {activeModel?.name || 'Gemini 1.5 Pro'}
            </p>
            <p className="text-[10px] text-slate-400">{activeModel?.provider || 'Google DeepMind'}</p>
          </div>
        </div>
      </aside>
    </>
  );
}

