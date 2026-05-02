import { motion } from 'motion/react';
import { ArrowRight, Database, Globe, Lock, MapPin, Zap, CheckCircle2, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';

const features = [
  {
    title: 'Village-Level Precision',
    description: 'Access data for over 600,000 villages across every Indian state and district.',
    icon: MapPin,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
  },
  {
    title: 'Blazing Fast Geocoding',
    description: 'Convert addresses to coordinates in milliseconds with our optimized search engine.',
    icon: Zap,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
  },
  {
    title: 'Scale Ready',
    description: 'Built for enterprise volumes. High availability and consistent response times.',
    icon: Database,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
  {
    title: 'Secure API Access',
    description: 'Granular API keys, secret rotations, and detailed usage logging out of the box.',
    icon: Lock,
    color: 'text-slate-600',
    bg: 'bg-slate-100',
  },
];

const pricingPlans = [
  {
    name: 'Free',
    price: '₹0',
    description: 'Perfect for local testing and single villages.',
    features: ['100 API calls/month', 'Basic support', 'Rate limited', 'Public data only'],
    cta: 'Start Free',
    highlight: false,
  },
  {
    name: 'Premium',
    price: '₹4,999',
    description: 'Ideal for small businesses and logistics startups.',
    features: ['10,000 API calls/month', '99.9% Uptime SLA', 'Batch geocoding', 'Priority email support'],
    cta: 'Get Started',
    highlight: true,
  },
  {
    name: 'Pro',
    price: '₹14,999',
    description: 'For growing companies with high volume needs.',
    features: ['100,000 API calls/month', 'Dedicated account manager', 'Custom data fields', 'Phone support'],
    cta: 'Upgrade to Pro',
    highlight: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-3xl opacity-60 animate-pulse" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-purple-100/50 rounded-full blur-3xl opacity-60" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-bold bg-white text-indigo-600 border border-slate-200 mb-8 uppercase tracking-widest shadow-sm">
              <Globe className="w-3 h-3 mr-2" /> Global Ready. India First.
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-8 tracking-tight leading-[1.05]">
              The Definitive <br />
              <span className="gradient-text tracking-tighter italic mr-2">Village-Level</span> Address API
            </h1>
            <p className="max-w-2xl mx-auto text-lg lg:text-xl text-slate-500 mb-12 leading-relaxed font-medium">
              Power your logistics, fintech, and rural development apps with the most accurate 
              village database in India. Enterprise-grade infrastructure for the next billion.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="w-full sm:w-auto indigo-gradient text-white px-10 py-4 rounded-2xl font-bold text-lg hover:opacity-90 transition-all shadow-2xl shadow-indigo-200 flex items-center justify-center gap-2 border-none"
              >
                Get API Key <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#demo"
                className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all shadow-sm"
              >
                Explore Demo
              </a>
            </div>
          </motion.div>

          {/* Interactive Live Demo */}
          <section id="demo" className="mt-24 pt-12 pb-24 scroll-mt-20">
             <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                   <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Try the Live API</h2>
                   <p className="text-slate-500 font-medium">Experience the resolution speed of our village-level geocoding.</p>
                </div>
                
                <div className="bg-slate-900 rounded-3xl p-1 shadow-2xl overflow-hidden shadow-indigo-200/40 border border-white/5">
                   {/* Interactive Terminal */}
                   <div className="bg-slate-800/40 p-4 border-b border-slate-700/50 flex items-center justify-between">
                     <div className="flex gap-2">
                       <div className="w-3 h-3 rounded-full bg-slate-700" />
                       <div className="w-3 h-3 rounded-full bg-slate-700" />
                       <div className="w-3 h-3 rounded-full bg-slate-700" />
                     </div>
                     <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Village API Sandbox</div>
                   </div>
                   
                   <div className="p-8">
                      <div className="flex flex-col sm:flex-row gap-4 mb-8">
                         <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input 
                              type="text" 
                              defaultValue="Koduru, Andhra Pradesh"
                              placeholder="Enter village name..."
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                            />
                         </div>
                         <button className="indigo-gradient text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-indigo-900/50 hover:scale-105 active:scale-95 transition-all">
                            Resolve Address
                         </button>
                      </div>

                      <div className="p-6 bg-black/50 rounded-2xl border border-white/5 font-mono text-xs overflow-x-auto text-slate-400 leading-relaxed max-sm:px-4">
                        <span className="text-indigo-400">GET</span> <span className="text-emerald-400">/v1/search?q=Koduru</span><br />
                        <span className="text-slate-500 font-bold mb-2 block">// Response: 200 OK</span>
                        <span className="text-indigo-300">{`{`}</span><br />
                        &nbsp;&nbsp;<span className="text-purple-400">"status"</span>: <span className="text-emerald-400">"success"</span>,<br />
                        &nbsp;&nbsp;<span className="text-purple-400">"data"</span>: <span className="text-indigo-300">[</span><br />
                        &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-indigo-300">{`{`}</span><br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">"id"</span>: <span className="text-emerald-400">"vl_448291"</span>,<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">"name"</span>: <span className="text-emerald-400">"Koduru"</span>,<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">"dist"</span>: <span className="text-emerald-400">"Krishna"</span>,<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">"state"</span>: <span className="text-emerald-400">"Andhra Pradesh"</span>,<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">"pin"</span>: <span className="text-emerald-400">"521328"</span>,<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">"loc"</span>: <span className="text-indigo-300">{`{`}</span> <span className="text-purple-400">"lat"</span>: <span className="text-amber-400">16.12</span>, <span className="text-purple-400">"lng"</span>: <span className="text-amber-400">81.02</span> <span className="text-indigo-300">{`}`}</span><br />
                        &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-indigo-300">{`}`}</span><br />
                        &nbsp;&nbsp;<span className="text-indigo-300">]</span><br />
                        <span className="text-indigo-300">{`}`}</span>
                      </div>
                   </div>
                </div>
             </div>
          </section>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 text-nowrap">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Engineered for Bharat</h2>
            <p className="text-slate-500 max-w-2xl mx-auto font-medium">
              Distributed infrastructure across Mumbai and Singapore ensuring <br className="hidden sm:block" />
              average latency under 42ms for all Indian regions.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:border-indigo-200 hover:bg-white hover:shadow-2xl hover:shadow-indigo-100 transition-all group"
              >
                <div className={`${feature.bg} ${feature.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-5 h-5 transition-transform group-hover:rotate-6" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-900 tracking-tight">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm font-medium">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Transparent Scaling</h2>
            <p className="text-slate-500 font-medium font-display">Grow your rural impact without hidden infrastructure costs.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => (
              <div 
                key={plan.name}
                className={`relative bg-white p-10 rounded-[2.5rem] border-2 transition-all hover:translate-y-[-8px] ${
                  plan.highlight ? 'border-indigo-600 shadow-2xl shadow-indigo-100' : 'border-slate-100 shadow-sm hover:border-slate-200'
                }`}
              >
                {plan.highlight && (
                  <span className="absolute top-0 right-10 -translate-y-1/2 bg-indigo-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-indigo-200">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-5xl font-bold text-slate-900 tracking-tighter">{plan.price}</span>
                  <span className="text-slate-400 font-bold font-display">/mo</span>
                </div>
                <p className="text-slate-500 text-sm mb-10 font-medium leading-relaxed">{plan.description}</p>
                
                <ul className="space-y-5 mb-10">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-slate-600 text-sm font-medium">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/register"
                  className={`block w-full text-center py-4 rounded-2xl font-bold transition-all shadow-xl ${
                    plan.highlight 
                      ? 'indigo-gradient text-white hover:opacity-90 shadow-indigo-100 border-none' 
                      : 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-100'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Stats */}
      <section className="py-20 border-t border-slate-200">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
               {[
                 { label: 'Villages Covered', value: '600k+' },
                 { label: 'Uptime SLA', value: '99.98%' },
                 { label: 'API Requests/mo', value: '1.2B' },
                 { label: 'Logistics Partners', value: '450+' },
               ].map((stat) => (
                 <div key={stat.label} className="text-center">
                    <p className="text-3xl font-bold text-slate-900 tracking-tighter mb-1">{stat.value}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-8 group">
                <div className="indigo-gradient p-1.5 rounded-lg shadow-lg shadow-indigo-500/20">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <span className="font-display text-2xl font-bold tracking-tight uppercase text-xs gradient-text">
                  Village API
                </span>
              </Link>
              <p className="text-slate-400 max-w-sm mb-10 leading-relaxed font-medium">
                The authoritative address layer for rural India. Built for the infrastructure 
                needs of the next billion users.
              </p>
              <div className="flex gap-4">
                 {[1,2,3].map(i => (
                   <div key={i} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 cursor-pointer transition-colors" />
                 ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-8 text-sm uppercase tracking-widest text-slate-500">Infrastructure</h4>
              <ul className="space-y-4 text-slate-400 font-medium text-sm">
                <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Data Freshness</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing Models</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Global Nodes</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-8 text-sm uppercase tracking-widest text-slate-500">Legal</h4>
              <ul className="space-y-4 text-slate-400 font-medium text-sm">
                <li><a href="#" className="hover:text-white transition-colors">SLA Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Guard</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-8 text-sm uppercase tracking-widest text-slate-500">Digital India</h4>
              <p className="text-xs text-slate-500 italic leading-relaxed">
                Empowering developers with structured data since 2024. Contributing to the vision of a digitally sovereign nation.
              </p>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 text-center text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em]">
            &copy; {new Date().getFullYear()} Village API Technologies Private Limited.
          </div>
        </div>
      </footer>
    </div>
  );
}
