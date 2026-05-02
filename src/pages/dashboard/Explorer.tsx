import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { 
  Search, 
  Database, 
  MapPin, 
  Globe, 
  ShieldCheck, 
  AlertCircle,
  Terminal,
  ChevronRight,
  ArrowRight,
  Loader2,
  Users,
  User,
  Baby,
  Plus
} from 'lucide-react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'sonner';

interface VillageResult {
  id: string;
  name: string;
  district: string;
  state: string;
  pincode: string;
  populationTotal?: number;
  populationMale?: number;
  populationFemale?: number;
  populationChildren?: number;
}

export default function Explorer() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [apiKey, setApiKey] = useState('');
  const [results, setResults] = useState<VillageResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [userKeys, setUserKeys] = useState<{name: string, key: string}[]>([]);

  // Initial search if query param exists
  useEffect(() => {
    if (initialQuery && apiKey) {
      handleSearch();
    }
  }, [initialQuery, apiKey]);

  useEffect(() => {
    const fetchKeys = async () => {
      if (!user) return;
      try {
        const q = query(collection(db, 'apiKeys'), where('userId', '==', user.uid));
        const snapshot = await getDocs(q);
        const keys = snapshot.docs.map(doc => ({
          name: doc.data().name,
          key: doc.data().key
        }));
        setUserKeys(keys);
        if (keys.length > 0) {
          setApiKey(keys[0].key);
        } else {
          setApiKey('ak_sd6teiasdhid49h4w4bn7c');
        }
      } catch (error) {
        console.error('Error fetching keys:', error);
      }
    };
    fetchKeys();
  }, [user]);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) {
      toast.error('Please enter a village name or pincode');
      return;
    }
    if (!apiKey) {
      toast.error('Please select or enter an API Key');
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    
    try {
      // In development, we use the local API
      // We'll try to fetch from our own /api/villages endpoint
      const response = await fetch(`/api/villages?q=${encodeURIComponent(searchQuery)}`, {
        headers: {
          'x-api-key': apiKey
        }
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setResults(data);
      } else {
        toast.error(data.error || 'API Request failed');
        setResults([]);
      }
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Failed to connect to API server');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddMember = async (villageId: string, type: 'male' | 'female' | 'child') => {
    if (!apiKey) {
      toast.error('API Key required to perform updates');
      return;
    }

    setIsUpdating(villageId);
    try {
      const response = await fetch(`/api/villages/${villageId}/add-member`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey
        },
        body: JSON.stringify({ type })
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(`One ${type} member added to ${data.village.name}`);
        // Update local state to reflect change immediately
        setResults(prev => prev.map(v => v.id === villageId ? data.village : v));
      } else {
        toast.error(data.error || 'Failed to add member');
      }
    } catch (error) {
      console.error('Update error:', error);
      toast.error('Failed to connect to API server');
    } finally {
      setIsUpdating(null);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">API Explorer</h1>
          <p className="text-slate-500 text-sm mt-1">Test your integration and verify village data in real-time.</p>
        </div>
      </div>

      <Card className="p-0 border-none shadow-xl shadow-slate-200/50 rounded-[2rem] overflow-hidden">
        <div className="bg-white p-6 md:p-10 border-b border-slate-100">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-4">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">1. Authentication</label>
               <div className="relative group">
                 <select 
                   value={apiKey}
                   onChange={(e) => setApiKey(e.target.value)}
                   className="w-full bg-slate-50 border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all cursor-pointer appearance-none"
                 >
                   <option value="">Select an API Key</option>
                   {userKeys.map(k => (
                     <option key={k.key} value={k.key}>{k.name}</option>
                   ))}
                   <option value="ak_sd6teiasdhid49h4w4bn7c">Sandbox Default (test)</option>
                 </select>
                 <ShieldCheck className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
               </div>
            </div>

            <div className="md:col-span-6">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">2. Search Query</label>
              <div className="relative group">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Village name (e.g., Koduru) or Pincode..."
                  className="w-full bg-slate-50 border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all shadow-sm"
                />
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
              </div>
            </div>

            <div className="md:col-span-2 flex items-end">
              <Button 
                type="submit" 
                className="w-full py-3.5 indigo-gradient shadow-lg shadow-indigo-100 border-none group"
                isLoading={isLoading}
              >
                {!isLoading && <span className="flex items-center gap-2">Execute <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" /></span>}
              </Button>
            </div>
          </form>
        </div>

        <div className="bg-slate-50/50 p-6 md:p-10 min-h-[300px]">
          <AnimatePresence mode="wait">
            {!hasSearched ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-4 text-slate-300">
                  <Database className="w-12 h-12" />
                </div>
                <h3 className="text-slate-900 font-bold text-lg mb-1">Payload Viewer</h3>
                <p className="text-slate-500 text-sm max-w-xs">Run a search to see the raw JSON response from our village data engine.</p>
              </motion.div>
            ) : results.length > 0 ? (
              <motion.div 
                key="results"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                   <h3 className="font-bold text-slate-800 flex items-center gap-2 text-sm">
                     <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                     {results.length} Villages Found
                   </h3>
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-slate-200">200 OK</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left">
                  {results.map((village) => (
                    <motion.div
                      key={village.id}
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all group"
                    >
                      <div className="flex items-start justify-between mb-6">
                         <div className="flex items-center gap-4">
                            <div className="bg-indigo-50 p-3 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                               <MapPin className="w-6 h-6 text-indigo-600 group-hover:text-white" />
                            </div>
                            <div>
                               <h4 className="font-bold text-slate-900 text-xl">{village.name}</h4>
                               <p className="text-xs text-slate-400 font-medium">{village.district}, {village.state}</p>
                            </div>
                         </div>
                         <div className="bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                           <span className="text-[10px] font-bold text-slate-400 font-mono tracking-tighter">ID: {village.id}</span>
                         </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                         <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 text-center">
                            <Users className="w-5 h-5 text-indigo-500 mx-auto mb-2" />
                            <div className="text-xl font-bold text-slate-900 leading-none">{(village.populationTotal || 0).toLocaleString()}</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Total</div>
                         </div>
                         <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 text-center">
                            <User className="w-5 h-5 text-blue-500 mx-auto mb-2" />
                            <div className="text-xl font-bold text-slate-900 leading-none">{(village.populationMale || 0).toLocaleString()}</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Male</div>
                         </div>
                         <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 text-center">
                            <User className="w-5 h-5 text-rose-500 mx-auto mb-2" />
                            <div className="text-xl font-bold text-slate-900 leading-none">{(village.populationFemale || 0).toLocaleString()}</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Female</div>
                         </div>
                         <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 text-center">
                            <Baby className="w-5 h-5 text-amber-500 mx-auto mb-2" />
                            <div className="text-xl font-bold text-slate-900 leading-none">{(village.populationChildren || 0).toLocaleString()}</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Children</div>
                         </div>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-slate-50">
                         <Button 
                           variant="outline" 
                           size="sm" 
                           className="rounded-xl border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-all group/btn"
                           onClick={() => handleAddMember(village.id, 'male')}
                           isLoading={isUpdating === village.id}
                         >
                           <Plus className="w-4 h-4 mr-1 text-slate-400 group-hover/btn:text-blue-500" /> Male
                         </Button>
                         <Button 
                           variant="outline" 
                           size="sm" 
                           className="rounded-xl border-slate-200 hover:border-rose-300 hover:bg-rose-50 transition-all group/btn"
                           onClick={() => handleAddMember(village.id, 'female')}
                           isLoading={isUpdating === village.id}
                         >
                           <Plus className="w-4 h-4 mr-1 text-slate-400 group-hover/btn:text-rose-500" /> Female
                         </Button>
                         <Button 
                           variant="outline" 
                           size="sm" 
                           className="rounded-xl border-slate-200 hover:border-amber-300 hover:bg-amber-50 transition-all group/btn"
                           onClick={() => handleAddMember(village.id, 'child')}
                           isLoading={isUpdating === village.id}
                         >
                           <Plus className="w-4 h-4 mr-1 text-slate-400 group-hover/btn:text-amber-500" /> Child
                         </Button>

                         <div className="ml-auto flex flex-col items-end">
                            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1">Pincode</span>
                            <span className="text-sm font-bold text-slate-600 tracking-widest">{village.pincode}</span>
                         </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-12 pt-8 border-t border-slate-200">
                   <div className="mb-4 flex items-center justify-between">
                     <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                       <Terminal className="w-3 h-3 text-slate-400" /> Raw Response (JSON)
                     </h4>
                     <span className="text-[10px] font-medium text-slate-400 italic">Live payload preview</span>
                   </div>
                   <div className="bg-slate-900 p-6 rounded-3xl shadow-2xl relative group h-[250px] overflow-auto ring-1 ring-white/10">
                      <pre className="text-emerald-400 font-mono text-xs leading-relaxed">
                        {JSON.stringify(results, null, 2)}
                      </pre>
                   </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="no-results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                {!isLoading ? (
                  <>
                    <div className="bg-amber-50 p-4 rounded-full text-amber-500 mb-4">
                      <AlertCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-slate-900 font-bold text-lg mb-1">No Villages Found</h3>
                    <p className="text-slate-500 text-sm max-w-xs">We couldn't find any matches for "{searchQuery}". Try a broader term like "Andhra" or a valid pincode.</p>
                  </>
                ) : (
                  <div className="flex flex-col items-center">
                    <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
                    <p className="text-slate-500 text-sm font-medium">Searching our village registry...</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-white flex items-center gap-4 group cursor-pointer hover:border-indigo-100 transition-all">
          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
            <Globe className="w-6 h-6 text-slate-400 group-hover:text-indigo-600 transition-colors" />
          </div>
          <div className="text-left">
            <h5 className="font-bold text-slate-900 text-sm">Read API Guidelines</h5>
            <p className="text-xs text-slate-500 mt-0.5">Learn about rate limits and usage quotas.</p>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 ml-auto" />
        </Card>

        <Card className="p-6 bg-white flex items-center gap-4 group cursor-pointer hover:border-emerald-100 transition-all">
          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-emerald-50 transition-colors">
            <Terminal className="w-6 h-6 text-slate-400 group-hover:text-emerald-600 transition-colors" />
          </div>
          <div className="text-left">
            <h5 className="font-bold text-slate-900 text-sm">Download SDKs</h5>
            <p className="text-xs text-slate-500 mt-0.5">Official libraries for Python, Node, and Go.</p>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 ml-auto" />
        </Card>
      </div>
    </div>
  );
}
