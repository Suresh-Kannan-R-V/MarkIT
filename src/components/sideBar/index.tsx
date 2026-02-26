import {
  LayoutDashboard,
  LogOut,
  Settings,
  Calendar,
  Star,
  CheckCircle,
  Zap
} from "lucide-react";
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCommonStore, useUserStore } from "../../store";
import { cn } from "../../utils/helper";

const menu = [
  { name: "Workspace", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Attendance", icon: CheckCircle, path: "/attendance" },
  { name: "Daily Pulse", icon: Calendar, path: "/calendar" },
  { name: "Skill Nodes", icon: Star, path: "/skills" },
  { name: "Movement", icon: Zap, path: "/pass" },
  { name: "System", icon: Settings, path: "/settings" },
];

export default function Sidebar({ className }: { className?: string }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showLogout, setShowLogout] = React.useState(false);

  const isOpen = useCommonStore((state) => state.isOpen);
  const setState = useCommonStore((state) => state.setCommonStates);
  const logout = useUserStore((state) => state.logout);

  const handleLogout = async () => {
    setShowLogout(false)
    logout();
    navigate("/auth/login");
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-slate-900/5 lg:hidden backdrop-blur-[2px]"
          onClick={() => setState("isOpen", false)}
        />
      )}

      <aside
        className={cn(
          "flex flex-col h-screen h-[100dvh] bg-white text-slate-600 border-r border-slate-100 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]",
          isOpen ? "w-72" : "w-20",
          "fixed top-0 left-0 lg:sticky",
          !isOpen && "-translate-x-full lg:translate-x-0 border-none lg:border-r",
          className
        )}
      >
        <div className="flex flex-col h-full py-8 px-4">
          {/* Logo Section */}
          <div className="flex items-center gap-3 px-2 mb-12 overflow-hidden shrink-0">
            <div className="shrink-0 w-10 h-10 rounded-2xl bg-[#4f6bff]/90 flex items-center justify-center shadow-lg shadow-blue-100 group-hover:rotate-6 transition-all duration-500">
              <span className="text-white font-semibold text-lg italic">M</span>
            </div>
            {isOpen && (
              <div className="flex flex-col">
                <span className="text-xl font-semibold tracking-tight text-slate-900 uppercase leading-none">
                  Mark<span className="text-primary-500">IT</span>
                </span>
                <span className="text-[9px] font-medium text-slate-400 uppercase tracking-[0.2em] mt-1">Academic Core</span>
              </div>
            )}
          </div>

          <nav className="flex flex-col gap-1.5 grow overflow-y-auto scrollbar-none px-2">
            {menu.map((item) => (
              <SidebarItem
                key={item.name}
                item={item}
                collapsed={!isOpen}
                isActive={location.pathname === item.path || (item.path !== "" && location.pathname.startsWith(item.path + '/'))}
                onClick={() => {
                  navigate(item.path);
                  if (window.innerWidth < 1024) setState("isOpen", false);
                }}
              />
            ))}
          </nav>

          {/* User Profile Hook in Sidebar */}
          <div className="mt-auto pt-6 border-t border-slate-50/50 px-2 space-y-4">
            <SidebarItem
              item={{ name: "Logout", icon: LogOut, path: "" }}
              isLogout={true}
              collapsed={!isOpen}
              isActive={false}
              onClick={() => setShowLogout(true)}
            />
          </div>
        </div>
      </aside>

      {showLogout && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-500 px-6 font-plus">
          <div className="bg-white border border-slate-100/50 rounded-[2.5rem] p-10 w-full max-w-[380px] shadow-2xl text-center space-y-8 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-rose-50/50 text-rose-500/80 rounded-2xl flex items-center justify-center mx-auto mb-2 border border-rose-100/50 shadow-sm">
              <LogOut size={28} strokeWidth={2} />
            </div>
            <div className="space-y-2">
              <h2 className="text-slate-800 text-2xl font-semibold uppercase tracking-tight">System Logout</h2>
              <p className="text-slate-400 text-[11px] font-medium uppercase tracking-[0.2em] leading-relaxed">Terminating academic session</p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setShowLogout(false)}
                className="flex-1 h-14 rounded-2xl text-[11px] font-semibold text-slate-500 bg-slate-50 hover:bg-slate-100 transition-all uppercase tracking-widest"
              >
                Abort
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 h-14 bg-rose-500/90 text-white rounded-2xl text-[11px] font-semibold shadow-xl shadow-rose-100 hover:bg-rose-600 transition-all uppercase tracking-widest"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const SidebarItem = ({ item, isActive, onClick, collapsed, isLogout = false }: { item: any; isActive: boolean; onClick: () => void; collapsed: boolean; isLogout?: boolean }) => {
  const Icon = item.icon;

  return (
    <div
      onClick={onClick}
      className={cn(
        "flex items-center gap-4 px-5 py-3.5 cursor-pointer rounded-2xl transition-all duration-300 group relative overflow-hidden",
        isActive && !isLogout ? "bg-primary-50/50 text-primary-600 shadow-sm" : "text-slate-500 hover:bg-slate-50 hover:text-primary-500",
        isLogout && "text-rose-400 hover:bg-rose-50"
      )}
    >
      {isActive && !isLogout && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-5 bg-primary-500/80 rounded-r-full" />
      )}

      <div className={cn("shrink-0 transition-all duration-500 z-10", isActive && "scale-110")}>
        <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
      </div>

      {!collapsed && (
        <span className={cn(
          "text-[13px] font-medium transition-all duration-300 tracking-wide uppercase z-10",
          isActive ? "text-primary-600" : "group-hover:translate-x-1"
        )}>
          {item.name}
        </span>
      )}

      {collapsed && (
        <div className="absolute left-20 px-3 py-1.5 bg-slate-900/90 text-white text-[9px] font-semibold rounded-lg shadow-2xl opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-2 transition-all pointer-events-none whitespace-nowrap z-50 uppercase tracking-[0.2em] backdrop-blur-md border border-white/10">
          {item.name}
        </div>
      )}
    </div>
  );
};
