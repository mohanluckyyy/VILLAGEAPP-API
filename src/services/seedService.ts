import { createUserWithEmailAndPassword, signOut, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

const SEED_USERS = [
  {
    email: 'admin@villageapi.com',
    password: 'Admin@123',
    displayName: 'System Admin',
    businessName: 'VillageAPI Corp',
    role: 'admin'
  },
  {
    email: 'client@demo.com',
    password: 'Client@123',
    displayName: 'Premium Partner',
    businessName: 'LogiTrack India',
    role: 'client_approved'
  },
  {
    email: 'pending@demo.com',
    password: 'Client@123',
    displayName: 'New Startup',
    businessName: 'RuralReach AI',
    role: 'client_pending'
  }
];

export const seedDatabase = async () => {
    let results = [];
    
    for (const user of SEED_USERS) {
        try {
            let uid = '';
            try {
                const userCredential = await createUserWithEmailAndPassword(auth, user.email, user.password);
                uid = userCredential.user.uid;
                results.push(`${user.email}: Created Auth`);
            } catch (authError: any) {
                if (authError.code === 'auth/email-already-in-use') {
                    // We can't get the UID directly if we don't have the user logged in
                    // But for this demo, we'll try to sign in to get the UID if it exists
                    try {
                        const signInRes = await signInWithEmailAndPassword(auth, user.email, user.password);
                        uid = signInRes.user.uid;
                        results.push(`${user.email}: Linked Auth`);
                    } catch (signInError: any) {
                        results.push(`${user.email}: Authentication required (Login manually)`);
                        continue;
                    }
                } else {
                    throw authError;
                }
            }

            if (uid) {
                await setDoc(doc(db, 'users', uid), {
                    email: user.email,
                    displayName: user.displayName,
                    businessName: user.businessName,
                    role: user.role,
                    createdAt: serverTimestamp(),
                    updatedAt: serverTimestamp(),
                }, { merge: true });
                results.push(`${user.email}: Profile Synced`);
            }
            
            await signOut(auth);
            
        } catch (error: any) {
            results.push(`${user.email}: Error - ${error.message}`);
        }
    }
    
    return results;
};
