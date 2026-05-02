import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { 
  Code2, 
  Terminal, 
  Copy, 
  Book, 
  ChevronRight,
  Globe,
  Lock,
  Cpu
} from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';
import { cn } from '../../lib/utils';

const endpoints = [
  {
    method: 'GET',
    path: '/v1/search',
    description: 'Search for villages by name, district, or pincode.',
    params: [
      { name: 'q', type: 'string', description: 'Search query (min 3 chars)' },
      { name: 'limit', type: 'number', description: 'Max results (default 10)' },
    ]
  },
  {
    method: 'GET',
    path: '/v1/village/{id}',
    description: 'Get detailed information for a specific village ID.',
    params: [
      { name: 'id', type: 'string', description: 'The unique village identifier' },
    ]
  },
  {
    method: 'GET',
    path: '/v1/districts',
    description: 'List all districts in a given state.',
    params: [
      { name: 'state', type: 'string', description: 'State name (case sensitive)' },
    ]
  }
];

export default function Docs() {
  const [activeTab, setActiveTab] = useState<'curl' | 'node'>('curl');

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success('Code snippet copied');
  };

  const curlCode = `curl -X GET "https://api.villageapi.in/v1/search?q=Koduru" \\
  -H "X-API-Key: YOUR_API_KEY"`;

  const nodeCode = `const axios = require('axios');

const config = {
  method: 'get',
  url: 'https://api.villageapi.in/v1/search?q=Koduru',
  headers: { 
    'X-API-Key': 'YOUR_API_KEY'
  }
};

axios(config)
  .then(response => console.log(response.data))
  .catch(error => console.log(error));`;

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">API Documentation</h1>
          <p className="text-slate-500 text-sm mt-1">Everything you need to integrate Village API into your infrastructure.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <div className="hidden lg:block space-y-2">
           <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-3 mb-4">Quick Links</h4>
           {['Authentication', 'Endpoints', 'Rate Limits', 'Errors', 'SDKs'].map(item => (
             <button key={item} className="flex items-center justify-between w-full px-3 py-2 text-sm font-medium text-slate-500 hover:bg-white hover:text-indigo-600 hover:shadow-sm rounded-lg transition-all text-left group">
               {item} <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-400 transition-colors" />
             </button>
           ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-10">
          {/* Auth Section */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
               <div className="p-2 bg-emerald-50 rounded-lg">
                  <Lock className="w-5 h-5 text-emerald-600" />
               </div>
               <h2 className="text-xl font-bold text-slate-900 tracking-tight">Authentication</h2>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm">
              All API requests must be authenticated using the <code className="bg-slate-100 px-1.5 py-0.5 rounded text-indigo-600 font-bold uppercase text-[10px] tracking-wider">X-API-Key</code> header. 
              You can generate, revoke, and manage your keys in the <a href="/dashboard/keys" className="text-indigo-600 font-bold hover:underline transition-all">API Keys</a> dashboard.
            </p>
            <Card className="bg-slate-900 border-none p-0 overflow-hidden shadow-2xl">
               <div className="flex bg-slate-800/50 p-1.5 gap-1">
                  <button 
                    onClick={() => setActiveTab('curl')}
                    className={cn("px-4 py-1.5 text-[10px] font-bold rounded-md transition-all uppercase tracking-widest", activeTab === 'curl' ? "bg-slate-700 text-white shadow-sm" : "text-slate-400 hover:text-slate-300")}
                  >
                    cURL
                  </button>
                  <button 
                    onClick={() => setActiveTab('node')}
                    className={cn("px-4 py-1.5 text-[10px] font-bold rounded-md transition-all uppercase tracking-widest", activeTab === 'node' ? "bg-slate-700 text-white shadow-sm" : "text-slate-400 hover:text-slate-300")}
                  >
                    Node.js
                  </button>
               </div>
               <div className="p-6 relative group">
                  <pre className="text-slate-300 font-mono text-sm overflow-x-auto leading-relaxed">
                    {activeTab === 'curl' ? curlCode : nodeCode}
                  </pre>
                  <button 
                    onClick={() => copyCode(activeTab === 'curl' ? curlCode : nodeCode)}
                    className="absolute top-4 right-4 p-2 bg-white/10 text-slate-400 hover:text-white hover:bg-white/20 rounded-lg opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
               </div>
            </Card>
          </section>

          {/* Endpoints Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
               <div className="p-2 bg-indigo-50 rounded-lg">
                  <Globe className="w-5 h-5 text-indigo-600" />
               </div>
               <h2 className="text-xl font-bold text-slate-900 tracking-tight">Endpoints</h2>
            </div>
            
            <div className="grid gap-6">
               {endpoints.map((ep) => (
                 <Card key={ep.path} className="p-6 hover:border-indigo-200 transition-all group">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                       <div className="flex items-center gap-3">
                          <span className="px-2 py-0.5 bg-indigo-600 text-white text-[10px] font-bold rounded-md uppercase tracking-widest">{ep.method}</span>
                          <code className="text-sm font-bold text-slate-800 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">{ep.path}</code>
                       </div>
                    </div>
                    <p className="text-sm text-slate-500 mb-6 font-medium leading-relaxed">{ep.description}</p>
                    
                    <div className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100">
                       <div className="px-4 py-2 bg-slate-100/50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          Query Parameters
                       </div>
                       <div className="p-4 space-y-4">
                          {ep.params.map(param => (
                            <div key={param.name} className="flex items-start gap-4">
                               <div className="w-24 shrink-0">
                                  <code className="text-[11px] font-bold text-indigo-600 font-mono tracking-tight">{param.name}</code>
                                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{param.type}</p>
                               </div>
                               <p className="text-xs text-slate-500 font-medium leading-normal">{param.description}</p>
                            </div>
                          ))}
                       </div>
                    </div>
                 </Card>
               ))}
            </div>
          </section>

          {/* Infrastructure Section */}
          <section className="py-12 border-t border-slate-200">
             <div className="grid sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                   <div className="bg-slate-100 w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                      <Cpu className="w-5 h-5 text-slate-600" />
                   </div>
                   <div>
                      <h4 className="font-bold text-slate-800 text-sm mb-1 tracking-tight">Ultra-Low Latency</h4>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">Infrastructure optimized for the Indian subcontinent with average response times under 42ms for tier-1 cities.</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="bg-slate-100 w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                      <Book className="w-5 h-5 text-slate-600" />
                   </div>
                   <div>
                      <h4 className="font-bold text-slate-800 text-sm mb-1 tracking-tight">Enterprise JSON Specs</h4>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">Our standardized JSON responses ensure seamless integration with any modern backend architecture or message queue.</p>
                   </div>
                </div>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}
