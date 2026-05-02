import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Eye, EyeOff, Lock, Mail, MapPin } from 'lucide-react';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { seedDatabase } from '../services/seedService';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { toast } from 'sonner';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success('Successfully logged in');
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      if (error.code === 'auth/operation-not-allowed') {
        toast.error('Email/Password provider is not enabled in Firebase Console. Please use Google Login or enable it.');
      } else {
        toast.error(error.message || 'Failed to login. Please check your credentials.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Ensure profile exists
      const docRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(docRef);
      
      if (!docSnap.exists()) {
        const path = `users/${user.uid}`;
        try {
          await setDoc(docRef, {
            email: user.email,
            displayName: user.displayName,
            businessName: 'Google User',
            role: 'client_approved',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (fsError) {
          handleFirestoreError(fsError, OperationType.WRITE, path);
        }
      }

      toast.success('Successfully logged in with Google');
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || 'Failed to login with Google.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const setCredentials = (e: string, p: string) => {
    setEmail(e);
    setPassword(p);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Pane - Form */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24 bg-white">
        <div className="mx-auto w-full max-w-sm lg:max-w-md">
          <Link to="/" className="flex items-center gap-2 mb-8 group">
            <div className="indigo-gradient p-1.5 rounded-lg shadow-md shadow-indigo-100">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight uppercase text-xs gradient-text">Village API</span>
          </Link>
          
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Welcome back</h2>
            <p className="mt-2 text-sm text-slate-600">
              Don't have an account?{' '}
              <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-500">
                Register for an API key
              </Link>
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              label="Business Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
              required
            />
            
            <div className="space-y-1">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                leftIcon={<Lock className="w-4 h-4 text-slate-400" />}
                rightIcon={
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-slate-400 hover:text-slate-600">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
                required
              />
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center">
                  <input type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded" />
                  <label className="ml-2 block text-xs text-slate-500 font-medium italic">Remember me</label>
                </div>
                <Link to="/forgot-password" title="Navigate to password reset page" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">
                  Forgot password?
                </Link>
              </div>
            </div>

            <Button type="submit" className="w-full py-6 text-base indigo-gradient shadow-lg shadow-indigo-100" isLoading={isLoading}>
              Sign In
            </Button>
          </form>

          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-4 text-slate-500 font-bold tracking-widest">Or continue with</span>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={handleGoogleLogin}
              disabled={isGoogleLoading}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
            >
              {isGoogleLoading ? (
                <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
              ) : (
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
              )}
              Google SSO
            </button>
          </div>

          {/* Test Credentials Helper */}
          <div className="mt-12 p-6 bg-slate-50 border border-slate-100 rounded-[2rem] shadow-sm">
            <div className="flex justify-between items-center mb-5">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Sandbox Access</h4>
              <button 
                onClick={async () => {
                  const res = await seedDatabase();
                  toast.info(res.join('\n'));
                }}
                className="text-[10px] font-bold text-indigo-600 hover:underline tracking-tight"
              >
                Reset Database
              </button>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Admin Access', email: 'admin@villageapi.com', pass: 'Admin@123', color: 'indigo' },
                { label: 'Merchant (Approved)', email: 'client@demo.com', pass: 'Client@123', color: 'emerald' },
                { label: 'Logistics (Pending)', email: 'pending@demo.com', pass: 'Client@123', color: 'amber' },
              ].map((cred) => (
                <button
                  key={cred.label}
                  onClick={() => setCredentials(cred.email, cred.pass)}
                  className="w-full flex items-center justify-between p-3.5 bg-white border border-slate-200 rounded-2xl hover:border-indigo-300 hover:bg-slate-50 transition-all group shadow-sm active:scale-[0.98]"
                >
                  <div className="text-left">
                    <p className="text-[11px] font-bold text-slate-700 leading-tight">{cred.label}</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">{cred.email}</p>
                  </div>
                  <div className="text-[9px] font-bold bg-slate-50 px-3 py-1 rounded-full text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all uppercase tracking-wider">
                    Auto-Fill
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Pane - Visuals */}
      <div className="hidden lg:block relative flex-1 bg-slate-900 border-l border-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/60 to-purple-900/60" />
        <div className="absolute inset-0 flex items-center justify-center p-20">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="bg-white/5 border border-white/10 p-10 max-w-lg rounded-3xl backdrop-blur-xl shadow-2xl"
            >
              <h3 className="text-3xl font-bold text-white mb-6 leading-tight tracking-tight">
                Empowering the next billion users in rural India.
              </h3>
              <p className="text-slate-300 mb-8 leading-relaxed">
                Connect your business to every pin code, every district, and every village. 
                The definitive B2B address resolution layer.
              </p>
              <div className="flex gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="Avatar" />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">
                    +2.4k
                  </div>
                </div>
                <div className="text-sm text-slate-400 self-center">
                  <span className="text-white font-bold">2,400+</span> enterprises registered
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
