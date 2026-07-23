import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router";
import { ArrowLeft, Bell, Settings, Car, CircleHelp, MessageSquare, Plus, ChevronRight, Search, Zap, Send, Check, CheckCheck, Wifi, Moon, CreditCard, Shield, User, Lock, Info, MapPin, SlidersHorizontal, Mail } from "lucide-react";
import { GlassCard } from "../../components/ui/glass-card";
import { successFeedback } from "../../lib/action-feedback";

function PageHeader({ title, backTo = "/app/profile", action }: { title: string; backTo?: string; action?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-50 pt-16 px-5 pb-4 flex items-center gap-3 bg-background/80 backdrop-blur-[40px] border-b border-white/[0.05] shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
      <Link to={backTo} className="w-11 h-11 liquid-glass-subtle rounded-[14px] flex items-center justify-center hover:bg-white/10 transition-colors haptic-tap outline-none shrink-0">
        <ArrowLeft className="w-5 h-5 text-white" />
      </Link>
      <h1 className="text-xl font-bold text-white tracking-tight flex-1">{title}</h1>
      {action}
    </header>
  );
}

// ── Notifications ──────────────────────────────────────────────────────────────
const notificationsData = [
  { id: 1, title: "Charging Complete", desc: "Your Tesla Model 3 reached 80% at Downtown Hub.", time: "10m ago", read: false, type: "charge" },
  { id: 2, title: "Payment Successful", desc: "Receipt for $14.20 at Target Center Hub.", time: "2h ago", read: true, type: "payment" },
  { id: 3, title: "New Station Nearby", desc: "A new 350 kW Voltline hub opened near Minneapolis.", time: "1d ago", read: true, type: "info" },
  { id: 4, title: "Auto-Reload Complete", desc: "$50 added to your Voltline wallet.", time: "2d ago", read: true, type: "wallet" },
];

