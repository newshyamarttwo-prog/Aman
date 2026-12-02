import { FormEvent, useMemo, useState } from 'react';
import { ArrowLeft, LogOut, Plus } from 'lucide-react';
import {
  calculateAccruedInterest,
  calculateDashboardMetrics,
  calculateNetInterestDue,
  CooperativeState,
  formatNpr,
  RegisteredGroup,
} from '../utils/banking';

interface MemberDashboardProps {
  group: RegisteredGroup;
  state: CooperativeState;
  onUpdateState: (next: CooperativeState) => void;
  onBackToLanding: () => void;
  onLogout: () => void;
}

type DashboardTab = 'overview' | 'members' | 'deposits' | 'investments' | 'payments';

const NEPALI_MONTHS = [
  'Baisakh',
  'Jestha',
  'Ashadh',
  'Shrawan',
  'Bhadra',
  'Ashwin',
  'Kartik',
  'Mangsir',
  'Poush',
  'Magh',
  'Falgun',
  'Chaitra',
];

export function MemberDashboard({
  group,
  state,
  onUpdateState,
  onBackToLanding,
  onLogout,
}: MemberDashboardProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const metrics = useMemo(() => calculateDashboardMetrics(state), [state]);

  // Add Member Form State
  const [memberForm, setMemberForm] = useState({
    name: '',
    mobile: '',
    email: '',
    address: '',
    shares: '1',
    joiningDate: new Date().toISOString().slice(0, 10),
  });

  // Add Deposit Form State
  const [depositForm, setDepositForm] = useState({
    memberId: state.members[0]?.id ? String(state.members[0].id) : '',
    amount: '1000',
    depositDate: new Date().toISOString().slice(0, 10),
    nepaliYear: '2083',
    nepaliMonth: 'Shrawan',
  });

  // Add Investment Form State
  const [investForm, setInvestForm] = useState({
    memberId: state.members[0]?.id ? String(state.members[0].id) : '',
    principal: '500',
    annualInterestRate: '12',
    startDate: new Date().toISOString().slice(0, 10),
  });

  // Payment Form State
  const [paymentDiscount, setPaymentDiscount] = useState<Record<number, string>>({});

  const [feedback, setFeedback] = useState('');

  const handleAddMember = (e: FormEvent) => {
    e.preventDefault();
    if (!memberForm.name.trim() || !memberForm.mobile.trim()) return;
    const nextId =
      state.members.length > 0 ? Math.max(...state.members.map((m) => m.id)) + 1 : 138;
    const newMember = {
      id: nextId,
      name: memberForm.name.trim(),
      mobile: memberForm.mobile.trim(),
      email: memberForm.email.trim() || 'member@amanai.org',
      address: memberForm.address.trim() || group.address,
      shares: Math.max(1, Number(memberForm.shares) || 1),
      joiningDate: memberForm.joiningDate,
    };
    onUpdateState({
      ...state,
      members: [...state.members, newMember],
    });
    setMemberForm({
      name: '',
      mobile: '',
      email: '',
      address: '',
      shares: '1',
      joiningDate: new Date().toISOString().slice(0, 10),
    });
    setFeedback(`Member #${newMember.id} (${newMember.name}) added.`);
  };

  const handleAddDeposit = (e: FormEvent) => {
    e.preventDefault();
    const member = state.members.find((m) => String(m.id) === depositForm.memberId);
    const amount = Number(depositForm.amount);
    if (!member || !Number.isFinite(amount) || amount <= 0) return;

    const newDeposit = {
      id: `dep-${Date.now()}`,
      memberId: member.id,
      memberName: member.name,
      amount,
      depositDate: depositForm.depositDate,
      nepaliYear: depositForm.nepaliYear,
      nepaliMonth: depositForm.nepaliMonth,
      verified: true,
    };
    onUpdateState({
      ...state,
      deposits: [newDeposit, ...state.deposits],
    });
    setFeedback(`Verified deposit of NPR ${formatNpr(amount)} saved for ${member.name}.`);
  };

  const handleAddInvestment = (e: FormEvent) => {
    e.preventDefault();
    const member = state.members.find((m) => String(m.id) === investForm.memberId);
    const principal = Number(investForm.principal);
    const rate = Number(investForm.annualInterestRate);
    if (!member || !Number.isFinite(principal) || principal <= 0) return;

    const nextId =
      state.investments.length > 0 ? Math.max(...state.investments.map((i) => i.id)) + 1 : 1;
    const newInvestment = {
      id: nextId,
      memberId: member.id,
      memberName: member.name,
      principal,
      annualInterestRate: Number.isFinite(rate) ? rate : 12,
      startDate: investForm.startDate,
      daysElapsed: 1,
      interestPaid: 0,
      principalPaid: 0,
      discountPct: 0,
    };
    onUpdateState({
      ...state,
      investments: [newInvestment, ...state.investments],
    });
    setFeedback(`Investment #${newInvestment.id} (NPR ${formatNpr(principal)}) recorded.`);
  };

  const handlePayInterest = (invId: number) => {
    const inv = state.investments.find((i) => i.id === invId);
    if (!inv) return;
    const discountPct = Number(paymentDiscount[invId] ?? inv.discountPct) || 0;
    const accrued = calculateAccruedInterest(
      inv.principal - inv.principalPaid,
      inv.annualInterestRate,
      inv.daysElapsed
    );
    const due = calculateNetInterestDue(accrued, inv.interestPaid, discountPct);
    if (due <= 0) return;

    onUpdateState({
      ...state,
      investments: state.investments.map((i) =>
        i.id === invId
          ? { ...i, interestPaid: Math.round((i.interestPaid + due) * 100) / 100, discountPct }
          : i
      ),
    });
    setFeedback(`Paid interest of NPR ${formatNpr(due)} for Investment #${invId}.`);
  };

  const handlePayPrincipal = (invId: number) => {
    const inv = state.investments.find((i) => i.id === invId);
    if (!inv) return;
    const remaining = inv.principal - inv.principalPaid;
    if (remaining <= 0) return;

    onUpdateState({
      ...state,
      investments: state.investments.map((i) =>
        i.id === invId ? { ...i, principalPaid: i.principal } : i
      ),
    });
    setFeedback(`Settled remaining principal of NPR ${formatNpr(remaining)} for Investment #${invId}.`);
  };

  const TABS: { id: DashboardTab; label: string }[] = [
    { id: 'overview', label: 'Dashboards' },
    { id: 'members', label: 'Members' },
    { id: 'deposits', label: 'Deposits' },
    { id: 'investments', label: 'Investments' },
    { id: 'payments', label: 'Payments' },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Aman AI Member Portal</span>
            <span aria-hidden="true">·</span>
            <span>{group.address}</span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            {group.groupName}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Signed in as <span className="font-semibold text-slate-900">{group.contactName}</span>{' '}
            ({group.username})
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToLanding}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Public Site</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-1">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setActiveTab(tab.id);
              setFeedback('');
            }}
            className={`min-h-9 rounded-md px-4 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === tab.id
                ? 'bg-white text-slate-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {feedback && (
        <div
          role="status"
          className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900"
        >
          {feedback}
        </div>
      )}

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Net Balance</p>
              <p className="mt-2 font-mono-tabular text-3xl font-bold text-emerald-700">
                NPR {formatNpr(metrics.netBalance)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Total Deposits</p>
              <p className="mt-2 font-mono-tabular text-3xl font-bold text-slate-950">
                NPR {formatNpr(metrics.totalDeposits)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Total Investments</p>
              <p className="mt-2 font-mono-tabular text-3xl font-bold text-blue-700">
                NPR {formatNpr(metrics.totalInvestments)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Total Amount Remaining</p>
              <p className="mt-2 font-mono-tabular text-3xl font-bold text-slate-950">
                NPR {formatNpr(metrics.totalAmountRemaining)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Amount per Share</p>
              <p className="mt-2 font-mono-tabular text-3xl font-bold text-slate-950">
                NPR {formatNpr(metrics.amountPerShare)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Interest Gain</p>
              <p className="mt-2 font-mono-tabular text-3xl font-bold text-emerald-700">
                NPR {formatNpr(metrics.interestGain)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">Active Members</p>
              <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950">
                {metrics.activeMembers}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">Total Shares</p>
              <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950">
                {metrics.totalShares}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">Total Withdrawals</p>
              <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950">
                NPR {formatNpr(metrics.totalWithdrawals)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">Total Expenses</p>
              <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950">
                NPR {formatNpr(metrics.totalExpenses)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Members Tab */}
      {activeTab === 'members' && (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleAddMember}
            className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5"
          >
            <h2 className="font-display text-lg font-bold text-slate-950">Add Member</h2>
            <div>
              <label htmlFor="m-name" className="block text-sm font-medium text-slate-800">
                Member Name
              </label>
              <input
                id="m-name"
                type="text"
                required
                value={memberForm.name}
                onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="m-mobile" className="block text-sm font-medium text-slate-800">
                  Mobile Number
                </label>
                <input
                  id="m-mobile"
                  type="text"
                  required
                  value={memberForm.mobile}
                  onChange={(e) => setMemberForm({ ...memberForm, mobile: e.target.value })}
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="m-shares" className="block text-sm font-medium text-slate-800">
                  Number of Shares
                </label>
                <input
                  id="m-shares"
                  type="number"
                  min={1}
                  value={memberForm.shares}
                  onChange={(e) => setMemberForm({ ...memberForm, shares: e.target.value })}
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono-tabular"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="m-email" className="block text-sm font-medium text-slate-800">
                  Email ID
                </label>
                <input
                  id="m-email"
                  type="email"
                  value={memberForm.email}
                  onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })}
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="m-date" className="block text-sm font-medium text-slate-800">
                  Joining Date
                </label>
                <input
                  id="m-date"
                  type="date"
                  value={memberForm.joiningDate}
                  onChange={(e) => setMemberForm({ ...memberForm, joiningDate: e.target.value })}
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label htmlFor="m-addr" className="block text-sm font-medium text-slate-800">
                Address
              </label>
              <input
                id="m-addr"
                type="text"
                value={memberForm.address}
                onChange={(e) => setMemberForm({ ...memberForm, address: e.target.value })}
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Save Member</span>
            </button>
          </form>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white lg:col-span-7">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Member ID</th>
                  <th className="px-4 py-3">Member Name</th>
                  <th className="px-4 py-3">Mobile</th>
                  <th className="px-4 py-3">Shares</th>
                  <th className="px-4 py-3">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {state.members.map((m) => (
                  <tr key={m.id}>
                    <td className="px-4 py-3 font-mono-tabular font-semibold text-blue-700">
                      #{m.id}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900">{m.name}</td>
                    <td className="px-4 py-3 font-mono-tabular text-slate-600">{m.mobile}</td>
                    <td className="px-4 py-3 font-mono-tabular text-slate-900">{m.shares}</td>
                    <td className="px-4 py-3 font-mono-tabular text-slate-500">
                      {m.joiningDate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Deposits Tab */}
      {activeTab === 'deposits' && (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleAddDeposit}
            className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5"
          >
            <h2 className="font-display text-lg font-bold text-slate-950">Save Deposit</h2>
            <div>
              <label htmlFor="d-member" className="block text-sm font-medium text-slate-800">
                Member Name
              </label>
              <select
                id="d-member"
                value={depositForm.memberId}
                onChange={(e) => setDepositForm({ ...depositForm, memberId: e.target.value })}
                className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {state.members.map((m) => (
                  <option key={m.id} value={m.id}>
                    #{m.id} — {m.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="d-amount" className="block text-sm font-medium text-slate-800">
                  Deposit Amount (NPR)
                </label>
                <input
                  id="d-amount"
                  type="number"
                  min={1}
                  value={depositForm.amount}
                  onChange={(e) => setDepositForm({ ...depositForm, amount: e.target.value })}
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono-tabular"
                />
              </div>
              <div>
                <label htmlFor="d-date" className="block text-sm font-medium text-slate-800">
                  Deposit Date
                </label>
                <input
                  id="d-date"
                  type="date"
                  value={depositForm.depositDate}
                  onChange={(e) => setDepositForm({ ...depositForm, depositDate: e.target.value })}
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="d-year" className="block text-sm font-medium text-slate-800">
                  Deposit Year (Nepali)
                </label>
                <input
                  id="d-year"
                  type="text"
                  value={depositForm.nepaliYear}
                  onChange={(e) => setDepositForm({ ...depositForm, nepaliYear: e.target.value })}
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono-tabular"
                />
              </div>
              <div>
                <label htmlFor="d-month" className="block text-sm font-medium text-slate-800">
                  Deposit Month
                </label>
                <select
                  id="d-month"
                  value={depositForm.nepaliMonth}
                  onChange={(e) => setDepositForm({ ...depositForm, nepaliMonth: e.target.value })}
                  className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  {NEPALI_MONTHS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex min-h-10 w-full items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Save Deposit
            </button>
          </form>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white lg:col-span-7">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Member</th>
                  <th className="px-4 py-3">Amount (NPR)</th>
                  <th className="px-4 py-3">Nepali Period</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {state.deposits.map((d) => (
                  <tr key={d.id}>
                    <td className="px-4 py-3 font-medium text-slate-900">{d.memberName}</td>
                    <td className="px-4 py-3 font-mono-tabular font-semibold text-slate-900">
                      {formatNpr(d.amount)}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {d.nepaliMonth} {d.nepaliYear}
                    </td>
                    <td className="px-4 py-3 font-mono-tabular text-slate-500">
                      {d.depositDate}
                    </td>
                    <td className="px-4 py-3 font-medium text-emerald-700">
                      {d.verified ? 'Verified' : 'Pending'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Investments Tab */}
      {activeTab === 'investments' && (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleAddInvestment}
            className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5"
          >
            <h2 className="font-display text-lg font-bold text-slate-950">
              Add Investment / Loan
            </h2>
            <div>
              <label htmlFor="i-member" className="block text-sm font-medium text-slate-800">
                Member
              </label>
              <select
                id="i-member"
                value={investForm.memberId}
                onChange={(e) => setInvestForm({ ...investForm, memberId: e.target.value })}
                className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {state.members.map((m) => (
                  <option key={m.id} value={m.id}>
                    #{m.id} — {m.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="i-principal" className="block text-sm font-medium text-slate-800">
                  Principal Amount
                </label>
                <input
                  id="i-principal"
                  type="number"
                  min={1}
                  value={investForm.principal}
                  onChange={(e) => setInvestForm({ ...investForm, principal: e.target.value })}
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono-tabular"
                />
              </div>
              <div>
                <label htmlFor="i-rate" className="block text-sm font-medium text-slate-800">
                  Annual Interest Rate (%)
                </label>
                <input
                  id="i-rate"
                  type="number"
                  step="0.5"
                  min={0}
                  value={investForm.annualInterestRate}
                  onChange={(e) =>
                    setInvestForm({ ...investForm, annualInterestRate: e.target.value })
                  }
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono-tabular"
                />
              </div>
            </div>
            <div>
              <label htmlFor="i-start" className="block text-sm font-medium text-slate-800">
                Start Date
              </label>
              <input
                id="i-start"
                type="date"
                value={investForm.startDate}
                onChange={(e) => setInvestForm({ ...investForm, startDate: e.target.value })}
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-10 w-full items-center justify-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Save Investment
            </button>
          </form>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white lg:col-span-7">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Member</th>
                  <th className="px-4 py-3">Principal</th>
                  <th className="px-4 py-3">Annual Rate</th>
                  <th className="px-4 py-3">Remaining</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {state.investments.map((inv) => (
                  <tr key={inv.id}>
                    <td className="px-4 py-3 font-mono-tabular font-semibold text-blue-700">
                      #{inv.id}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900">{inv.memberName}</td>
                    <td className="px-4 py-3 font-mono-tabular text-slate-900">
                      NPR {formatNpr(inv.principal)}
                    </td>
                    <td className="px-4 py-3 font-mono-tabular text-slate-600">
                      {inv.annualInterestRate.toFixed(2)}%
                    </td>
                    <td className="px-4 py-3 font-mono-tabular font-semibold text-slate-900">
                      NPR {formatNpr(inv.principal - inv.principalPaid)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Payments Tab */}
      {activeTab === 'payments' && (
        <div className="mt-6 space-y-4">
          {state.investments.map((inv) => {
            const remainingPrincipal = Math.max(0, inv.principal - inv.principalPaid);
            const discountPct = Number(paymentDiscount[inv.id] ?? inv.discountPct) || 0;
            const accrued = calculateAccruedInterest(
              remainingPrincipal,
              inv.annualInterestRate,
              inv.daysElapsed
            );
            const netDue = calculateNetInterestDue(accrued, inv.interestPaid, discountPct);

            return (
              <div
                key={inv.id}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-950">
                      Payment for Investment ID: {inv.id}
                    </h2>
                    <p className="text-sm text-slate-600">
                      {inv.memberName} · Start Date: {inv.startDate} ({inv.daysElapsed} days)
                    </p>
                  </div>
                  <span className="font-mono-tabular text-sm font-semibold text-slate-900">
                    Remaining Principal: Rs. {formatNpr(remainingPrincipal)}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4 font-mono-tabular text-sm sm:grid-cols-4">
                  <div>
                    <p className="text-xs text-slate-500">Principal</p>
                    <p className="mt-0.5 font-semibold text-slate-900">
                      Rs. {formatNpr(inv.principal)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Interest Rate Annual</p>
                    <p className="mt-0.5 font-semibold text-slate-900">
                      {inv.annualInterestRate.toFixed(2)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Interest Accrued (Total)</p>
                    <p className="mt-0.5 font-semibold text-slate-900">
                      Rs. {formatNpr(accrued)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Net Interest Due</p>
                    <p className="mt-0.5 font-semibold text-blue-700">
                      Rs. {formatNpr(netDue)}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-slate-100 pt-4">
                  <div>
                    <label
                      htmlFor={`discount-${inv.id}`}
                      className="block text-xs font-medium text-slate-600"
                    >
                      Interest Discount (%)
                    </label>
                    <input
                      id={`discount-${inv.id}`}
                      type="number"
                      min={0}
                      max={100}
                      value={paymentDiscount[inv.id] ?? String(inv.discountPct)}
                      onChange={(e) =>
                        setPaymentDiscount({ ...paymentDiscount, [inv.id]: e.target.value })
                      }
                      className="mt-1 w-32 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-mono-tabular"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      disabled={netDue <= 0}
                      onClick={() => handlePayInterest(inv.id)}
                      className="inline-flex min-h-10 items-center rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Pay Interest
                    </button>
                    <button
                      type="button"
                      disabled={remainingPrincipal <= 0}
                      onClick={() => handlePayPrincipal(inv.id)}
                      className="inline-flex min-h-10 items-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Pay Principal
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
