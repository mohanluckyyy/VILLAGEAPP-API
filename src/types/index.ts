export type UserRole = 'admin' | 'client_approved' | 'client_pending';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  businessName?: string;
  createdAt: any;
  updatedAt: any;
}

export interface ApiKey {
  id: string;
  userId: string;
  key: string;
  label: string;
  status: 'active' | 'revoked';
  createdAt: any;
}

export interface Village {
  id: string;
  name: string;
  district: string;
  state: string;
  pincode: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface UsageMetric {
  date: string;
  calls: number;
}
