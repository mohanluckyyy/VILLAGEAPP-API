import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Key, 
  FileText, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  MapPin, 
  Bell, 
  User,
  Search,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { auth } from '../../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { toast } from 'sonner';

export default function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { profile, isAdmin, isApproved } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      toast.success('Logged out successfully');
      navigate('/');
    } catch (e) {
      toast.error('Logout failed');
    }
  };

  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'API Keys', path: '/dashboard/keys', icon: Key, requiresApproved: true },
    { name: 'API Explorer', path: '/dashboard/explorer', icon: Search },
    { name: 'Documentation', path: '/dashboard/docs', icon: FileText },
    ...(isAdmin ? [{ name: 'User Management', path: '/dashboard/admin', icon: Users }] : []),
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar - Desktop */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="hidden lg:flex flex-col bg-white border-r border-slate-200 fixed h-full z-30 transition-all duration-300"
      >
        <div className="p-6 flex items-center justify-between overflow-hidden whitespace-nowrap">
          <Link to="/" className="flex items-center gap-3">
             <div className="indigo-gradient p-1.5 rounded-lg shrink-0 shadow-md shadow-indigo-200">
               <MapPin className="w-5 h-5 text-white" />
             </div>
             <AnimatePresence>
               {isSidebarOpen && (
                 <motion.span 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   className="font-display font-bold text-xl tracking-tight uppercase text-xs gradient-text"
                 >
                   Village API
                 </motion.span>
               )}
             </AnimatePresence>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const isDisabled = item.requiresApproved && !isApproved;
            
            return (
              <Link
                key={item.path}
                to={isDisabled ? '#' : item.path}
                onClick={(e) => isDisabled && e.preventDefault()}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all group relative",
                  isActive 
                    ? "bg-indigo-50 text-indigo-700" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900",
                  isDisabled && "opacity-40 cursor-not-allowed"
                )}
              >
                <item.icon className={cn("w-5 h-5 shrink-0", isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-900")} />
                {isSidebarOpen && <span className="truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {isSidebarOpen && (
          <div className="p-4 border-t border-slate-100">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Monthly Plan</span>
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Premium</span>
              </div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '72%' }}
                  className="bg-indigo-600 h-full rounded-full" 
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-2">7,203 / 10,000 requests used</p>
            </div>
          </div>
        )}

        <div className="p-4 border-t border-slate-100">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-slate-100 text-slate-400"
          >
            {isSidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
          
          <button 
            onClick={handleLogout}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all w-full mt-1",
              !isSidebarOpen && "justify-center"
            )}
          >
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <div className={cn(
        "flex-1 flex flex-col transition-all duration-300",
        "lg:ml-[260px]",
        !isSidebarOpen && "lg:ml-[80px]"
      )}>
        {/* Top Navbar */}
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <button 
               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
               className="lg:hidden p-2 text-slate-500"
             >
               <Menu className="w-6 h-6" />
             </button>
             <form 
               onSubmit={(e) => {
                 e.preventDefault();
                 const query = (e.target as any).search.value;
                 if (query) navigate(`/dashboard/explorer?q=${encodeURIComponent(query)}`);
               }}
               className="hidden sm:flex items-center bg-slate-100 rounded-full px-4 py-1.5 w-64 ring-1 ring-slate-200 focus-within:ring-indigo-500 focus-within:bg-white transition-all shadow-sm group"
             >
                <Search className="w-4 h-4 text-slate-400 mr-2 group-focus-within:text-indigo-500" />
                <input 
                  name="search"
                  type="text" 
                  placeholder="Search villages..." 
                  className="bg-transparent border-none focus:ring-0 text-sm w-full"
                />
             </form>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <button className="relative p-2 text-slate-400 hover:text-slate-600">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            
            <div className="h-8 w-px bg-slate-200" />
            
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-bold text-slate-900">{profile?.displayName || 'User'}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{profile?.role?.replace('_', ' ')}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.uid}`} alt="Avatar" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              className="fixed inset-y-0 left-0 w-[280px] bg-white z-50 lg:hidden flex flex-col p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="bg-primary-600 p-1.5 rounded-lg">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-display font-bold text-xl">VillageAPI</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <nav className="flex-1 space-y-2">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                   const isDisabled = item.requiresApproved && !isApproved;
                  return (
                    <Link
                      key={item.path}
                      to={isDisabled ? '#' : item.path}
                      onClick={() => !isDisabled && setIsMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-4 px-4 py-3 rounded-xl text-base font-medium",
                        isActive ? "bg-primary-50 text-primary-600 font-bold" : "text-slate-600",
                        isDisabled && "opacity-40"
                      )}
                    >
                      <item.icon className="w-6 h-6 shrink-0" />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>

              <button 
                onClick={handleLogout}
                className="flex items-center gap-4 px-4 py-3 rounded-xl text-base font-bold text-red-600 mt-auto bg-red-50"
              >
                <LogOut className="w-6 h-6" />
                Sign Out
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
