"use client";

const NAVY = "#0a1628";
const GOLD = "#c9a84c";

/* ─── Service cards data ─── */
const SERVICES = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="5" width="22" height="18" rx="3" stroke={GOLD} strokeWidth="1.3" />
        <path d="M3 11h22" stroke={GOLD} strokeWidth="1.3" />
        <path d="M9 16h4" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M9 19h7" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
    title: "Tax Advisory",
    desc: "Strategic tax planning for individuals, corporates, and NRIs with maximum savings.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="11" stroke={GOLD} strokeWidth="1.3" />
        <path d="M14 8v6l4 3" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Audit & Assurance",
    desc: "Statutory, internal, and concurrent audits with thorough compliance review.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M6 22V12l8-6 8 6v10" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11 22v-6h6v6" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
      </svg>
    ),
    title: "Business Registration",
    desc: "Company incorporation, LLP formation, GST & MSME registration made seamless.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 22l6-8 4 4 6-8 4 5" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="10" cy="14" r="1.5" fill={GOLD} opacity="0.5" />
        <circle cx="14" cy="18" r="1.5" fill={GOLD} opacity="0.5" />
        <circle cx="20" cy="10" r="1.5" fill={GOLD} opacity="0.5" />
      </svg>
    ),
    title: "Financial Planning",
    desc: "Wealth management, investment advisory, and retirement planning tailored to you.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="3" width="20" height="22" rx="3" stroke={GOLD} strokeWidth="1.3" />
        <path d="M9 9h10" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M9 13h7" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
        <path d="M9 17h10" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M9 21h5" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
      </svg>
    ),
    title: "GST Compliance",
    desc: "End-to-end GST filing, reconciliation, refund claims, and advisory services.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3v22" stroke={GOLD} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M10 7c0-2 8-2 8 0s-8 4-8 2" stroke={GOLD} strokeWidth="1.3" />
        <path d="M10 19c0 2 8 2 8 0s-8-4-8-2" stroke={GOLD} strokeWidth="1.3" opacity="0.6" />
      </svg>
    ),
    title: "Payroll & Compliance",
    desc: "PF, ESI, TDS, professional tax — complete payroll management under one roof.",
  },
];

/* ─── Stats ─── */
const STATS = [
  { value: "15+", label: "Years Experience" },
  { value: "500+", label: "Clients Served" },
  { value: "₹200Cr+", label: "Tax Saved" },
  { value: "99.8%", label: "Compliance Rate" },
];

/* ─── Testimonials ─── */
const TESTIMONIALS = [
  {
    quote:
      "Agarwal & Associates transformed our entire financial operations. Their attention to detail is unmatched.",
    name: "Rajesh Mehta",
    role: "MD, Mehta Industries Pvt. Ltd.",
  },
  {
    quote:
      "The team saved us ₹45 lakhs in our first year through strategic tax planning. Highly recommend.",
    name: "Priya Sharma",
    role: "CEO, NexGen Technologies",
  },
  {
    quote:
      "Professional, responsive, and incredibly thorough. They handle our audits with zero stress on our end.",
    name: "Vikram Patel",
    role: "CFO, Patel Group of Companies",
  },
];

/* ─── Shared styles ─── */
const sectionBase: React.CSSProperties = {
  position: "relative",
  zIndex: 1,
  padding: "clamp(60px, 12vw, 140px) clamp(20px, 6vw, 80px)",
};

const sectionTitle: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontSize: "clamp(1.6rem, 3.5vw, 3rem)",
  fontWeight: 800,
  color: "#fff",
  letterSpacing: "-0.03em",
  lineHeight: 1.15,
  marginBottom: 12,
};

const sectionSub: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontSize: "clamp(0.85rem, 1.6vw, 1rem)",
  color: "rgba(255,255,255,0.4)",
  letterSpacing: "0.02em",
  lineHeight: 1.7,
  maxWidth: 520,
};

