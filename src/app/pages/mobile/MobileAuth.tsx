import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useNavigate } from "react-router";
import { Zap, ChevronRight, Mail, Lock, User, ArrowRight, CheckCircle2, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { GlassCard } from "../../components/ui/glass-card";

export function MobileSplash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      const isAuth = localStorage.getItem("isAuth");
      if (isAuth === "true") {
        navigate("/app");
      } else {
        navigate("/login");
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[100%] bg-background relative overflow-y-auto overflow-x-hidden">
      {/* Background layers */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/18 rounded-full blur-[100px]" />
      <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-accent/10 rounded-full blur-[70px]" />

      <motion.div
        initial={{ scale: 0.7, opacity: 0, filter: "blur(20px)" }}
        animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* Logo */}
        <div className="relative mb-8">
          <motion.div
            animate={{ boxShadow: ["0 0 30px rgba(37,99,235,0.3)", "0 0 60px rgba(37,99,235,0.5)", "0 0 30px rgba(37,99,235,0.3)"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-24 h-24 liquid-glass rounded-[32px] flex items-center justify-center"
          >
            <Zap className="w-12 h-12 text-primary fill-primary/20 drop-shadow-md" />
          </motion.div>
        </div>

        <h1 className="text-5xl font-extrabold tracking-tighter text-white mb-2 animated-gradient-text">COMPASS</h1>
        <p className="text-white/40 uppercase tracking-[0.22em] text-xs font-bold">by Voltline Mobility</p>

        {/* Version */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-20 text-white/20 text-xs font-medium"
        >
          v2.4.1
        </motion.p>
      </motion.div>
    </div>
  );
}

export function MobileOnboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const steps = [
    {
      title: "Find Fast Chargers",
      desc: "Access thousands of DC fast chargers across the country in real-time.",
      icon: <Zap className="w-14 h-14 text-accent drop-shadow-[0_0_20px_rgba(34,197,94,0.6)]" />,
      gradient: "from-accent/25 to-emerald-600/10",
      accentColor: "bg-accent",
    },
    {
      title: "Plug & Charge",
      desc: "Simply plug in your EV. We handle the payment and session automatically.",
      icon: <CheckCircle2 className="w-14 h-14 text-primary drop-shadow-[0_0_20px_rgba(37,99,235,0.6)]" />,
      gradient: "from-primary/25 to-blue-800/10",
      accentColor: "bg-primary",
    },
    {
      title: "Plan Your Trip",
      desc: "Intelligent routing with charging stops based on your real-time battery level.",
      icon: <ArrowRight className="w-14 h-14 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]" />,
      gradient: "from-white/10 to-white/5",
      accentColor: "bg-white",
    },
  ];

  const current = steps[step];

  return (
    <div className="flex flex-col min-h-[100%] bg-background p-6 pt-14 relative overflow-y-auto overflow-x-hidden">
      <div className="flex justify-end mb-8">
        <Link to="/login" className="text-xs font-bold text-white/40 hover:text-white/70 transition-colors outline-none tracking-[0.14em] uppercase">
          Skip
        </Link>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ x: 40, opacity: 0, filter: "blur(8px)" }}
            animate={{ x: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ x: -40, opacity: 0, filter: "blur(8px)" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex flex-col items-center"
          >
            <div className={`w-36 h-36 liquid-glass rounded-full flex items-center justify-center shadow-[0_20px_60px_rgba(0,0,0,0.5)] mb-10 relative overflow-hidden bg-gradient-to-br ${current.gradient}`}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
              <div className="relative z-10">{current.icon}</div>
            </div>

            <h2 className="text-3xl font-extrabold text-white mb-4 tracking-tight">{current.title}</h2>
            <p className="text-white/55 text-base max-w-[280px] font-medium leading-relaxed">{current.desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between pb-14">
        <div className="flex gap-2">
          {steps.map((_, i) => (
            <motion.div
              key={i}
              animate={{ width: i === step ? 32 : 8, opacity: i === step ? 1 : 0.3 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`h-2 rounded-full ${i === step ? "bg-primary shadow-[0_0_10px_rgba(37,99,235,0.8)]" : "bg-white/20"}`}
            />
          ))}
        </div>
        <motion.button
          whileTap={{ scale: 0.88 }}
          onClick={() => step < steps.length - 1 ? setStep(step + 1) : navigate("/login")}
          className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(255,255,255,0.18)] haptic-tap active:bg-white/90 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </motion.button>
      </div>
    </div>
  );
}

function FormInput({ icon: Icon, type, placeholder, rightEl }: { icon: any; type: string; placeholder: string; rightEl?: React.ReactNode }) {
  return (
    <div className="relative">
      <Icon className="w-4.5 h-4.5 absolute left-5 top-1/2 -translate-y-1/2 text-white/35" />
      <input
        type={type}
        placeholder={placeholder}
        className="w-full h-14 liquid-glass-subtle rounded-[20px] pl-13 pr-12 text-white focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all placeholder:text-white/30 shadow-inner text-sm font-medium"
      />
      {rightEl && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2">{rightEl}</div>
      )}
    </div>
  );
}

function SocialDivider() {
  return (
    <div className="flex items-center gap-4 py-2">
      <div className="flex-1 h-px bg-white/[0.07]" />
      <span className="text-xs text-white/30 font-bold tracking-widest uppercase">or</span>
      <div className="flex-1 h-px bg-white/[0.07]" />
    </div>
  );
}

function AppleSignInButton({ label }: { label: string }) {
  return (
    <Link
      to="/app"
      onClick={() => localStorage.setItem("isAuth", "true")}
      className="w-full h-13 liquid-glass border border-white/[0.09] rounded-[20px] flex items-center justify-center gap-3 text-white font-bold text-sm tracking-wide shadow-sm hover:bg-white/[0.05] transition-colors outline-none active:scale-95"
    >
      <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.54 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/>
      </svg>
      {label}
    </Link>
  );
}

function GoogleSignInButton({ label }: { label: string }) {
  return (
    <Link
      to="/app"
      onClick={() => localStorage.setItem("isAuth", "true")}
      className="w-full h-13 liquid-glass border border-white/[0.09] rounded-[20px] flex items-center justify-center gap-3 text-white font-bold text-sm tracking-wide shadow-sm hover:bg-white/[0.05] transition-colors outline-none active:scale-95"
    >
      {/* Official Google G logo */}
      <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
      {label}
    </Link>
  );
}

export function MobileLogin() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col min-h-[100%] bg-background p-6 pt-20 relative overflow-y-auto overflow-x-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/8 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-48 h-48 bg-accent/6 rounded-full blur-[80px] pointer-events-none" />

      {/* Logo + Heading */}
      <div className="mb-10 relative z-10">
        <div className="w-14 h-14 liquid-glass rounded-[20px] flex items-center justify-center mb-7 shadow-[0_0_20px_rgba(37,99,235,0.2)]">
          <Zap className="w-7 h-7 text-primary drop-shadow-md" />
        </div>
        <h1 className="text-4xl font-extrabold text-white mb-2 tracking-[-0.5px]">Welcome back</h1>
        <p className="text-white/45 font-medium text-sm">Sign in to your Voltline account.</p>
      </div>

      {/* Social auth */}
      <div className="mb-5 relative z-10 space-y-3">
        <AppleSignInButton label="Continue with Apple" />
        <GoogleSignInButton label="Continue with Google" />
      </div>

      <SocialDivider />

      {/* Email/password */}
      <div className="space-y-3 mt-5 relative z-10">
        <FormInput icon={Mail} type="email" placeholder="Email address" />
        <FormInput
          icon={Lock}
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          rightEl={
            <button onClick={() => setShowPassword(!showPassword)} className="outline-none p-1">
              {showPassword
                ? <EyeOff className="w-4 h-4 text-white/35" />
                : <Eye className="w-4 h-4 text-white/35" />
              }
            </button>
          }
        />
        <div className="flex justify-end pt-1">
          <Link to="/forgot-password" className="text-xs text-primary font-bold tracking-wide outline-none hover:text-white transition-colors">
            Forgot Password?
          </Link>
        </div>
      </div>

      <div className="mt-auto pb-10 space-y-4 relative z-10">
        <Link
          to="/app"
          onClick={() => localStorage.setItem("isAuth", "true")}
          className="w-full h-14 bg-primary text-white rounded-[20px] font-bold flex items-center justify-center shadow-[0_10px_28px_rgba(37,99,235,0.45)] haptic-tap outline-none hover:bg-primary/90 transition-colors tracking-wide"
        >
          Sign In
        </Link>
        <Link
          to="/admin"
          className="w-full h-14 liquid-glass-subtle text-white rounded-[20px] font-bold flex items-center justify-center haptic-tap outline-none hover:bg-white/[0.08] transition-colors tracking-wide border border-white/10"
        >
          Admin Login
        </Link>
        <p className="text-center text-xs text-white/40 font-medium">
          Don't have an account?{" "}
          <Link to="/signup" className="text-white font-bold ml-0.5 outline-none">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export function MobileSignup() {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="flex flex-col min-h-[100%] bg-background p-6 pt-20 relative overflow-y-auto overflow-x-hidden">
      <div className="absolute top-8 left-6 z-10">
        <Link to="/login" className="w-11 h-11 liquid-glass-subtle rounded-[14px] flex items-center justify-center outline-none">
          <ArrowLeft className="w-4.5 h-4.5 text-white/70" />
        </Link>
      </div>

      <div className="mb-10 relative z-10 mt-8">
        <h1 className="text-4xl font-extrabold text-white mb-2 tracking-[-0.5px]">Create Account</h1>
        <p className="text-white/45 font-medium text-sm">Join the premium charging network.</p>
      </div>

      {/* Social */}
      <div className="mb-5 relative z-10">
        <AppleSignInButton label="Sign up with Apple" />
      </div>
      <SocialDivider />

      {/* Fields */}
      <div className="space-y-3 mt-5 relative z-10 flex-1">
        <FormInput icon={User} type="text" placeholder="Full Name" />
        <FormInput icon={Mail} type="email" placeholder="Email address" />
        <FormInput icon={Lock} type="password" placeholder="Create password (8+ chars)" />
      </div>

      {/* Terms */}
      <div className="relative z-10 mt-5 mb-5">
        <label className="flex items-start gap-3 cursor-pointer">
          <button
            onClick={() => setAgreed(!agreed)}
            className={`w-5 h-5 rounded-[6px] border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
              agreed ? "bg-primary border-primary shadow-[0_0_10px_rgba(37,99,235,0.4)]" : "border-white/20 bg-white/5"
            }`}
          >
            {agreed && <CheckCircle2 className="w-3.5 h-3.5 text-white fill-white" />}
          </button>
          <span className="text-xs text-white/40 font-medium leading-relaxed">
            I agree to the{" "}
            <span className="text-white font-bold">Terms of Service</span> and{" "}
            <span className="text-white font-bold">Privacy Policy</span>
          </span>
        </label>
      </div>

      <div className="pb-10 relative z-10">
        <motion.div whileTap={{ scale: 0.98 }}>
          <Link
            to="/app"
            className={`w-full h-14 rounded-[20px] font-bold flex items-center justify-center shadow-[0_10px_28px_rgba(37,99,235,0.35)] transition-all tracking-wide ${
              agreed
                ? "bg-primary text-white opacity-100"
                : "bg-primary/30 text-white/40 pointer-events-none"
            }`}
          >
            Create Account
          </Link>
        </motion.div>
        <p className="text-center text-xs text-white/40 font-medium mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-bold outline-none">Log In</Link>
        </p>
      </div>
    </div>
  );
}

export function MobileForgotPassword() {
  const [sent, setSent] = useState(false);

  return (
    <div className="flex flex-col min-h-[100%] bg-background p-6 pt-20 relative overflow-y-auto overflow-x-hidden">
      <div className="absolute top-8 left-6 z-10">
        <Link to="/login" className="w-11 h-11 liquid-glass-subtle rounded-[14px] flex items-center justify-center outline-none">
          <ArrowLeft className="w-4.5 h-4.5 text-white/70" />
        </Link>
      </div>

      <div className="mb-10 relative z-10 mt-8">
        <h1 className="text-4xl font-extrabold text-white mb-2 tracking-[-0.5px]">Reset Password</h1>
        <p className="text-white/45 font-medium text-sm">Enter your email to receive a reset link.</p>
      </div>

      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative z-10 flex-1 flex flex-col">
            <div className="space-y-3">
              <FormInput icon={Mail} type="email" placeholder="Your email address" />
            </div>
            <div className="mt-auto pb-10">
              <button
                onClick={() => setSent(true)}
                className="w-full h-14 bg-primary text-white rounded-[20px] font-bold flex items-center justify-center shadow-[0_10px_28px_rgba(37,99,235,0.45)] haptic-tap outline-none tracking-wide"
              >
                Send Reset Link
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="flex-1 flex flex-col items-center justify-center text-center z-10 pb-20"
          >
            <div className="w-24 h-24 rounded-full bg-accent/15 border border-accent/25 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(34,197,94,0.25)]">
              <CheckCircle2 className="w-12 h-12 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">Check your email</h3>
            <p className="text-white/50 text-sm font-medium max-w-[260px] leading-relaxed mb-8">
              A reset link has been sent to your email. It expires in 15 minutes.
            </p>
            <Link to="/login" className="text-sm text-primary font-bold hover:text-white transition-colors tracking-wide">
              Back to Login
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
