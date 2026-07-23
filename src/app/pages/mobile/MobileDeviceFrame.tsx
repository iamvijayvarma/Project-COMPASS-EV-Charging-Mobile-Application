import { useLocation, useOutlet } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import * as React from "react";
import { AmbientParticles } from "../../components/ui/premium-fx";
import { Toaster } from "sonner";

export function MobileDeviceFrame() {
  const location = useLocation();
  const element = useOutlet();

  /*
   * Animate only on top-level section changes (/ → /login → /app).
   * Tab switches within /app/* share the same sectionKey so they skip
   * this animation entirely — MobileLayout handles those transitions
   * instantly via CSS visibility toggling (true keep-alive).
   */
  const sectionKey = "/" + location.pathname.split("/")[1];

  return (
    <div className="flex justify-center items-center h-[100dvh] w-screen bg-black/95 p-0 md:p-8 overflow-hidden relative">
      {/* Phone Mockup */}
      <div className="relative w-full h-full md:max-h-[852px] md:w-[393px] bg-background md:rounded-[55px] overflow-hidden md:border-[8px] border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.9)] flex flex-col">

        {/* Dynamic Island */}
        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[35px] bg-black rounded-b-[22px] z-50 shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
          <div className="absolute right-5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#1a1a1a] border border-white/5" />
        </div>

        {/* Status Bar */}
        <div className="hidden md:flex absolute top-0 left-0 right-0 h-[44px] items-center justify-between px-8 z-40 pt-1 pointer-events-none">
          <span className="text-white/60 text-[11px] font-semibold tracking-tight">9:41</span>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-3 fill-white/60" viewBox="0 0 17 12">
              <rect x="0"    y="3"   width="3" height="9"    rx="0.5"/>
              <rect x="4.5"  y="2"   width="3" height="10"   rx="0.5"/>
              <rect x="9"    y="0"   width="3" height="12"   rx="0.5"/>
              <rect x="13.5" y="1.5" width="3" height="10.5" rx="0.5"/>
            </svg>
            <svg className="w-4 h-3 fill-white/60" viewBox="0 0 16 12">
              <path d="M8 1.5C10.5 1.5 12.7 2.6 14.2 4.3L15.5 3C13.6 1.1 11 0 8 0C5 0 2.4 1.1 0.5 3L1.8 4.3C3.3 2.6 5.5 1.5 8 1.5Z"/>
              <path d="M8 4.5C9.8 4.5 11.4 5.2 12.6 6.4L13.9 5.1C12.3 3.6 10.3 2.7 8 2.7C5.7 2.7 3.7 3.6 2.1 5.1L3.4 6.4C4.6 5.2 6.2 4.5 8 4.5Z"/>
              <circle cx="8" cy="10" r="2"/>
            </svg>
            <div className="flex items-center gap-0.5">
              <div className="w-6 h-3 border border-white/40 rounded-[2px] flex items-center p-0.5">
                <div className="h-full bg-white/80 rounded-[1px]" style={{ width: "75%" }} />
              </div>
              <div className="w-0.5 h-1.5 bg-white/40 rounded-r-sm" />
            </div>
          </div>
        </div>

        <AmbientParticles />

        {/* Content area */}
        <div className="flex-1 relative z-10 w-full h-full overflow-hidden">
          {/*
           * Concurrent AnimatePresence (no mode="wait") — entering and
           * exiting screens crossfade simultaneously so there is zero
           * blocking delay. GPU-only properties (opacity + translateY)
           * keep the animation on the compositor thread at 60 fps.
           * filter:blur and scale are removed — both force main-thread
           * style recalculation and are the primary FPS killers on
           * low-end Android.
           */}
          <AnimatePresence initial={false}>
            <motion.div
              key={sectionKey}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{ willChange: "opacity, transform" }}
              className="absolute inset-0 flex flex-col w-full h-full"
            >
              {element}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* In-frame modal layer: portals here stay constrained to the phone canvas. */}
        <div id="mobile-modal-root" className="pointer-events-none absolute inset-0 z-[100]" />
        <div className="mobile-toast-root pointer-events-none absolute inset-0 z-[120]">
          <Toaster
            position="top-center"
            closeButton
            duration={2800}
            toastOptions={{ className: "premium-toast", descriptionClassName: "premium-toast-description" }}
          />
        </div>
      </div>
    </div>
  );
}
