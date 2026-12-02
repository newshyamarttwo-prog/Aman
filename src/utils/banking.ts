export interface Member {
  id: number;
  name: string;
  mobile: string;
  email: string;
  address: string;
  shares: number;
  joiningDate: string;
}

export interface DepositRecord {
  id: string;
  memberId: number;
  memberName: string;
  amount: number;
  depositDate: string;
  nepaliYear: string;
  nepaliMonth: string;
  verified: boolean;
}

export interface InvestmentRecord {
  id: number;
  memberId: number;
  memberName: string;
  principal: number;
  annualInterestRate: number;
  startDate: string;
  daysElapsed: number;
  interestPaid: number;
  principalPaid: number;
  discountPct: number;
}

export interface RegisteredGroup {
  id: string;
  groupName: string;
  contactName: string;
  mobile: string;
  email: string;
  address: string;
  joinDate: string;
  username: string;
  password: string;
}

export interface CooperativeState {
  members: Member[];
  deposits: DepositRecord[];
  investments: InvestmentRecord[];
  withdrawals: number;
  expenses: number;
}

export interface DashboardMetrics {
  netBalance: number;
  totalDeposits: number;
  totalInvestments: number;
  totalWithdrawals: number;
  totalExpenses: number;
  interestGain: number;
  totalAmountRemaining: number;
  amountPerShare: number;
  activeMembers: number;
  totalShares: number;
}

export interface ContactInput {
  name: string;
  email: string;
  mobile: string;
  address: string;
  message: string;
}

export interface RegistrationInput {
  groupName: string;
  contactName: string;
  mobile: string;
  email: string;
  address: string;
  joinDate: string;
  username: string;
  password: string;
}

export function formatNpr(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safe);
}

export function calculateAccruedInterest(
  principal: number,
  annualRatePct: number,
  daysElapsed: number
): number {
  if (principal <= 0 || annualRatePct <= 0 || daysElapsed <= 0) {
    return 0;
  }
  const accrued = (principal * (annualRatePct / 100) * daysElapsed) / 365;
  return Math.round(accrued * 100) / 100;
}

export function calculateNetInterestDue(
  accruedTotal: number,
  paidTotal: number,
  discountPct = 0
): number {
  const safeDiscount = Math.min(Math.max(discountPct, 0), 100);
  const discountedAccrued = accruedTotal * (1 - safeDiscount / 100);
  const due = Math.max(0, discountedAccrued - paidTotal);
  return Math.round(due * 100) / 100;
}

export function calculateDashboardMetrics(state: CooperativeState): DashboardMetrics {
  const totalDeposits = state.deposits.reduce((sum, d) => sum + d.amount, 0);
  const activePrincipalOut = state.investments.reduce(
    (sum, inv) => sum + Math.max(0, inv.principal - inv.principalPaid),
    0
  );
  const totalInvestments = state.investments.reduce((sum, inv) => sum + inv.principal, 0);
  const interestGain = state.investments.reduce((sum, inv) => sum + inv.interestPaid, 0);
  const netBalance = totalDeposits + interestGain - state.withdrawals - state.expenses;
  const totalAmountRemaining = Math.max(0, netBalance - activePrincipalOut);
  const activeMembers = state.members.length;
  const totalShares = state.members.reduce((sum, m) => sum + m.shares, 0);
  const amountPerShare = totalShares > 0 ? Math.round((netBalance / totalShares) * 100) / 100 : 0;

  return {
    netBalance: Math.round(netBalance * 100) / 100,
    totalDeposits: Math.round(totalDeposits * 100) / 100,
    totalInvestments: Math.round(totalInvestments * 100) / 100,
    totalWithdrawals: Math.round(state.withdrawals * 100) / 100,
    totalExpenses: Math.round(state.expenses * 100) / 100,
    interestGain: Math.round(interestGain * 100) / 100,
    totalAmountRemaining: Math.round(totalAmountRemaining * 100) / 100,
    amountPerShare,
    activeMembers,
    totalShares,
  };
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateMobile(mobile: string): boolean {
  const digits = mobile.replace(/[^0-9]/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function validateContactForm(input: ContactInput): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};
  if (!input.name.trim()) errors.name = 'Name is required.';
  if (!input.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!validateEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.mobile.trim()) {
    errors.mobile = 'Mobile number is required.';
  } else if (!validateMobile(input.mobile)) {
    errors.mobile = 'Please enter a valid mobile number (7–15 digits).';
  }
  if (!input.address.trim()) errors.address = 'Address is required.';
  if (!input.message.trim() || input.message.trim().length < 5) {
    errors.message = 'Please enter a message (at least 5 characters).';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateRegistrationForm(input: RegistrationInput): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};
  if (!input.groupName.trim()) errors.groupName = 'Group / Community Name is required.';
  if (!input.contactName.trim()) errors.contactName = 'Contact Person is required.';
  if (!input.mobile.trim()) {
    errors.mobile = 'Mobile number is required.';
  } else if (!validateMobile(input.mobile)) {
    errors.mobile = 'Enter a valid mobile number.';
  }
  if (!input.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!validateEmail(input.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!input.address.trim()) errors.address = 'Address is required.';
  if (!input.joinDate.trim()) errors.joinDate = 'Join date is required.';
  if (!input.username.trim() || input.username.trim().length < 3) {
    errors.username = 'Username must be at least 3 characters.';
  }
  if (!input.password || input.password.length < 4) {
    errors.password = 'Password must be at least 4 characters.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export const SEED_GROUP: RegisteredGroup = {
  id: 'grp-aman-1',
  groupName: 'Aman AI Cooperative Group',
  contactName: 'Aman',
  mobile: '+977-9801065996',
  email: 'ay9701066@gmail.com',
  address: 'Kalaiya, Bara',
  joinDate: '2026-01-15',
  username: 'aman',
  password: 'aman123',
};

export const SEED_COOPERATIVE_STATE: CooperativeState = {
  members: [
    {
      id: 136,
      name: 'Aman',
      mobile: '9801065996',
      email: 'ay9701066@gmail.com',
      address: 'Kalaiya, Bara',
      shares: 3,
      joiningDate: '2026-01-15',
    },
    {
      id: 137,
      name: 'Member Two',
      mobile: '',
      email: '',
      address: 'Kalaiya, Bara',
      shares: 2,
      joiningDate: '2026-02-01',
    },
  ],
  deposits: [
    {
      id: 'dep-1',
      memberId: 136,
      memberName: 'Aman',
      amount: 3000,
      depositDate: '2026-08-01',
      nepaliYear: '2083',
      nepaliMonth: 'Shrawan',
      verified: true,
    },
    {
      id: 'dep-2',
      memberId: 137,
      memberName: 'Member Two',
      amount: 2000,
      depositDate: '2026-08-05',
      nepaliYear: '2083',
      nepaliMonth: 'Shrawan',
      verified: true,
    },
  ],
  investments: [
    {
      id: 4,
      memberId: 136,
      memberName: 'Aman',
      principal: 500,
      annualInterestRate: 12.0,
      startDate: '2026-08-07',
      daysElapsed: 1,
      interestPaid: 0,
      principalPaid: 0,
      discountPct: 0,
    },
  ],
  withdrawals: 0,
  expenses: 0,
};
