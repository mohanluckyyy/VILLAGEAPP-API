import React from 'react';
import { useState, useEffect } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { 
  Key, 
  Plus, 
  Copy, 
  MoreVertical, 
  Trash2, 
  ShieldCheck, 
  AlertCircle,
  Eye,
  EyeOff
} from 'lucide-react';
import { toast } from 'sonner';
import { collection, query, where, getDocs, addDoc, serverTimestamp, updateDoc, doc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { ApiKey } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

export default function ApiKeys() {
  const { user } = useAuth();
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [newKeyLabel, setNewKeyLabel] = useState('');
  const [visibleKeys, setVisibleKeys] = useState<Record<string, boolean>>({});

  const fetchKeys = async () => {
    if (!user) return;
    const path = 'apiKeys';
    try {
      const q = query(collection(db, 'apiKeys'), where('userId', '==', user.uid));
      const querySnapshot = await getDocs(q);
      const fetchedKeys = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ApiKey[];
      setKeys(fetchedKeys);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchKeys();
  }, [user]);

  const generateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyLabel.trim() || !user) return;
    
    setIsCreating(true);
    const path = 'apiKeys';
    try {
      const randomKey = 'ak_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      
      await addDoc(collection(db, 'apiKeys'), {
        userId: user.uid,
        label: newKeyLabel,
        key: randomKey,
        status: 'active',
        createdAt: serverTimestamp(),
      });

      toast.success('API key generated successfully');
      setNewKeyLabel('');
      fetchKeys();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setIsCreating(false);
    }
  };

  const toggleStatus = async (keyId: string, currentStatus: string) => {
     const path = `apiKeys/${keyId}`;
     try {
       const newStatus = currentStatus === 'active' ? 'revoked' : 'active';
       await updateDoc(doc(db, 'apiKeys', keyId), {
         status: newStatus
       });
       toast.success(`Key ${newStatus === 'active' ? 'activated' : 'revoked'}`);
       fetchKeys();
     } catch (error) {
       handleFirestoreError(error, OperationType.UPDATE, path);
     }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('API Key copied to clipboard');
  };

  const toggleVisibility = (id: string) => {
    setVisibleKeys(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">API Credentials</h1>
          <p className="text-slate-500 text-sm mt-1">Manage your secret keys to access the Village API</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Key List */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence mode="popLayout">
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2].map(i => <div key={i} className="h-32 w-full bg-slate-100 animate-pulse rounded-2xl" />)}
              </div>
            ) : keys.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
                 <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Key className="w-8 h-8 text-slate-300" />
                 </div>
                 <h3 className="font-bold text-slate-900 mb-1">No API keys yet</h3>
                 <p className="text-sm text-slate-500 mb-6">Create your first key to start making requests.</p>
                 <Button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="indigo-gradient">
                   Create New Key
                 </Button>
              </div>
            ) : (
              keys.map((apiKey) => (
                <motion.div
                  key={apiKey.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                >
                  <Card className={cn("p-5", apiKey.status === 'revoked' && 'opacity-60 overflow-hidden')}>
                    {apiKey.status === 'revoked' && (
                       <div className="bg-red-50 -mx-5 -mt-5 mb-5 px-4 py-1.5 flex items-center gap-2 border-b border-red-100">
                         <AlertCircle className="w-3 h-3 text-red-500" />
                         <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest">Revoked</span>
                       </div>
                    )}
                    <div className="flex flex-col gap-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-slate-900">{apiKey.label}</h4>
                          <p className="text-[10px] text-slate-400 font-mono tracking-wider">ID: {apiKey.id}</p>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => toggleStatus(apiKey.id, apiKey.status)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <div className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 font-mono text-sm flex items-center justify-between">
                          <span className="truncate mr-4 text-slate-600">
                            {visibleKeys[apiKey.id] ? apiKey.key : '••••••••••••••••••••••••••••••'}
                          </span>
                          <div className="flex gap-2 shrink-0">
                            <button onClick={() => toggleVisibility(apiKey.id)} className="text-slate-400 hover:text-indigo-600 transition-colors">
                              {visibleKeys[apiKey.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                            <button onClick={() => copyToClipboard(apiKey.key)} className="text-slate-400 hover:text-indigo-600 transition-colors">
                              <Copy className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-3 bg-emerald-50 text-emerald-600 rounded-xl font-bold text-[10px] tracking-widest uppercase">
                          <ShieldCheck className="w-4 h-4" />
                          RESTRICTED
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Generate Key Card */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-bold text-slate-800 mb-1">Generate New Key</h3>
            <p className="text-xs text-slate-500 mb-6 font-medium leading-relaxed">Keys are unique and must remain secret.</p>
            <form onSubmit={generateKey} className="space-y-4">
              <Input
                label="Key Label"
                placeholder="e.g. Production_Mobile_App"
                value={newKeyLabel}
                onChange={(e) => setNewKeyLabel(e.target.value)}
                required
              />
              <p className="text-[10px] text-slate-400 italic">
                Give your key a descriptive name to track usage effectively.
              </p>
              <Button type="submit" className="w-full indigo-gradient shadow-lg shadow-indigo-100" isLoading={isCreating}>
                <Plus className="w-4 h-4 mr-2" /> Generate Key
              </Button>
            </form>
          </Card>

          <Card className="bg-slate-900 border-none p-6 shadow-xl">
             <div className="flex items-center gap-3 mb-5">
                <div className="p-2 bg-white/10 rounded-lg">
                   <ShieldCheck className="w-5 h-5 text-indigo-400" />
                </div>
                <h4 className="font-bold text-white text-sm uppercase tracking-wider">Best Practices</h4>
             </div>
             <ul className="space-y-4 text-[11px] text-slate-300 font-medium">
                <li className="flex gap-3 leading-relaxed">
                   <span className="text-indigo-400 font-bold">01.</span>
                   Never share your API keys in public repositories or client-side code.
                </li>
                <li className="flex gap-3 leading-relaxed">
                   <span className="text-indigo-400 font-bold">02.</span>
                   Use different keys for development and production environments.
                </li>
                <li className="flex gap-3 leading-relaxed">
                   <span className="text-indigo-400 font-bold">03.</span>
                   Rotate your keys regularly to minimize impact of potential leaks.
                </li>
             </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
