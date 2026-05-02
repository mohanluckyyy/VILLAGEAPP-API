import { motion } from 'motion/react';
import { Card } from '../../components/ui/Card';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Activity, 
  BarChart3, 
  Database, 
  Globe, 
  Key, 
  MapPin, 
  TrendingUp,
  Download,
  Filter,
  AlertCircle
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';

const data = [
  { name: 'Mon', calls: 3200 },
  { name: 'Tue', calls: 4500 },
  { name: 'Wed', calls: 4100 },
  { name: 'Thu', calls: 5600 },
  { name: 'Fri', calls: 4800 },
  { name: 'Sat', calls: 3100 },
  { name: 'Sun', calls: 2800 },
];

const stats = [
  { label: 'Total Requests', value: '128,402', change: '+12.5%', icon: Activity, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { label: 'Avg Latency', value: '42ms', change: '-4ms', icon: Globe, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Error Rate', value: '0.04%', change: 'Healthy', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Active Keys', value: '12', change: 'Manage', icon: Key, color: 'text-indigo-600', bg: 'bg-indigo-50' },
];

const recentActivity = [
  { id: 1, action: 'API Key Created', keyName: 'LogiTrack_Mumbai', status: 'Success', time: '2 mins ago' },
  { id: 2, action: 'Search: Koduru', keyName: 'Demo_Key', status: 'Success', time: '45 mins ago' },
  { id: 3, action: 'Search: Munnar', keyName: 'Demo_Key', status: 'Success', time: '3 hours ago' },
  { id: 4, action: 'Search: Hampi', keyName: 'Demo_Key', status: 'Success', time: '5 hours ago' },
  { id: 5, action: 'Login Attempt', keyName: 'admin@villageapi.com', status: 'Allowed', time: '12 hours ago' },
];

export default function Overview() {
  const { profile, isApproved, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">API Overview</h1>
          <p className="text-slate-500 text-sm mt-1">Monitor your village-level address resolution performance.</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" size="sm" className="bg-white">
             Export CSV
           </Button>
           <Button 
            variant="primary" 
            size="sm" 
            className="indigo-gradient shadow-indigo-100"
            onClick={() => navigate('/dashboard/keys')}
           >
             New API Key
           </Button>
        </div>
      </div>

      {profile?.role === 'client_pending' && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex items-center gap-4 mb-6"
        >
          <div className="bg-amber-100 p-2 rounded-lg">
            <TrendingUp className="w-5 h-5 text-amber-600" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold text-amber-900">Account Pending Approval</h4>
            <p className="text-xs text-amber-700">Full API features will be enabled once your business credentials are verified by our team.</p>
          </div>
          <Button variant="outline" size="sm" className="bg-white text-amber-900 border-amber-200 hover:bg-amber-100">
            Learn More
          </Button>
        </motion.div>
      )}

      {/* Stat Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-5"
          >
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <p className="text-3xl font-bold mt-2 text-slate-900">{stat.value}</p>
            
            <div className="flex items-center mt-2">
              <span className={cn("text-xs font-semibold", stat.color)}>
                {stat.change}
              </span>
              <span className="text-slate-400 text-[10px] ml-1 uppercase font-bold tracking-wider">vs last month</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Mockup */}
        <Card className="lg:col-span-2 p-6 flex flex-col min-h-[400px]">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-slate-800">Request Volume</h3>
            <select className="text-xs border-none bg-slate-50 font-semibold py-1 px-2 rounded-lg cursor-pointer focus:ring-0">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="flex-1 flex items-end space-x-3 pb-2 pt-8">
            <div className="flex-1 bg-indigo-50 rounded-t-xl relative group h-[40%] hover:bg-indigo-100 transition-colors" />
            <div className="flex-1 bg-indigo-100 rounded-t-xl relative group h-[60%] hover:bg-indigo-200 transition-colors" />
            <div className="flex-1 bg-indigo-200 rounded-t-xl relative group h-[35%] hover:bg-indigo-300 transition-colors" />
            <div className="flex-1 bg-indigo-300 rounded-t-xl relative group h-[75%] hover:bg-indigo-400 transition-colors" />
            <div className="flex-1 bg-indigo-400 rounded-t-xl relative group h-[90%] hover:bg-indigo-500 transition-colors" />
            <div className="flex-1 indigo-gradient rounded-t-xl relative group h-[85%] hover:opacity-90 transition-opacity" />
            <div className="flex-1 bg-indigo-100 rounded-t-xl relative group h-[55%] hover:bg-indigo-200 transition-colors" />
          </div>
          <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-4">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="p-0 overflow-hidden flex flex-col">
          <div className="p-6 pb-0">
            <h3 className="font-bold text-slate-800 mb-4">Active API Keys</h3>
          </div>
          <div className="flex-1 overflow-auto p-6 pt-0">
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col group hover:border-indigo-200 transition-colors">
                <div className="flex justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">Production Main</span>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">ACTIVE</span>
                </div>
                <code className="text-[10px] text-slate-500 font-mono truncate">ak_live_78294...f823</code>
                <button className="mt-3 text-[10px] font-bold text-indigo-600 hover:text-indigo-700 text-left uppercase tracking-wider">Copy key</button>
              </div>
              
              <div className="p-4 border border-dashed border-slate-200 rounded-xl flex flex-col opacity-60">
                <div className="flex justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">Staging Key</span>
                  <span className="text-[10px] font-bold bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">IDLE</span>
                </div>
                <code className="text-[10px] text-slate-500 font-mono truncate">ak_test_11092...a311</code>
                <button className="mt-3 text-[10px] font-bold text-slate-400 text-left uppercase tracking-wider">Copy key</button>
              </div>

              <div className="pt-2">
                <Button 
                  className="w-full text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 border-none transition-all"
                  onClick={() => navigate('/dashboard/keys')}
                >
                  Generate New Sandbox Key
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
