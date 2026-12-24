"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import { ExternalLink, Award, Eye } from "lucide-react";
import { PROFILE, type ProofImageItem } from "@/data/profile";

// Dynamically load the certificate lightbox modal only when opened
const CertificateLightbox = dynamic(
  () => import("@/components/ui/CertificateLightbox"),
  { ssr: false }
);

interface ActiveProofState {
  items: ProofImageItem[];
  title: string;
}

export default function Certifications() {
  const [activeProof, setActiveProof] = useState<ActiveProofState | null>(null);

  const handleOpenProof = (items: ProofImageItem[], title: string) => {
    setActiveProof({ items, title });
  };

  const handleCloseProof = () => {
    setActiveProof(null);
  };

  return (
    <section id="certifications" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-crimson-400 mb-2">Credentials &amp; Verification</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-3 tracking-tight">Certifications</h2>
          <div className="w-16 h-1 mx-auto rounded-full bg-gradient-to-r from-crimson-600 via-crimson-500 to-crimson-700" />
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {PROFILE.certifications.map((cert, index) => {
            const isAws = cert.issuer.includes("Amazon") || cert.title.includes("AWS");
            const isJio = cert.issuer.includes("Jio");
            const hasValidCredentialUrl = Boolean(
              cert.credentialUrl && cert.credentialUrl !== "#" && cert.credentialUrl.trim().length > 0
            );
            const hasProofImages = Boolean(cert.proofImages && cert.proofImages.length > 0);

            return (
              <AnimatedSection key={cert.title} delay={index * 0.1}>
                <div className="h-full glass rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group border border-white/5 hover:border-crimson-800/40">
                  {/* Subtle top accent gradient */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 ${
                      isAws
                        ? "bg-gradient-to-r from-crimson-600 via-crimson-500 to-amber-500"
                        : "bg-gradient-to-r from-crimson-900 to-crimson-700"
                    }`}
                  />

                  <div>
                    {/* Header: Badge & Status */}
                    <div className="flex items-start justify-between gap-4 mb-5">
                      {/* Institution Badge Placeholder */}
                      <div className="relative">
                        <div
                          className="w-16 h-16 rounded-xl flex flex-col items-center justify-center shadow-lg border border-white/10 relative overflow-hidden"
                          style={{
                            background: isAws
                              ? "linear-gradient(135deg, #232f3e 0%, #131921 50%, #c1121f 100%)"
                              : "linear-gradient(135deg, #1b1b22 0%, #0d0d12 100%)",
                          }}
                        >
                          <span className="text-[11px] font-black text-amber-400 tracking-wider font-mono">
                            {isAws ? "AWS" : isJio ? "JIO" : "CERT"}
                          </span>
                          <Award className="text-crimson-400 mt-0.5" size={18} />
                        </div>
                      </div>

                      {/* Status chip */}
                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                          cert.dateOrStatus.toLowerCase().includes("completed")
                            ? "bg-crimson-950/70 text-crimson-300 border-crimson-700/60"
                            : "bg-surface-900 text-slate-400 border-white/10"
                        }`}
                      >
                        {cert.badge}
                      </span>
                    </div>

                    {/* Title & Issuer */}
                    <h3 className="text-lg font-bold text-slate-100 group-hover:text-crimson-300 transition-colors leading-snug mb-1">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono mb-2">{cert.issuer}</p>

                    {/* Timeline & Credentials / Badge IDs */}
                    <div className="space-y-1 mb-6 text-xs text-slate-400">
                      <p>
                        Status: <span className="text-slate-200 font-medium">{cert.dateOrStatus}</span>
                      </p>
                      {cert.credentialId && (
                        <p className="font-mono text-[11px] text-slate-400">
                          {cert.badgeId ? "Certificate ID" : "Credential ID"}:{" "}
                          <span className="text-crimson-400 font-semibold">{cert.credentialId}</span>
                        </p>
                      )}
                      {cert.badgeId && (
                        <p className="font-mono text-[11px] text-slate-400">
                          Badge ID:{" "}
                          <span className="text-crimson-400 font-semibold">{cert.badgeId}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Actions / Verification */}
                  {hasValidCredentialUrl ? (
                    <div>
                      <Button
                        href={cert.credentialUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="outline"
                        size="sm"
                        className="w-full justify-center text-xs border-white/10 hover:border-crimson-700/60 hover:bg-crimson-950/30 text-slate-300 min-h-[40px]"
                      >
                        <ExternalLink size={13} />
                        View credential
                      </Button>
                    </div>
                  ) : hasProofImages ? (
                    <div>
                      <Button
                        type="button"
                        onClick={() => handleOpenProof(cert.proofImages!, cert.title)}
                        variant="outline"
                        size="sm"
                        className="w-full justify-center text-xs border-white/10 hover:border-crimson-700/60 hover:bg-crimson-950/30 text-slate-300 min-h-[40px]"
                      >
                        <Eye size={13} />
                        View certificate
                      </Button>
                    </div>
                  ) : (
                    <div className="pt-2 border-t border-white/5">
                      {(cert.dateOrStatus.toLowerCase().includes("expected") ||
                        cert.dateOrStatus.toLowerCase().includes("preparation")) && (
                        <p className="text-[11px] font-mono text-slate-500">
                          Official credential issued upon exam completion
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>

      {/* Accessible Dynamic Lightbox Modal (loaded via next/dynamic only when opened) */}
      {activeProof && (
        <CertificateLightbox
          isOpen={Boolean(activeProof)}
          onClose={handleCloseProof}
          items={activeProof.items}
          title={activeProof.title}
        />
      )}
    </section>
  );
}
