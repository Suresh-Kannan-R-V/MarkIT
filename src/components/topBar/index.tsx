import { Bell, Menu, Search, UserCircle, LogOut, Settings, Activity } from "lucide-react";
import { useCommonStore, useUserStore } from "../../store";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Topbar() {
  const navigate = useNavigate();
  const { isOpen, setCommonStates } = useCommonStore();
  const { user, logout, role: storeRole } = useUserStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleSidebar = () => setCommonStates("isOpen", !isOpen);

  const userName = user?.name || "Student User";
  const userRole = storeRole || "Academic Node";

  return (
    <header className="h-20 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 flex items-center justify-between px-6 md:px-10 sticky top-0 z-30 transition-all duration-300">
      <div className="flex items-center gap-6 flex-1">
        <button
          onClick={toggleSidebar}
          className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-2xl lg:hidden text-slate-500 transition-all active:scale-90 border border-transparent hover:border-slate-200 dark:border-slate-800"
        >
          <Menu size={20} />
        </button>

        {/* Action-Oriented Search (Command Bar look) */}
        <div className="hidden md:flex items-center max-w-[280px] w-full relative group">
          <Search className="absolute left-4 text-slate-400/50 group-focus-within:text-primary-500 transition-colors" size={14} />
          <input
            placeholder="COMMAND / SEARCH..."
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl py-2.5 pl-10 pr-4 text-[10px] font-medium tracking-widest focus:ring-4 focus:ring-primary-500/5 focus:border-primary-500/30 transition-all outline-none text-slate-800 dark:text-slate-200 uppercase"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-8">
        {/* Actions Center */}
        <div className="flex items-center gap-5 mr-4">
          <button className="relative p-2.5 text-slate-500 hover:text-primary-500 hover:bg-primary-50 rounded-2xl transition-all border border-transparent hover:border-primary-100 group">
            <Bell size={18} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary-500 rounded-full border-2 border-white" />
          </button>

          <div className="h-8 w-px bg-slate-100" />

          <button
            onClick={() => { logout(); navigate("/auth/login"); }}
            className="flex items-center gap-2.5 px-4 h-10 bg-rose-50/50 hover:bg-rose-100 text-rose-600 rounded-2xl border border-rose-100/50 transition-all group"
          >
            <LogOut size={14} className="transition-transform group-hover:-translate-x-0.5" />
            <span className="text-[11px] font-semibold uppercase tracking-widest hidden sm:block">Log Out</span>
          </button>
        </div>

        {/* User Identity Center */}
        <div className="flex items-center gap-4 pl-6 border-l border-slate-200 dark:border-slate-900">
          <div className="text-right hidden sm:block space-y-0.5">
            <p className="text-[11px] font-semibold text-slate-900 dark:text-white uppercase tracking-tight leading-none">
              {userName}
            </p>
            <p className="text-[9px] font-medium text-primary-500 dark:text-primary-400 uppercase tracking-widest leading-none">
              {userRole}
            </p>
          </div>

          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:border-primary-500/40 hover:bg-white dark:hover:bg-slate-950 transition-all duration-300 shadow-sm overflow-hidden active:scale-95"
            >
              <UserCircle size={22} />
            </button>

            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                <div className="absolute right-0 top-[120%] w-56 z-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                  <div className="p-4 bg-gray-50/30 dark:bg-slate-800/20 flex flex-col items-center text-center border-b border-gray-100 dark:border-slate-800">
                    <p className="text-[13px] font-medium text-gray-800 dark:text-white truncate w-full px-2 uppercase">{userName}</p>
                    <p className="text-[10px] text-gray-400 font-medium truncate w-full px-2 mt-0.5 italic">{userRole}</p>
                  </div>

                  <div className="p-1">
                    <button
                      onClick={() => { setDropdownOpen(false); navigate("/profile"); }}
                      className="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg transition-all group"
                    >
                      <Settings size={12} className="text-gray-400 group-hover:text-primary-600 opacity-60" />
                      <span className="text-[10px] font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-[0.2em]">Settings</span>
                    </button>
                    <button
                      onClick={() => { setDropdownOpen(false); navigate("/activity"); }}
                      className="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg transition-all group"
                    >
                      <Activity size={12} className="text-gray-400 group-hover:text-primary-600 opacity-60" />
                      <span className="text-[10px] font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-[0.2em]">Activity</span>
                    </button>

                    <div className="h-px bg-gray-50 dark:bg-slate-800 my-1 mx-2 opacity-50" />

                    <button
                      onClick={() => { setDropdownOpen(false); logout(); navigate("/auth/login"); }}
                      className="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-all group"
                    >
                      <LogOut size={12} className="text-rose-400 group-hover:text-rose-600" />
                      <span className="text-[10px] font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-[0.2em]">Sign Out</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