const goldLine: React.CSSProperties = {
  width: 40,
  height: 2,
  background: `linear-gradient(90deg, ${GOLD}, transparent)`,
  marginBottom: 20,
  opacity: 0.6,
};

export default function Sections() {
  return (
    <>
      {/* ═══════════ SERVICES ═══════════ */}
      <section
        id="services"
        style={{
          ...sectionBase,
          background:
            "linear-gradient(to bottom, rgba(10,22,40,0.3) 0%, rgba(10,22,40,0.85) 30%, rgba(10,22,40,0.95) 100%)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={goldLine} />
          <p
            style={{
              ...sectionSub,
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: GOLD,
              marginBottom: 8,
              opacity: 0.7,
            }}
          >
            What we do
          </p>
          <h2 style={sectionTitle}>
            Comprehensive Financial{" "}
            <span style={{ color: GOLD }}>Services</span>
          </h2>
          <p style={{ ...sectionSub, marginBottom: 52 }}>
            From audits to advisory, we cover every financial need your business
            demands — with precision and care.
          </p>

          {/* Service grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))",
              gap: 20,
            }}
          >
            {SERVICES.map((s, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 16,
                  padding: "clamp(24px, 4vw, 36px)",
                  transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.borderColor = `${GOLD}22`;
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: `${GOLD}0a`,
                    border: `1px solid ${GOLD}15`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                  }}
                >
                  {s.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    color: "#fff",
                    marginBottom: 8,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.4)",
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ STATS ═══════════ */}
      <section
        id="about"
        style={{
          ...sectionBase,
          background: "rgba(10, 22, 40, 0.95)",
          padding: "clamp(50px, 10vw, 100px) clamp(20px, 6vw, 80px)",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "clamp(24px, 4vw, 48px)",
            textAlign: "center",
          }}
        >
          {STATS.map((s, i) => (
            <div key={i}>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(2rem, 5vw, 3.2rem)",
                  fontWeight: 800,
                  color: GOLD,
                  margin: 0,
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                }}
              >
                {s.value}
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.78rem",
                  fontWeight: 400,
                  color: "rgba(255,255,255,0.35)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginTop: 8,
                }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section
        id="testimonials"
        style={{
          ...sectionBase,
          background:
            "linear-gradient(to bottom, rgba(10,22,40,0.95), rgba(10,22,40,0.98))",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={goldLine} />
          <p
            style={{
              ...sectionSub,
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: GOLD,
              marginBottom: 8,
              opacity: 0.7,
            }}
          >
            Testimonials
          </p>
          <h2 style={{ ...sectionTitle, marginBottom: 52 }}>
            Trusted by <span style={{ color: GOLD }}>500+</span> Businesses
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(320px, 100%), 1fr))",
              gap: 20,
            }}
          >
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 16,
                  padding: "clamp(28px, 4vw, 40px)",
                }}
              >
                {/* Quote mark */}
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  style={{ marginBottom: 16, opacity: 0.3 }}
                >
                  <path
                    d="M3 12.5C3 8.36 6.36 5 10.5 5v2c-3.04 0-5.5 2.46-5.5 5.5H9v6H3v-6zm11 0C14 8.36 17.36 5 21.5 5v2c-3.04 0-5.5 2.46-5.5 5.5H20v6h-6v-6z"
                    fill={GOLD}
                  />
                </svg>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.95rem",
                    color: "rgba(255,255,255,0.6)",
                    lineHeight: 1.7,
                    marginBottom: 24,
                    fontStyle: "italic",
                  }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.88rem",
                      fontWeight: 600,
                      color: "#fff",
                      margin: 0,
                    }}
                  >
                    {t.name}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.75rem",
                      color: "rgba(255,255,255,0.3)",
                      margin: 0,
                      marginTop: 2,
                    }}
                  >
                    {t.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA BANNER ═══════════ */}
      <section
        id="contact"
        style={{
          ...sectionBase,
          background: "rgba(10, 22, 40, 0.98)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <div style={{ ...goldLine, margin: "0 auto 20px" }} />
          <h2 style={{ ...sectionTitle, marginBottom: 16 }}>
            Ready to Take Control of{" "}
            <span style={{ color: GOLD }}>Your Finances?</span>
          </h2>
          <p style={{ ...sectionSub, margin: "0 auto 40px", maxWidth: 480 }}>
            Schedule a free 30-minute consultation. No obligations, no jargon — just
            clear financial guidance.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="tel:+919876543210"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.9rem",
                fontWeight: 700,
                color: NAVY,
                background: GOLD,
                padding: "16px 40px",
                borderRadius: 60,
                textDecoration: "none",
                letterSpacing: "0.03em",
                transition: "all 0.3s ease",
                boxShadow: `0 4px 24px ${GOLD}44`,
              }}
            >
              Call Now →
            </a>
            <a
              href="mailto:info@agarwalca.in"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.9rem",
                fontWeight: 600,
                color: "rgba(255,255,255,0.7)",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                padding: "16px 40px",
                borderRadius: 60,
                textDecoration: "none",
                letterSpacing: "0.03em",
                transition: "all 0.3s ease",
              }}
            >
              Email Us
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer
        style={{
          position: "relative",
          zIndex: 1,
          background: NAVY,
          borderTop: "1px solid rgba(255,255,255,0.05)",
          padding: "clamp(40px, 8vw, 80px) clamp(20px, 6vw, 80px) clamp(20px, 4vw, 40px)",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "clamp(32px, 5vw, 60px)",
            marginBottom: "clamp(40px, 6vw, 60px)",
          }}
        >
          {/* Brand col */}
          <div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.05rem",
                fontWeight: 700,
                color: "#fff",
                marginBottom: 4,
              }}
            >
              Agarwal & Associates
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.65rem",
                fontWeight: 400,
                color: GOLD,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                opacity: 0.7,
                marginBottom: 16,
              }}
            >
              Chartered Accountants
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.82rem",
                color: "rgba(255,255,255,0.3)",
                lineHeight: 1.7,
              }}
            >
              Precision in every number.
              <br />
              Trust in every relationship.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p style={footerHeading}>Quick Links</p>
            {["Services", "About Us", "Testimonials", "Contact"].map((l) => (
              <a key={l} href="#" style={footerLink}>
                {l}
              </a>
            ))}
          </div>

          {/* Services */}
          <div>
            <p style={footerHeading}>Services</p>
            {["Tax Advisory", "Audit & Assurance", "GST Compliance", "Business Registration"].map(
              (l) => (
                <a key={l} href="#" style={footerLink}>
                  {l}
                </a>
              )
            )}
          </div>

          {/* Contact */}
          <div>
            <p style={footerHeading}>Contact</p>
            <p style={{ ...footerLink, cursor: "default" }}>
              📍 Banjara Hills, Hyderabad
            </p>
            <p style={{ ...footerLink, cursor: "default" }}>
              📞 +91 98765 43210
            </p>
            <p style={{ ...footerLink, cursor: "default" }}>
              ✉️ info@agarwalca.in
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.05)",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.72rem",
              color: "rgba(255,255,255,0.2)",
              margin: 0,
            }}
          >
            © 2026 Agarwal & Associates. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy", "Terms", "Sitemap"].map((l) => (
              <a
                key={l}
                href="#"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.72rem",
                  color: "rgba(255,255,255,0.2)",
                  textDecoration: "none",
                }}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}

/* ─── Footer helper styles ─── */
const footerHeading: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontSize: "0.72rem",
  fontWeight: 600,
  color: "rgba(255,255,255,0.5)",
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  marginBottom: 16,
};

const footerLink: React.CSSProperties = {
  display: "block",
  fontFamily: "'Inter', sans-serif",
  fontSize: "0.84rem",
  color: "rgba(255,255,255,0.3)",
  textDecoration: "none",
  marginBottom: 10,
  transition: "color 0.2s ease",
};