export function MobileNotifications() {
  const [items, setItems] = useState(notificationsData);
  const unread = items.filter(n => !n.read).length;

  const markAllRead = () => {
    setItems(items.map(n => ({ ...n, read: true })));
    successFeedback("Notifications cleared", "You are all caught up.");
  };

  return (
    <div className="flex flex-col min-h-full bg-transparent">
      <PageHeader
        title="Notifications"
        backTo="/app"
        action={unread > 0 ? (
          <button onClick={markAllRead} className="text-[10px] text-primary font-bold uppercase tracking-widest outline-none px-1">
            Mark all read
          </button>
        ) : undefined}
      />
      <div className="flex-1 px-5 space-y-2.5 pt-5 pb-0">
        <AnimatePresence initial={false}>
          {items.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard
                variant="subtle"
                className={`p-4 flex gap-3.5 transition-all ${
                  !n.read
                    ? "border-primary/20 shadow-[0_0_18px_rgba(37,99,235,0.08)]"
                    : "opacity-65"
                }`}
              >
                <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${
                  !n.read ? "bg-primary shadow-[0_0_8px_rgba(37,99,235,0.8)]" : "bg-white/10"
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-sm font-bold text-white tracking-tight">{n.title}</h4>
                    <p className="text-[9px] text-white/35 font-bold uppercase tracking-widest whitespace-nowrap mt-0.5">{n.time}</p>
                  </div>
                  <p className="text-xs text-white/50 font-medium leading-relaxed">{n.desc}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>

        {items.every(n => n.read) && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 liquid-glass-subtle rounded-full flex items-center justify-center mb-4">
              <Bell className="w-7 h-7 text-white/20" />
            </div>
            <p className="text-sm font-bold text-white/30 tracking-tight">All caught up!</p>
            <p className="text-xs text-white/20 mt-1">No new notifications.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Settings ───────────────────────────────────────────────────────────────────
function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <motion.button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className={`relative h-8 w-14 shrink-0 rounded-full border transition-colors duration-300 outline-none ${on ? "border-primary/70 bg-primary shadow-[0_0_12px_rgba(37,99,235,0.4)]" : "border-white/[0.10] bg-white/[0.12]"}`}
    >
      <motion.div animate={{ x: on ? 28 : 2 }} transition={{ type: "spring", stiffness: 400, damping: 28 }} className="absolute top-[3px] h-[24px] w-[24px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.35)]" />
    </motion.button>
  );
}

export function MobileSettings() {
  const [prefs, setPrefs] = useState({ push: true, dark: true, autoCharge: false, energySave: false, locationAlways: true });
  const toggle = (key: keyof typeof prefs) => {
    const nextValue = !prefs[key];
    setPrefs((current) => ({ ...current, [key]: nextValue }));

    const feedback = {
      push: nextValue ? ["Profile Updated", "Charging and account alerts are on."] : ["Profile Updated", "Your notification preference has been saved."],
      dark: ["App preference updated", "Liquid Glass dark mode remains active."],
      autoCharge: nextValue ? ["Auto Charge Enabled", "Charging will start when rates are lowest."] : ["Auto Charge Disabled", "You will choose when each session starts."],
      energySave: nextValue ? ["Energy Saver Enabled", "Charging will stop at 80%." ] : ["Energy Saver Disabled", "Your normal charge limit is restored."],
      locationAlways: nextValue ? ["Location access enabled", "Route planning can use your live location."] : ["Location access updated", "Some route features may be limited."],
    } as const;
    const [message, description] = feedback[key];
    successFeedback(message, description);
  };

  return (
    <div className="flex min-h-full flex-col bg-transparent">
      <PageHeader title="Settings" />
      <div className="flex-1 space-y-5 px-5 pb-0 pt-5">
        <SettingsSection title="Account">
          <SettingRow icon={User} label="Profile & Account" navigation />
          <SettingRow icon={Mail} label="Contact Information" navigation />
        </SettingsSection>

        <SettingsSection title="Notifications">
          <SettingRow icon={Bell} label="Push Notifications" desc="Charging and account updates" right={<Toggle on={prefs.push} onChange={() => toggle("push")} label="Toggle push notifications" />} />
          <SettingRow icon={Bell} label="Charging Alerts" desc="Session, queue and completion alerts" navigation />
        </SettingsSection>

        <SettingsSection title="Vehicle">
          <SettingRow icon={Car} label="Vehicle Details" desc="Tesla Model 3 · Long Range AWD" navigation />
          <SettingRow icon={Zap} label="Smart Auto-Charge" desc="Start when the rate is lowest" right={<Toggle on={prefs.autoCharge} onChange={() => toggle("autoCharge")} label="Toggle smart auto-charge" />} />
        </SettingsSection>

        <SettingsSection title="Payment">
          <SettingRow icon={CreditCard} label="Payment Methods" desc="Apple Pay · •••• 4242" navigation />
        </SettingsSection>

        <SettingsSection title="Privacy & Security">
          <SettingRow icon={Shield} label="Privacy Settings" navigation />
          <SettingRow icon={Lock} label="Account Security" desc="Face ID and sign-in protection" navigation />
          <SettingRow icon={MapPin} label="Always-On Location" desc="Required for route planning" right={<Toggle on={prefs.locationAlways} onChange={() => toggle("locationAlways")} label="Toggle always-on location" />} />
        </SettingsSection>

        <SettingsSection title="App Preferences">
          <SettingRow icon={Moon} label="Dark Mode" right={<Toggle on={prefs.dark} onChange={() => toggle("dark")} label="Toggle dark mode" />} />
          <SettingRow icon={SlidersHorizontal} label="Energy Saver" desc="Limit charging to 80%" right={<Toggle on={prefs.energySave} onChange={() => toggle("energySave")} label="Toggle energy saver" />} />
        </SettingsSection>

        <SettingsSection title="About">
          <SettingRow icon={Info} label="About Voltline" value="v2.4.0" navigation />
          <SettingRow icon={CircleHelp} label="Help & Support" navigation />
        </SettingsSection>
      </div>
    </div>
  );
}

function SettingsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section><h3 className="mb-3 pl-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">{title}</h3><GlassCard variant="default" className="overflow-hidden divide-y divide-white/[0.05]">{children}</GlassCard></section>;
}

function SettingRow({ icon: Icon, label, desc, value, right, navigation = false }: { icon: any; label: string; desc?: string; value?: string; right?: React.ReactNode; navigation?: boolean }) {
  const rowClass = "flex min-h-[72px] w-full items-center gap-3 px-4 py-3 text-left outline-none transition-colors hover:bg-white/[0.04] active:bg-white/[0.07]";
  const content = <><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border border-white/[0.06] liquid-glass-subtle"><Icon className="h-4.5 w-4.5 text-white/65" /></div><div className="min-w-0 flex-1"><p className="text-[13px] font-bold text-white">{label}</p>{desc && <p className="mt-0.5 truncate text-[10px] font-medium text-white/38">{desc}</p>}</div>{value && <span className="shrink-0 text-[10px] font-bold text-white/35">{value}</span>}{right}{navigation && <ChevronRight className="h-4 w-4 shrink-0 text-white/28" />}</>;
  return navigation ? <button type="button" className={rowClass}>{content}</button> : <div className={rowClass}>{content}</div>;
}

// ── Vehicles ───────────────────────────────────────────────────────────────────
export function MobileVehicleManagement() {
  return (
    <div className="flex flex-col min-h-full bg-transparent">
      <PageHeader title="My Vehicles" />
      <div className="flex-1 px-5 space-y-4 pt-5 pb-0">
        <GlassCard variant="premium" className="p-5 relative overflow-hidden shadow-[0_20px_40px_rgba(37,99,235,0.18)]">
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-[50px] pointer-events-none" />
          <div className="w-12 h-12 rounded-[16px] liquid-glass flex items-center justify-center mb-5 shadow-inner">
            <Car className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-0.5 tracking-tight">Tesla Model 3</h3>
          <p className="text-xs font-mono text-white/40 tracking-widest mb-1">VIN: 5YJ3E1EA5LF******</p>
          <p className="text-[10px] text-accent font-bold uppercase tracking-widest mb-5">Long Range AWD · 2023</p>

          {/* Battery visual */}
          <div className="mb-5">
            <div className="flex justify-between mb-1.5">
              <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Battery</span>
              <span className="text-[10px] text-accent font-bold">68% · 214 mi</span>
            </div>
            <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "68%" }}
                transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-accent rounded-full shadow-[0_0_10px_rgba(34,197,94,0.6)]"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button className="flex-1 liquid-glass-subtle hover:bg-white/10 text-white h-11 rounded-[14px] text-sm font-bold transition-colors shadow-sm haptic-tap">Edit</button>
            <button className="bg-destructive/12 text-destructive h-11 px-5 rounded-[14px] text-sm font-bold border border-destructive/25 shadow-[0_0_12px_rgba(239,68,68,0.15)] haptic-tap">Remove</button>
          </div>
        </GlassCard>

        <button className="w-full liquid-glass-subtle border border-white/8 border-dashed rounded-[28px] py-9 flex flex-col items-center justify-center gap-3 text-white/40 hover:text-white/60 hover:bg-white/[0.03] transition-colors haptic-tap outline-none">
          <div className="w-11 h-11 rounded-full bg-white/[0.04] flex items-center justify-center">
            <Plus className="w-5 h-5" />
          </div>
          <span className="text-sm font-bold tracking-wide">Add New Vehicle</span>
        </button>
      </div>
    </div>
  );
}

