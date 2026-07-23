import React, { useState } from "react";
import {
  Factory,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  UserPlus,
  KeyRound,
  Activity,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Building2,
  Users,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { UserRole } from "../../types";
import { BrandLogo } from "../common/BrandLogo";

export const LoginView: React.FC = () => {
  const { login, loginAsRole, registerUser, allUsers, factory } = useAuth();

  const [activeTab, setActiveTab] = useState<"credentials" | "quick-roles">("credentials");
  const [email, setEmail] = useState<string>("ananya@bharatprecision.in");
  const [password, setPassword] = useState<string>("admin123");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Modals
  const [isForgotModalOpen, setIsForgotModalOpen] = useState<boolean>(false);
  const [forgotEmail, setForgotEmail] = useState<string>("");
  const [forgotSuccess, setForgotSuccess] = useState<boolean>(false);

  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState<boolean>(false);
  const [regName, setRegName] = useState<string>("");
  const [regEmail, setRegEmail] = useState<string>("");
  const [regRole, setRegRole] = useState<UserRole>("Machine Operator");
  const [regDepartment, setRegDepartment] = useState<string>("Production Floor");

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const result = await login(email, password);
    if (!result.success && result.error) {
      setErrorMessage(result.error);
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (forgotEmail.trim()) {
      setForgotSuccess(true);
      setTimeout(() => {
        setForgotSuccess(false);
        setIsForgotModalOpen(false);
        setForgotEmail("");
      }, 2500);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (regName.trim() && regEmail.trim()) {
      registerUser({
        name: regName,
        email: regEmail,
        role: regRole,
        department: regDepartment,
      });
      setIsRegisterModalOpen(false);
    }
  };

  // Grouped quick roles for easy presentation
  const featuredRoles: { role: UserRole; label: string; desc: string; icon: string }[] = [
    { role: "Super Admin", label: "Executive & Admin", desc: "Full control across all ERP modules & system security", icon: "👑" },
    { role: "Machine Operator", label: "Machine Operator", desc: "Shift OEE, live part counters & work order dispatching", icon: "⚙️" },
    { role: "Warehouse Manager", label: "Warehouse & Inventory", desc: "Material stock, rack locations & dispatch logs", icon: "📦" },
    { role: "Quality Inspector", label: "Quality Assurance", desc: "FPR audits, non-conformance & inspection batches", icon: "🔬" },
    { role: "Sales Manager", label: "Commercial & Sales", desc: "Customer orders, quotations & revenue trackers", icon: "📈" },
    { role: "HR Manager", label: "HR & Payroll", desc: "Employee records, shift attendance & monthly payroll", icon: "👥" },
    { role: "Accountant", label: "Financial Accounts", desc: "General ledger, income, expenses & tax records", icon: "💵" },
    { role: "Maintenance Engineer", label: "Plant Maintenance", desc: "Equipment health, vibration/temp logs & PM work orders", icon: "🛠️" },
  ];

  return (
    <div id="login-page-wrapper" className="min-h-screen w-screen bg-slate-950 text-slate-100 flex flex-col justify-between overflow-x-hidden relative selection:bg-blue-600 selection:text-white">
      {/* Background Subtle Tech Grid Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

      {/* Top Header Branding Bar */}
      <header className="relative z-10 flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md">
        <BrandLogo size="md" showTagline={true} />

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 text-xs text-emerald-400 font-semibold">
            <Activity className="h-3.5 w-3.5 animate-pulse" />
            <span>Real-Time Telemetry Stream Active</span>
          </div>

          <button
            onClick={() => setIsRegisterModalOpen(true)}
            className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition"
          >
            <UserPlus className="h-3.5 w-3.5 text-amber-400" />
            <span className="hidden sm:inline">Register Employee</span>
            <span className="sm:hidden">Register</span>
          </button>
        </div>
      </header>

      {/* Main Login Body */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6 my-auto">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl border border-slate-800 bg-slate-900/90 shadow-2xl overflow-hidden backdrop-blur-xl">
          {/* Left Decorative Industrial Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-blue-950/80 via-slate-900 to-slate-950 p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800 relative">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 border border-blue-500/20 px-3 py-1 text-xs text-blue-400 font-medium">
                <ShieldCheck className="h-4 w-4" />
                <span>Encrypted RBAC Session</span>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight">
                  Industrial Manufacturing & ERP Operating System
                </h2>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Connect production lines, inventory warehouses, shopfloor machines, and human capital with real-time telemetry analytics.
                </p>
              </div>

              {/* Key Features Bullet Points */}
              <div className="space-y-3 pt-2">
                {[
                  { text: "Role-Based Access Control (RBAC) Protection", sub: "Isolated module security & custom dashboards" },
                  { text: "Live IoT Machine Telemetry Stream", sub: "Thermal, vibration, and shift OEE tracking" },
                  { text: "Full Financial & Production Traceability", sub: "Audit logs, BOM costing & inventory ledger" },
                ].map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-200">{feat.text}</p>
                      <p className="text-[11px] text-slate-500">{feat.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Facility Badge */}
            <div className="pt-8 border-t border-slate-800/80 mt-6">
              <div className="flex items-center gap-3">
                <Building2 className="h-5 w-5 text-slate-400 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-slate-200">{factory.name}</p>
                  <p className="text-[10px] text-slate-400">{factory.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form / Switcher Panel */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            {/* Tab Switcher */}
            <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800">
              <button
                type="button"
                onClick={() => setActiveTab("credentials")}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${
                  activeTab === "credentials"
                    ? "bg-blue-600 text-white shadow"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Sign In with Credentials
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("quick-roles")}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  activeTab === "quick-roles"
                    ? "bg-blue-600 text-white shadow"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>Role Quick Select</span>
              </button>
            </div>

            {/* TAB 1: Credentials Form */}
            {activeTab === "credentials" ? (
              <form onSubmit={handleCredentialsSubmit} className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Employee Login</h3>
                  <p className="text-xs text-slate-400">
                    Enter your registered corporate email and security password
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium">
                    {errorMessage}
                  </div>
                )}

                {/* Email Field */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300 block">
                    Corporate Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. eleanor@apexmanufacturing.com"
                      className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-600 focus:border-blue-500 focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-300 block">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsForgotModalOpen(true)}
                      className="text-[11px] text-blue-400 hover:underline font-medium"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-10 pr-10 py-2.5 text-xs text-white placeholder-slate-600 focus:border-blue-500 focus:outline-none transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Options */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-400">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-0"
                    />
                    <span>Remember session on this device</span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition flex items-center justify-center gap-2"
                >
                  <span>Authenticate & Launch ERP</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                {/* Helper hint for testing */}
                <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
                  <span>Demo Master Password: <code className="text-slate-300 font-mono">admin123</code></span>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail("eleanor@apexmanufacturing.com");
                      setPassword("admin123");
                    }}
                    className="text-blue-400 hover:underline"
                  >
                    Auto-Fill Super Admin
                  </button>
                </div>
              </form>
            ) : (
              /* TAB 2: Role Quick Select Cards */
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Select Your Operational Role</h3>
                  <p className="text-xs text-slate-400">
                    Click any employee profile to test role-specific RBAC security and views
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[320px] overflow-y-auto pr-1">
                  {featuredRoles.map((item) => {
                    const matchedUser = allUsers.find((u) => u.role === item.role);
                    return (
                      <button
                        key={item.role}
                        onClick={() => loginAsRole(item.role)}
                        className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-800 bg-slate-950/60 hover:bg-slate-800 hover:border-blue-500/50 transition text-left group"
                      >
                        <span className="text-xl p-1 rounded-lg bg-slate-900 border border-slate-800 shrink-0">
                          {item.icon}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-xs font-bold text-white group-hover:text-blue-400 transition truncate">
                              {item.role}
                            </p>
                          </div>
                          <p className="text-[10px] text-slate-400 truncate mt-0.5">
                            {matchedUser ? matchedUser.name : item.label}
                          </p>
                          <p className="text-[10px] text-slate-500 line-clamp-1 mt-1">
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Bottom Footer info */}
            <div className="pt-4 border-t border-slate-800 text-center text-[11px] text-slate-500 flex items-center justify-between">
              <span>FactoryOS 360 Security Protocol</span>
              <span className="flex items-center gap-1 text-slate-400 font-medium">
                <KeyRound className="h-3 w-3 text-emerald-400" />
                256-bit SSL Protected
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer copyright */}
      <footer className="relative z-10 py-3 text-center text-[11px] text-slate-500 border-t border-slate-800/60 bg-slate-950">
        © 2026 FactoryOS 360 Enterprise ERP. Real-Time Industry 4.0 Platform.
      </footer>

      {/* MODAL: Forgot Password */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-blue-400" />
                Reset Security Password
              </h3>
              <button
                onClick={() => setIsForgotModalOpen(false)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                ✕
              </button>
            </div>

            {forgotSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium space-y-2">
                <p className="font-bold">Password Reset Instructions Sent!</p>
                <p className="text-slate-300">
                  A security verification link has been dispatched to <strong>{forgotEmail}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-3">
                <p className="text-xs text-slate-400">
                  Enter your registered corporate email to receive a password reset code.
                </p>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Corporate Email
                  </label>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="e.g. eleanor@apexmanufacturing.com"
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsForgotModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-500"
                  >
                    Send Reset Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MODAL: Register New Staff Account */}
      {isRegisterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <UserPlus className="h-4 w-4 text-blue-400" />
                Register New Factory Staff Account
              </h3>
              <button
                onClick={() => setIsRegisterModalOpen(false)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Full Employee Name
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Corporate Email
                </label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="e.g. aarav@bharatprecision.in"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Designated Role
                  </label>
                  <select
                    value={regRole}
                    onChange={(e) => setRegRole(e.target.value as UserRole)}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="Machine Operator">Machine Operator</option>
                    <option value="Warehouse Manager">Warehouse Manager</option>
                    <option value="Quality Inspector">Quality Inspector</option>
                    <option value="Sales Manager">Sales Manager</option>
                    <option value="HR Manager">HR Manager</option>
                    <option value="Accountant">Accountant</option>
                    <option value="Maintenance Engineer">Maintenance Engineer</option>
                    <option value="Super Admin">Super Admin</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    required
                    value={regDepartment}
                    onChange={(e) => setRegDepartment(e.target.value)}
                    placeholder="e.g. Production Floor"
                    className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsRegisterModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-500"
                >
                  Create & Login Immediately
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
