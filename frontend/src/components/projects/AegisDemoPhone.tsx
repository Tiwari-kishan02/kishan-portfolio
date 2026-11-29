"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, User, AlertTriangle, CheckCircle2, Loader2, MapPin, Phone } from "lucide-react";

type DemoState = "login" | "home" | "alerting" | "complete";
type EmergencyType = "police" | "ambulance";

const STEPS = [
  { icon: <MapPin size={16} />, label: "Locating you..." },
  { icon: <Shield size={16} />, label: "Finding nearest station..." },
  { icon: <Phone size={16} />, label: "Sending alert..." },
  { icon: <CheckCircle2 size={16} />, label: "Alert Acknowledged" },
];

export default function AegisDemoPhone() {
  const [demoState, setDemoState] = useState<DemoState>("login");
  const [emergency, setEmergency] = useState<EmergencyType>("police");
  const [email, setEmail] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setTimeout(() => {
      setLoggingIn(false);
      setDemoState("home");
    }, 1200);
  };

  const handleEmergency = (type: EmergencyType) => {
    setEmergency(type);
    setDemoState("alerting");
    setCurrentStep(0);
    [0, 1, 2, 3].forEach((step) => {
      setTimeout(() => {
        setCurrentStep(step);
        if (step === 3) setTimeout(() => setDemoState("complete"), 1500);
      }, step * 1400 + 400);
    });
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Demo mode banner */}
      {(demoState === "alerting" || demoState === "complete") && (
        <div className="w-full max-w-xs bg-red-950/90 border border-crimson-600/70 shadow-glow-crimson rounded-xl px-4 py-3 flex items-center gap-2">
          <AlertTriangle size={16} className="text-crimson-400 flex-shrink-0" />
          <p className="text-xs text-red-200 font-semibold">
            Demo mode: no real alert is sent. No location data is transmitted.
          </p>
        </div>
      )}

      {/* Phone container with fluid responsive scaling */}
      <div className="w-full flex justify-center py-2 overflow-hidden">
        <div
          className="phone-frame relative overflow-hidden bg-[#070709] border border-crimson-900/50 shadow-2xl rounded-[36px] max-w-full"
          style={{ width: "min(310px, calc(100vw - 3rem))", height: "min(590px, calc((100vw - 3rem) * 1.9))" }}
        >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-b-2xl z-20" />

        <AnimatePresence mode="wait">
          {/* Login screen */}
          {demoState === "login" && (
            <motion.div
              key="login"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center px-6 bg-gradient-to-b from-[#0a0a0c] via-[#0d090a] to-[#120708]"
            >
              <div className="mb-6 text-center">
                <Shield size={44} className="text-crimson-400 mx-auto mb-2 drop-shadow-[0_0_12px_rgba(229,56,59,0.5)]" />
                <h3 className="text-white text-2xl font-bold tracking-tight">Aegis</h3>
                <p className="text-slate-400 text-xs mt-1">Your safety companion</p>
              </div>
              <form onSubmit={handleLogin} className="w-full space-y-3">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="Enter email..."
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-crimson-500/70"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-crimson-500/70"
                />
                <button
                  type="submit"
                  disabled={loggingIn}
                  className="w-full py-3 rounded-xl bg-crimson-600 hover:bg-crimson-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-glow-crimson"
                >
                  {loggingIn ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    "Sign In"
                  )}
                </button>
              </form>
              <p className="text-[11px] text-slate-500 mt-4">Demo: enter any test credentials</p>
            </motion.div>
          )}

          {/* Home screen */}
          {demoState === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              className="absolute inset-0 flex flex-col bg-gradient-to-b from-[#0a0a0c] to-[#12080a] pt-7"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
                <div>
                  <p className="text-white font-bold text-sm tracking-wide">AEGIS</p>
                  <p className="text-slate-400 text-xs">Armed &amp; Ready</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-crimson-950/60 border border-crimson-800/40 flex items-center justify-center">
                  <User size={14} className="text-crimson-400" />
                </div>
              </div>

              {/* Status Bar */}
              <div className="mx-5 my-4 rounded-xl p-3 bg-black/40 border border-crimson-900/40 flex items-center gap-2 shadow-inner">
                <div className="w-2 h-2 rounded-full bg-crimson-500 animate-pulse" />
                <p className="text-xs text-slate-300">Protection active · GPS ready</p>
              </div>

              {/* Big Emergency Action Buttons */}
              <div className="flex-1 px-5 flex flex-col gap-3 justify-center">
                <p className="text-[11px] font-mono text-crimson-400 text-center uppercase tracking-wider mb-1">
                  Tap to Dispatch
                </p>

                <button
                  onClick={() => handleEmergency("police")}
                  className="w-full py-5 rounded-2xl text-white font-bold text-lg flex items-center justify-center gap-3 transition-transform active:scale-95 bg-gradient-to-r from-red-700 to-crimson-600 shadow-glow-crimson"
                >
                  <span className="text-2xl">🚔</span>
                  <span>Police</span>
                </button>

                <button
                  onClick={() => handleEmergency("ambulance")}
                  className="w-full py-5 rounded-2xl text-white font-bold text-lg flex items-center justify-center gap-3 transition-transform active:scale-95 bg-gradient-to-r from-red-800 to-rose-700 shadow-glow-crimson"
                >
                  <span className="text-2xl">🚑</span>
                  <span>Ambulance</span>
                </button>

                <button className="w-full py-4 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 bg-black/40 border border-yellow-500/30 text-yellow-400 hover:bg-black/60 transition-colors">
                  <span>🚕</span>
                  <span>Book Cab</span>
                </button>
              </div>
              <p className="text-center text-[11px] text-slate-500 pb-5">
                Press emergency button for live dispatch
              </p>
            </motion.div>
          )}

          {/* Alerting screen */}
          {demoState === "alerting" && (
            <motion.div
              key="alerting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col bg-[#070709] pt-7"
            >
              <div className="bg-red-950/90 border-b border-crimson-800/50 px-4 py-2 flex items-center gap-1.5">
                <AlertTriangle size={12} className="text-crimson-400" />
                <p className="text-xs text-red-200 font-semibold">DEMO — No real alert sent</p>
              </div>

              <div className="flex-1 px-5 py-4">
                <p className="text-white font-bold text-center mb-1">
                  {emergency === "police" ? "🚔 Police Alert Triggered" : "🚑 Ambulance Alert Triggered"}
                </p>
                <p className="text-slate-400 text-xs text-center mb-5 font-mono">
                  Dispatch Pipeline Active
                </p>

                {/* Steps */}
                <div className="space-y-3 mb-5">
                  {STEPS.map((step, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-3 p-3 rounded-xl transition-all border ${
                        currentStep >= i
                          ? "bg-crimson-950/40 border-crimson-700/60"
                          : "opacity-30 bg-black/40 border-white/5"
                      }`}
                    >
                      <div className={`flex-shrink-0 ${currentStep >= i ? "text-crimson-400" : "text-slate-600"}`}>
                        {currentStep === i && currentStep < 3 ? (
                          <Loader2 size={16} className="animate-spin text-crimson-400" />
                        ) : currentStep > i ? (
                          <CheckCircle2 size={16} className="text-crimson-400" />
                        ) : (
                          step.icon
                        )}
                      </div>
                      <span className={`text-xs font-medium ${currentStep >= i ? "text-slate-200" : "text-slate-600"}`}>
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Mock Map */}
                <div className="rounded-xl overflow-hidden border border-crimson-900/40 relative" style={{ height: 120 }}>
                  <div className="relative w-full h-full bg-[#0d0d12]">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="absolute left-0 right-0 h-px bg-white/5" style={{ top: `${(i + 1) * 16}%` }} />
                    ))}
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="absolute top-0 bottom-0 w-px bg-white/5" style={{ left: `${(i + 1) * 12}%` }} />
                    ))}

                    {/* User GPS point */}
                    <div className="absolute w-4 h-4 rounded-full bg-crimson-500 shadow-glow-crimson" style={{ bottom: "30%", left: "35%" }}>
                      <div className="absolute inset-0 rounded-full bg-crimson-500/40 animate-ping" />
                    </div>

                    {/* Emergency station marker */}
                    {currentStep >= 1 && (
                      <div className="absolute text-crimson-400 animate-bounce" style={{ top: "20%", right: "25%" }}>
                        <Shield size={16} />
                      </div>
                    )}

                    {/* Telemetry vector */}
                    {currentStep >= 2 && (
                      <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.6 }}>
                        <line x1="38%" y1="70%" x2="75%" y2="22%" stroke="#e5383b" strokeWidth="1.5" strokeDasharray="4 2" />
                      </svg>
                    )}
                  </div>
                </div>

                {currentStep >= 1 && (
                  <p className="text-[11px] text-slate-400 mt-3 text-center font-mono">
                    Target: Vashi Police Station, Sector 17 · ETA: 4m
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {/* Complete screen */}
          {demoState === "complete" && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-[#070709] pt-7 px-6 text-center"
            >
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }}>
                <CheckCircle2 size={52} className="text-crimson-400 mx-auto mb-3 drop-shadow-[0_0_15px_rgba(229,56,59,0.7)]" />
              </motion.div>
              <h3 className="text-white font-bold text-lg mb-1">Dispatch Acknowledged</h3>
              <p className="text-slate-300 text-sm mb-1">Vashi Sector 17 Station En Route</p>
              <p className="text-xs text-crimson-400/80 mb-2 font-mono">Alert ID: #AEGIS-DEMO-991</p>
              <p className="text-xs text-slate-500 mb-6">Simulation completed cleanly.</p>
              <button
                onClick={() => {
                  setDemoState("home");
                  setCurrentStep(-1);
                }}
                className="px-6 py-2.5 rounded-xl border border-crimson-600/70 bg-crimson-950/40 text-crimson-300 text-sm font-semibold hover:bg-crimson-900/40 transition-colors shadow-glow-crimson"
              >
                Back to Safety Screen
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
