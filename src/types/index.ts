export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'branch_owner' | 'super_admin';
  phone?: string;
  profileImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerProfile extends User {
  role: 'customer';
  qrCode: string;
  pointsBalance: number;
  referralCode: string;
  totalReferrals: number;
  membershipTier: 'bronze' | 'silver' | 'gold' | 'platinum';
}

export interface BranchOwner extends User {
  role: 'branch_owner';
  branchId: string;
  branchName: string;
  branchLocation: {
    latitude: number;
    longitude: number;
    address: string;
  };
  pointsBalance: number;
  totalRedemptions: number;
  totalSales: number;
}

export interface SuperAdmin extends User {
  role: 'super_admin';
  permissions: string[];
  managedBranches: string[];
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'earned' | 'redeemed' | 'transferred';
  points: number;
  description: string;
  timestamp: string;
  branchId?: string;
  referenceId?: string;
}

export interface PointsTransaction extends Transaction {
  amount: number;
  createdAt: string;
  branchName?: string;
}

export interface RedemptionRequest {
  id: string;
  customerId: string;
  branchId: string;
  billAmount: number;
  pointsToRedeem: number;
  redemptionPercentage: number;
  status: 'pending' | 'approved' | 'rejected';
  timestamp: string;
  approvedBy?: string;
}

export interface Branch {
  id: string;
  name: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  ownerId: string;
  pointsBalance: number;
  totalRedemptions: number;
  totalSales: number;
  isActive: boolean;
  createdAt: string;
}

export interface ReportData {
  dailyActiveUsers: number;
  pointsIssued: number;
  pointsRedeemed: number;
  topCustomers: Array<{
    id: string;
    name: string;
    points: number;
    visits: number;
  }>;
  branchPerformance: Array<{
    branchId: string;
    branchName: string;
    sales: number;
    redemptions: number;
    customers: number;
  }>;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

export interface PointsState {
  balance: number;
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
}

export interface BranchState {
  currentBranch: Branch | null;
  branches: Branch[];
  isLoading: boolean;
  error: string | null;
}

// Navigation Types
export type RootStackParamList = {
  Auth: undefined;
  CustomerDashboard: undefined;
  BranchOwnerDashboard: undefined;
  SuperAdminDashboard: undefined;
  Reports: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type CustomerTabParamList = {
  Home: undefined;
  Profile: undefined;
  Wallet: undefined;
  History: undefined;
  Referrals: undefined;
};

export type BranchOwnerTabParamList = {
  Scanner: undefined;
  Redemptions: undefined;
  Wallet: undefined;
  Reports: undefined;
  Insights: undefined;
};

export type SuperAdminTabParamList = {
  Branches: undefined;
  Users: undefined;
  Analytics: undefined;
  Settings: undefined;
  Reports: undefined;
};
