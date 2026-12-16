import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ExternalLink, X, Eye } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface CertificationModalData {
  title: string;
  issuer: string;
  year: string;
  imageUrl: string;
  verifyUrl?: string;
  credentialId?: string;
}

const META_BADGE_SRC = '/assets/aistudio/meta-certified-digital-marketing-associate_17ca3241.png';
const COURSERA_CERT_PNG_SRC = '/assets/aistudio/coursera-meta-smm-certificate.png';
const COURSERA_VERIFY_URL = 'https://coursera.org/verify/professional-cert/PXEVQQW8EQVJ';

export default function Certifications() {
  const [activeModal, setActiveModal] = useState<CertificationModalData | null>(null);
  const [badgeImageFailed, setBadgeImageFailed] = useState(false);
  const [courseraImageFailed, setCourseraImageFailed] = useState(false);

  useEffect(() => {
    if (!activeModal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal]);

  return (
    <section
      id="certifications"
      className="max-w-7xl mx-auto px-4 sm:px-8 py-24 scroll-mt-24"
      aria-label="Certifications"
    >
      {/* Section Heading */}
      <div className="mb-14 max-w-2xl">
        <p className="text-xs font-mono uppercase tracking-widest text-accent font-bold mb-3">
          Verified Credentials
        </p>
        <ScrollReveal
          as="h2"
          className="text-5xl md:text-6xl font-heading font-black uppercase tracking-tighter text-balance"
        >
          CERTIFICATIONS
        </ScrollReveal>
        <ScrollReveal as="p" className="text-lg md:text-xl font-medium text-white/75 mt-4 leading-relaxed">
          Platform-backed marketing certifications supporting strategy, paid acquisition, and campaign execution.
        </ScrollReveal>
      </div>

      {/* 2-Column Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {/* 1. Meta Certified Digital Marketing Associate - Meta, 2026 */}
        <article className="brutalist-card p-8 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4 text-xs font-mono uppercase tracking-wider text-white/60 tabular-nums">
              <span>01 · Meta</span>
              <span className="text-accent font-bold">2026</span>
            </div>

            {/* Official Meta Badge Preview */}
            <button
              type="button"
              onClick={() =>
                setActiveModal({
                  title: 'Meta Certified Digital Marketing Associate',
                  issuer: 'Meta',
                  year: '2026',
                  imageUrl: META_BADGE_SRC,
                })
              }
              className="w-full h-56 sm:h-64 bg-[#0A0A0A] brutalist-border border-white/20 hover:border-accent transition-colors flex items-center justify-center p-6 cursor-pointer group focus-visible:outline-2 focus-visible:outline-accent"
              aria-label="Inspect Meta Certified Digital Marketing Associate badge"
            >
              {!badgeImageFailed ? (
                <img
                  src={META_BADGE_SRC}
                  alt="Meta Certified Digital Marketing Associate official badge"
                  referrerPolicy="no-referrer"
                  onError={() => setBadgeImageFailed(true)}
                  className="h-44 w-44 object-contain transition-transform duration-200 group-hover:scale-105"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 text-center">
                  <Award className="w-12 h-12 text-accent" />
                  <span className="font-heading font-black text-sm uppercase tracking-wider text-white">
                    Meta Certified
                  </span>
                </div>
              )}
            </button>

            <div className="space-y-3">
              <h3 className="text-2xl font-heading font-black uppercase tracking-tight leading-snug text-white">
                Meta Certified Digital Marketing Associate
              </h3>
              <p className="text-sm font-medium text-white/70 leading-relaxed">
                Official Meta certification validating end-to-end proficiency across Meta Ads Manager, audience strategy, campaign objectives, and performance measurement.
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-white/15 flex items-center justify-between gap-3">
            <span className="text-xs font-mono text-white/60 uppercase tracking-wider">
              Meta · <span className="tabular-nums">2026</span>
            </span>
            <button
              type="button"
              onClick={() =>
                setActiveModal({
                  title: 'Meta Certified Digital Marketing Associate',
                  issuer: 'Meta',
                  year: '2026',
                  imageUrl: META_BADGE_SRC,
                })
              }
              className="px-4 py-2 bg-bg hover:bg-accent text-white brutalist-border text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Eye className="w-3.5 h-3.5" /> View Badge
            </button>
          </div>
        </article>

        {/* 2. Meta Social Media Marketing Professional Certificate - Coursera, 2026 */}
        <article className="brutalist-card p-8 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4 text-xs font-mono uppercase tracking-wider text-white/60 tabular-nums">
              <span>02 · Coursera</span>
              <span className="text-accent font-bold">2026</span>
            </div>

            {/* Coursera Certificate PNG Preview */}
            <button
              type="button"
              onClick={() =>
                setActiveModal({
                  title: 'Meta Social Media Marketing Professional Certificate',
                  issuer: 'Meta via Coursera',
                  year: 'Dec 12, 2026',
                  imageUrl: COURSERA_CERT_PNG_SRC,
                  verifyUrl: COURSERA_VERIFY_URL,
                  credentialId: 'PXEVQQW8EQVJ',
                })
              }
              className="w-full h-56 sm:h-64 bg-[#0A0A0A] brutalist-border border-white/20 hover:border-accent transition-colors flex items-center justify-center p-3 overflow-hidden cursor-pointer group focus-visible:outline-2 focus-visible:outline-accent"
              aria-label="Inspect Meta Social Media Marketing Professional Certificate"
            >
              {!courseraImageFailed ? (
                <img
                  src={COURSERA_CERT_PNG_SRC}
                  alt="Meta Social Media Marketing Professional Certificate issued by Meta via Coursera to Vivek Mukesh Jha"
                  referrerPolicy="no-referrer"
                  onError={() => setCourseraImageFailed(true)}
                  className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 text-center">
                  <Award className="w-12 h-12 text-accent" />
                  <span className="font-heading font-black text-sm uppercase tracking-wider text-white">
                    Meta × Coursera Certificate
                  </span>
                </div>
              )}
            </button>

            <div className="space-y-3">
              <h3 className="text-2xl font-heading font-black uppercase tracking-tight leading-snug text-white">
                Meta Social Media Marketing Professional Certificate
              </h3>
              <p className="text-sm font-medium text-white/70 leading-relaxed">
                Completed 6-course specialization covering social presence, content management, Meta Ads Manager campaigns, optimization, and capstone portfolio execution.
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                setActiveModal({
                  title: 'Meta Social Media Marketing Professional Certificate',
                  issuer: 'Meta via Coursera',
                  year: 'Dec 12, 2026',
                  imageUrl: COURSERA_CERT_PNG_SRC,
                  verifyUrl: COURSERA_VERIFY_URL,
                  credentialId: 'PXEVQQW8EQVJ',
                })
              }
              className="px-4 py-2 bg-bg hover:bg-accent text-white brutalist-border text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Eye className="w-3.5 h-3.5" /> View Certificate
            </button>
            <a
              href={COURSERA_VERIFY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono uppercase tracking-wider text-white/75 hover:text-accent inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              Verify <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </article>
      </div>

      {/* Image Lightbox Modal */}
      <AnimatePresence>
        {activeModal && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <div
              className="absolute inset-0"
              onClick={() => setActiveModal(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 w-full max-w-5xl max-h-[92vh] bg-[#0A0A0A] brutalist-border border-white flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 p-4 sm:p-5 border-b border-white/20 bg-[#111111]">
                <div className="min-w-0">
                  <h3
                    id="cert-modal-title"
                    className="font-heading font-black text-lg sm:text-xl uppercase tracking-tight text-white truncate"
                  >
                    {activeModal.title}
                  </h3>
                  <p className="text-xs font-mono text-white/65 uppercase tracking-wider mt-1 tabular-nums">
                    {activeModal.issuer} · {activeModal.year}
                    {activeModal.credentialId ? ` · ID ${activeModal.credentialId}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {activeModal.verifyUrl && (
                    <a
                      href={activeModal.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 bg-bg hover:bg-accent text-white brutalist-border text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      Verify <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    aria-label="Close certificate preview"
                    className="p-2 bg-accent text-white hover:bg-white hover:text-bg brutalist-border transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body - PNG Image Display */}
              <div className="flex-1 overflow-auto p-4 sm:p-8 bg-[#0A0A0A] flex items-center justify-center">
                <img
                  src={activeModal.imageUrl}
                  alt={activeModal.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[76vh] w-auto max-w-full object-contain brutalist-border border-white/15"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