// ── Help Center ────────────────────────────────────────────────────────────────
const faqs = [
  { q: "How do I start a charging session?", a: "Plug in your vehicle and the session starts automatically once payment is confirmed." },
  { q: "What payment methods are accepted?", a: "We accept Apple Pay, Google Pay, and all major credit cards through your Voltline wallet." },
  { q: "How do I get a charging receipt?", a: "Receipts are emailed automatically after each session and available in your Wallet history." },
];

export function MobileHelpCenter() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="flex flex-col min-h-full bg-transparent">
      <PageHeader title="Help & Support" />
      <div className="flex-1 px-5 space-y-5 pt-5 pb-0">

        {/* Search */}
        <div className="relative">
          <Search className="w-4.5 h-4.5 absolute left-5 top-1/2 -translate-y-1/2 text-white/35" />
          <input
            type="text"
            placeholder="Search for help..."
            className="w-full h-13 liquid-glass-subtle rounded-[20px] pl-13 pr-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/35 shadow-inner placeholder:text-white/30 font-medium"
          />
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-2 gap-3">
          <Link to="/app/chat" className="outline-none">
            <GlassCard variant="interactive" className="p-5 flex flex-col items-center justify-center gap-3">
              <div className="w-12 h-12 bg-primary/15 text-primary rounded-[14px] flex items-center justify-center shadow-[0_0_18px_rgba(37,99,235,0.25)] border border-primary/15">
                <MessageSquare className="w-5.5 h-5.5" />
              </div>
              <div className="text-center">
                <span className="text-sm font-bold text-white block">Live Chat</span>
                <span className="text-[9px] text-accent font-bold uppercase tracking-widest">Agent online</span>
              </div>
            </GlassCard>
          </Link>
          <GlassCard variant="interactive" className="p-5 flex flex-col items-center justify-center gap-3">
            <div className="w-12 h-12 liquid-glass rounded-[14px] flex items-center justify-center border border-white/10">
              <CircleHelp className="w-5.5 h-5.5 text-white/70" />
            </div>
            <div className="text-center">
              <span className="text-sm font-bold text-white block">FAQs</span>
              <span className="text-[9px] text-white/35 font-bold uppercase tracking-widest">24 articles</span>
            </div>
          </GlassCard>
        </div>

        {/* FAQ Accordion */}
        <div>
          <h3 className="text-[10px] font-bold text-white/35 uppercase tracking-[0.18em] mb-3 pl-1">Common Questions</h3>
          <div className="space-y-2.5">
            {faqs.map((faq, i) => (
              <GlassCard key={i} variant="subtle" className="overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 text-left outline-none"
                >
                  <span className="text-sm font-bold text-white pr-4 tracking-tight">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 90 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    <ChevronRight className="w-4 h-4 text-white/35 shrink-0" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-0">
                        <div className="h-px bg-white/[0.05] mb-3" />
                        <p className="text-xs text-white/50 font-medium leading-relaxed">{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Support Chat ───────────────────────────────────────────────────────────────
const initMessages = [
  { id: 1, from: "agent", text: "Hi Alex! I'm here to help with your charging session. What's the issue?", time: "10:24" },
  { id: 2, from: "user", text: "My charger at Downtown Hub isn't starting.", time: "10:25" },
  { id: 3, from: "agent", text: "I see the session. Let me try to reset Connector 4 remotely for you.", time: "10:25" },
];

export function MobileSupportChat() {
  const [messages, setMessages] = useState(initMessages);
  const [input, setInput] = useState("");
  const [agentTyping, setAgentTyping] = useState(false);

  const send = () => {
    if (!input.trim()) return;
    const newMsg = { id: messages.length + 1, from: "user", text: input, time: "Now" };
    setMessages(m => [...m, newMsg]);
    setInput("");
    setAgentTyping(true);
    setTimeout(() => {
      setAgentTyping(false);
      setMessages(m => [...m, { id: m.length + 1, from: "agent", text: "Got it, I'm looking into that right now. Please hold for 30 seconds.", time: "Now" }]);
    }, 2500);
  };

  return (
    <div className="box-border flex min-h-full flex-col bg-transparent pb-[calc(144px+env(safe-area-inset-bottom))]">
      <PageHeader title="Support Chat" backTo="/app/help" action={
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_6px_rgba(34,197,94,0.8)]" />
          <span className="text-[10px] text-accent font-bold uppercase tracking-widest">Online</span>
        </div>
      } />

      {/* Messages */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 space-y-4 scrollbar-hide">
        <div className="flex justify-center mb-2">
          <span className="text-[9px] font-bold text-white/35 uppercase tracking-widest liquid-glass-subtle px-4 py-1.5 rounded-full">
            Today 10:24 AM
          </span>
        </div>

        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`flex gap-3 ${msg.from === "user" ? "flex-row-reverse" : ""} max-w-[88%] ${msg.from === "user" ? "ml-auto" : ""}`}
          >
            {msg.from === "agent" && (
              <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 shadow-[0_0_12px_rgba(37,99,235,0.2)] border border-primary/15 mt-auto">
                <Zap className="w-4 h-4 text-primary" />
              </div>
            )}
            <div>
              <div className={`px-4 py-3 rounded-[20px] text-sm font-medium leading-relaxed ${
                msg.from === "user"
                  ? "bg-primary text-white rounded-tr-[4px] shadow-[0_8px_20px_rgba(37,99,235,0.35)]"
                  : "liquid-glass-subtle border border-white/[0.06] text-white rounded-tl-[4px]"
              }`}>
                {msg.text}
              </div>
              <div className={`flex items-center gap-1 mt-1.5 ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                <span className="text-[9px] text-white/25 font-medium">{msg.time}</span>
                {msg.from === "user" && <CheckCheck className="w-3 h-3 text-primary/60" />}
              </div>
            </div>
          </motion.div>
        ))}

        {/* Typing indicator */}
        <AnimatePresence>
          {agentTyping && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="flex gap-3 items-end"
            >
              <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 border border-primary/15">
                <Zap className="w-4 h-4 text-primary" />
              </div>
              <div className="liquid-glass-subtle border border-white/[0.06] px-4 py-3.5 rounded-[20px] rounded-tl-[4px] flex items-center gap-1">
                {[0, 0.2, 0.4].map((delay) => (
                  <motion.div
                    key={delay}
                    animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay }}
                    className="w-1.5 h-1.5 bg-white/50 rounded-full"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input bar */}
      <div className="px-4 pb-5 pt-3 z-40 border-t border-white/[0.05] bg-background/60 backdrop-blur-xl">
        <div className="flex items-center gap-2.5 liquid-glass-subtle rounded-[24px] p-1.5 border border-white/[0.06]">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && send()}
            type="text"
            placeholder="Type a message..."
            className="flex-1 h-11 bg-transparent pl-4 pr-2 text-white text-sm focus:outline-none font-medium placeholder:text-white/25"
          />
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={send}
            className={`w-11 h-11 rounded-full flex items-center justify-center text-white haptic-tap transition-all ${
              input.trim() ? "bg-primary shadow-[0_0_12px_rgba(37,99,235,0.5)]" : "bg-white/10"
            }`}
          >
            <Send className="w-4.5 h-4.5" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
