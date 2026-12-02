import { FormEvent, useEffect, useState } from 'react';
import { Check, Eye, EyeOff, X } from 'lucide-react';
import { SITE_BRAND } from '../data/siteContent';
import { RegisteredGroup, SEED_GROUP, validateRegistrationForm } from '../utils/banking';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register';
  registeredGroups: RegisteredGroup[];
  onClose: () => void;
  onLoginSuccess: (group: RegisteredGroup) => void;
  onRegisterSuccess: (group: RegisteredGroup) => void;
}

const SAVED_CREDS_KEY = 'aman_ai_saved_creds';

export function AuthModal({
  isOpen,
  initialMode,
  registeredGroups,
  onClose,
  onLoginSuccess,
  onRegisterSuccess,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [savePassword, setSavePassword] = useState(true);
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [loginError, setLoginError] = useState('');

  const today = new Date().toISOString().slice(0, 10);
  const [regForm, setRegForm] = useState({
    groupName: '',
    contactName: '',
    mobile: '',
    email: '',
    address: '',
    joinDate: today,
    username: '',
    password: '',
  });
  const [showRegPw, setShowRegPw] = useState(false);
  const [regErrors, setRegErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setMode(initialMode);
    setLoginError('');
    setRegErrors({});
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    try {
      const saved = window.localStorage.getItem(SAVED_CREDS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.username) setUsername(parsed.username);
        if (parsed.password) setPassword(parsed.password);
        setSavePassword(true);
      }
    } catch {
      // ignore storage errors
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedUser = username.trim();
    if (!trimmedUser || !password) {
      setLoginError('Please enter both username and password.');
      return;
    }

    const match = registeredGroups.find(
      (g) =>
        g.username.toLowerCase() === trimmedUser.toLowerCase() &&
        g.password === password
    );

    if (!match) {
      setLoginError(
        `Invalid credentials. Try demo account (${SEED_GROUP.username} / ${SEED_GROUP.password}) or register a new group.`
      );
      return;
    }

    try {
      if (savePassword) {
        window.localStorage.setItem(
          SAVED_CREDS_KEY,
          JSON.stringify({ username: trimmedUser, password })
        );
      } else {
        window.localStorage.removeItem(SAVED_CREDS_KEY);
      }
    } catch {
      // ignore storage errors
    }

    setLoginError('');
    onLoginSuccess(match);
  };

  const handleFillDemo = () => {
    setUsername(SEED_GROUP.username);
    setPassword(SEED_GROUP.password);
    setLoginError('');
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateRegistrationForm(regForm);
    if (!validation.valid) {
      setRegErrors(validation.errors);
      return;
    }

    const duplicate = registeredGroups.some(
      (g) => g.username.toLowerCase() === regForm.username.trim().toLowerCase()
    );
    if (duplicate) {
      setRegErrors({ username: 'That username is already registered.' });
      return;
    }

    const newGroup: RegisteredGroup = {
      id: `grp-${Date.now()}`,
      groupName: regForm.groupName.trim(),
      contactName: regForm.contactName.trim(),
      mobile: regForm.mobile.trim(),
      email: regForm.email.trim(),
      address: regForm.address.trim(),
      joinDate: regForm.joinDate,
      username: regForm.username.trim(),
      password: regForm.password,
    };

    setRegErrors({});
    onRegisterSuccess(newGroup);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {SITE_BRAND.name} · Secure Community Banking
            </p>
            <h2
              id="auth-modal-title"
              className="font-display text-lg font-bold text-slate-950"
            >
              {mode === 'login'
                ? 'Welcome — Sign in or Register'
                : 'Community Registration'}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close authentication modal"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Segmented Control */}
        <div className="px-6 pt-5">
          <div
            role="tablist"
            aria-label="Authentication mode"
            className="grid grid-cols-2 gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => setMode('login')}
              className={`min-h-9 rounded-md px-4 py-1.5 text-sm font-semibold transition-colors ${
                mode === 'login'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              onClick={() => setMode('register')}
              className={`min-h-9 rounded-md px-4 py-1.5 text-sm font-semibold transition-colors ${
                mode === 'register'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Join Group
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
              {loginError && (
                <div
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
                >
                  {loginError}
                </div>
              )}

              <div>
                <label
                  htmlFor="login-username"
                  className="block text-sm font-medium text-slate-800"
                >
                  Username
                </label>
                <input
                  id="login-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-sm font-medium text-slate-800"
                >
                  Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="login-password"
                    name="password"
                    type={showLoginPw ? 'text' : 'password'}
                    autoComplete={savePassword ? 'current-password' : 'off'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-11 pl-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                  <button
                    type="button"
                    aria-label={showLoginPw ? 'Hide password' : 'Show password'}
                    onClick={() => setShowLoginPw((prev) => !prev)}
                    className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-slate-500 hover:text-slate-900"
                  >
                    {showLoginPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <label className="inline-flex cursor-pointer items-center gap-2 text-slate-700">
                  <input
                    type="checkbox"
                    checked={savePassword}
                    onChange={(e) => setSavePassword(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                  />
                  <span>Save password</span>
                </label>

                <span className="text-xs text-slate-500">
                  Forgot Password: Ask Admin to reset.
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={handleFillDemo}
                  className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Use Demo Account ({SEED_GROUP.username})
                </button>

                <button
                  type="submit"
                  className="inline-flex min-h-10 items-center rounded-lg bg-blue-700 px-6 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  Login
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-group-name"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Group / Community Name
                  </label>
                  <input
                    id="reg-group-name"
                    type="text"
                    value={regForm.groupName}
                    onChange={(e) => setRegForm({ ...regForm, groupName: e.target.value })}
                    className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                  {regErrors.groupName && (
                    <p className="mt-1 text-xs text-rose-700">{regErrors.groupName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-contact-name"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Contact Person
                  </label>
                  <input
                    id="reg-contact-name"
                    type="text"
                    value={regForm.contactName}
                    onChange={(e) => setRegForm({ ...regForm, contactName: e.target.value })}
                    className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                  {regErrors.contactName && (
                    <p className="mt-1 text-xs text-rose-700">{regErrors.contactName}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-mobile"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Mobile
                  </label>
                  <input
                    id="reg-mobile"
                    type="text"
                    value={regForm.mobile}
                    onChange={(e) => setRegForm({ ...regForm, mobile: e.target.value })}
                    className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                  {regErrors.mobile && (
                    <p className="mt-1 text-xs text-rose-700">{regErrors.mobile}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Email
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={regForm.email}
                    onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                    className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                  {regErrors.email && (
                    <p className="mt-1 text-xs text-rose-700">{regErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-address"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Address
                  </label>
                  <input
                    id="reg-address"
                    type="text"
                    value={regForm.address}
                    onChange={(e) => setRegForm({ ...regForm, address: e.target.value })}
                    className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                  {regErrors.address && (
                    <p className="mt-1 text-xs text-rose-700">{regErrors.address}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-join-date"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Join Date
                  </label>
                  <input
                    id="reg-join-date"
                    type="date"
                    value={regForm.joinDate}
                    onChange={(e) => setRegForm({ ...regForm, joinDate: e.target.value })}
                    className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                  {regErrors.joinDate && (
                    <p className="mt-1 text-xs text-rose-700">{regErrors.joinDate}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-username"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Username
                  </label>
                  <input
                    id="reg-username"
                    type="text"
                    value={regForm.username}
                    onChange={(e) => setRegForm({ ...regForm, username: e.target.value })}
                    className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                  {regErrors.username && (
                    <p className="mt-1 text-xs text-rose-700">{regErrors.username}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-password"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Password
                  </label>
                  <div className="relative mt-1">
                    <input
                      id="reg-password"
                      type={showRegPw ? 'text' : 'password'}
                      value={regForm.password}
                      onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                      className="block w-full rounded-lg border border-slate-300 bg-white py-2 pr-10 pl-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    />
                    <button
                      type="button"
                      aria-label={showRegPw ? 'Hide registration password' : 'Show registration password'}
                      onClick={() => setShowRegPw((prev) => !prev)}
                      className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-slate-500 hover:text-slate-900"
                    >
                      {showRegPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {regErrors.password && (
                    <p className="mt-1 text-xs text-rose-700">{regErrors.password}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Add Group</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
