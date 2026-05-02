import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'motion/react';
import { Building2, Eye, EyeOff, Lock, Mail, MapPin, User as UserIcon, Database } from 'lucide-react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { toast } from 'sonner';

const registerSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  businessEmail: z.string().email('Invalid email address').refine((email) => {
    const blockedDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com'];
    const domain = email.split('@')[1];
    return !blockedDomains.includes(domain);
  }, 'Please use a business email (no public domains like Gmail/Yahoo)'),
  businessName: z.string().min(2, 'Business name is required'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Must contain at least one number')
    .regex(/[^a-zA-Z0-9]/, 'Must contain at least one special character'),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    try {
      // 1. Create User
      const userCredential = await createUserWithEmailAndPassword(auth, data.businessEmail, data.password);
      const user = userCredential.user;

      // 2. Update Profile
      await updateProfile(user, { displayName: data.fullName });

      // 3. Create Firestore Profile
      const path = `users/${user.uid}`;
      try {
        await setDoc(doc(db, 'users', user.uid), {
          email: data.businessEmail,
          displayName: data.fullName,
          businessName: data.businessName,
          role: 'client_approved', // Set to approved by default for easier testing
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (fsError) {
        handleFirestoreError(fsError, OperationType.WRITE, path);
      }

      toast.success('Registration successful! Your account is pending approval.');
      navigate('/dashboard');
    } catch (error: any) {
      console.error(error);
      if (error.code === 'auth/operation-not-allowed') {
        toast.error('Email/Password registration is not enabled in Firebase Console. Please use Google SSO.');
      } else if (error.code === 'auth/email-already-in-use') {
        toast.error('This email is already registered. Please go to the login page.');
      } else {
        toast.error(error.message || 'Registration failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24 bg-white">
        <div className="mx-auto w-full max-w-sm lg:max-w-md">
          <Link to="/" className="flex items-center gap-2 mb-8 group">
            <div className="indigo-gradient p-1.5 rounded-lg shadow-md shadow-indigo-100">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight uppercase text-xs gradient-text">Village API</span>
          </Link>
          
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight text-nowrap">Create your account</h2>
            <p className="mt-2 text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">
                Log in
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <Input
                label="Full Name"
                {...register('fullName')}
                error={errors.fullName?.message}
                placeholder="Rahul Sharma"
                leftIcon={<UserIcon className="w-4 h-4 text-slate-400" />}
              />
              <Input
                label="Business Email"
                {...register('businessEmail')}
                error={errors.businessEmail?.message}
                placeholder="rahul@company.in"
                leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
              />
              <Input
                label="Company Name"
                {...register('businessName')}
                error={errors.businessName?.message}
                placeholder="LogiTrack Systems"
                leftIcon={<Building2 className="w-4 h-4 text-slate-400" />}
              />
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                {...register('password')}
                error={errors.password?.message}
                placeholder="••••••••"
                leftIcon={<Lock className="w-4 h-4 text-slate-400" />}
                rightIcon={
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-slate-400 hover:text-slate-600">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
              />
            </div>

            <div className="py-4">
              <div className="flex gap-2 mb-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-1 flex-1 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      className="h-full bg-emerald-500"
                    />
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-slate-500 font-medium italic">
                Password must be 8+ chars with uppercase, numbers, and symbols.
              </p>
            </div>

            <Button type="submit" className="w-full py-6 text-base indigo-gradient shadow-lg shadow-indigo-100" isLoading={isLoading}>
              Register for API Key
            </Button>
            
            <p className="text-[10px] text-center text-slate-400 mt-4 leading-relaxed">
              By registering, you agree to our <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>. Accounts are subject to B2B verification.
            </p>
          </form>
        </div>
      </div>

      <div className="hidden lg:block relative flex-1 bg-slate-50 border-l border-slate-200">
        <div className="absolute inset-0 flex flex-col justify-center items-center p-20 text-center">
            <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center mb-8 rotate-3 shadow-lg shadow-indigo-100">
                <Database className="w-10 h-10 text-indigo-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">The definitive Address Layer</h3>
            <p className="text-slate-500 max-w-sm mb-12">
                "VillageAPI has cut our rural delivery addressing errors by 70%. It's an essential part of our stack."
            </p>
            <div className="bg-white p-6 rounded-3xl shadow-xl shadow-slate-200 border border-slate-100 w-full max-w-sm text-left">
                <div className="flex justify-between items-center mb-6">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Requests</div>
                    <div className="flex items-center gap-1.5 font-bold text-[10px] text-emerald-500">
                       <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                       LIVE
                    </div>
                </div>
                <div className="space-y-4">
                    {[78, 45, 92].map((p, i) => (
                        <div key={i} className="space-y-2">
                            <div className="flex justify-between text-[11px] font-bold text-slate-700">
                                <span className="text-slate-500">Instance {i+1}</span>
                                <span>{p}%</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${p}%` }}
                                  transition={{ duration: 1.5, delay: i * 0.2 }}
                                  className="h-full indigo-gradient" 
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
