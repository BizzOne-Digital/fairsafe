import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";

export const metadata = {
  title: "FACS for Film & TV – FAIRSAFE First Aid & Craft Services",
  description:
    "Professional on-set first aid and craft services (FACS) for film, television, commercials, and independent productions across Metro Vancouver.",
};

const pricing = [
  { item: "Fresh strawberries", price: "$10 per case" },
  { item: "Fresh blackberries", price: "$8 per case" },
  { item: "Other seasonal fruits", price: "Discounted wholesale prices" },
];

const equipment = [
  "Certified on-set first aid attendants and medical equipment",
  "Commercial-grade BUNN coffee brewer",
  "Three insulated coffee airpots",
  "Water dispenser and hot water kettle",
  "Professional tiered snack displays and serving baskets",
  "Two air fryers and an Instant Pot",
  "Extensive food preparation and serving equipment",
  "Fully equipped non-truck craft services setup",
];

const photos = [
  { src: "/film/facs-on-set-setup.webp", alt: "FAIRSAFE craft services table and first aid bag on a film set", wide: true },
  { src: "/film/facs-radio.webp", alt: "FAIRSAFE card and a production radio labelled FACS" },
  { src: "/film/facs-business-card.webp", alt: "FAIRSAFE on-site first aid card in front of a craft services table" },
  { src: "/film/facs-sliders-snacks.webp", alt: "Sliders, nachos, eggs and snacks served to the crew", wide: true },
  { src: "/film/facs-coffee-station.webp", alt: "Coffee and snack station set up in a tent at night", wide: true },
];

const heading = {
  fontFamily: "'Bebas Neue',sans-serif",
  fontSize: "clamp(2.2rem,4vw,3.4rem)",
  letterSpacing: "0.02em",
  lineHeight: 1.05,
  marginBottom: 22,
};

const body = {
  color: "rgba(26,10,46,0.7)",
  lineHeight: 1.85,
  fontSize: "1rem",
  marginBottom: 20,
};

const split = {
  maxWidth: 1280,
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(min(300px,100%),1fr))",
  gap: 64,
  alignItems: "center",
};

const primaryButton = {
  background: "#7C3AED",
  color: "white",
  padding: "15px 32px",
  borderRadius: 8,
  fontWeight: 700,
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
};

export default function FilmCraftServicesPage() {
  return (
    <>
      <style>{`
        .facs-photos {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 340px;
          gap: 14px;
        }
        .facs-photo { position: relative; border-radius: 12px; overflow: hidden; }
        .facs-photo-wide { grid-column: span 2; }
        @media (max-width: 900px) {
          .facs-photos { grid-template-columns: 1fr 1fr; grid-auto-rows: 280px; }
        }
      `}</style>

      {/* ── HERO ── */}
      <section style={{ background: "#FFFFFF", padding: "130px 5% 90px" }}>
        <div style={split}>
          <div>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.13em", color: "#6B6080", textTransform: "uppercase", lineHeight: 1.6, marginBottom: 14 }}>
              Film · Television · Commercials · Independent Productions
            </div>
            <h1 style={{ ...heading, fontSize: "clamp(3rem,6vw,5rem)", lineHeight: 0.95 }}>
              FILM FIRST AID &<br />
              <span style={{ color: "#7C3AED" }}>CRAFT SERVICES</span>
            </h1>
            <p style={body}>
              From early morning call times to late-night wraps, FAIRSAFE provides professional on-set First Aid and Craft Services (FACS), keeping your cast and crew safe, energized, and well looked after throughout production.
            </p>
            <p style={{ ...body, marginBottom: 34 }}>
              Our fully equipped non-truck setup allows us to deliver exceptional craft services while keeping production costs low. Whether you&apos;re working on an independent film, a commercial, or a full-length feature, we understand the importance of making every dollar count.
            </p>
            <Link href="/contact" style={primaryButton}>
              Get a Quote <ArrowRight size={16} />
            </Link>
          </div>
          <div style={{ position: "relative", height: 480, borderRadius: 12, overflow: "hidden" }}>
            <Image src="/film/facs-first-aid-on-set.webp" alt="FAIRSAFE first aid kits on a film set with crew filming behind" fill priority sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* ── THE FAIRSAFE ADVANTAGE ── */}
      <section style={{ background: "#F8F5FF", padding: "90px 5%" }}>
        <div style={split}>
          <div style={{ position: "relative", height: 540, borderRadius: 12, overflow: "hidden" }}>
            <Image src="/film/facs-fresh-fruit.webp" alt="Fresh strawberries, dragon fruit and melon prepared for the crew" fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </div>
          <div>
            <h2 style={heading}>
              THE FAIRSAFE <span style={{ color: "#7C3AED" }}>ADVANTAGE</span>
            </h2>
            <p style={{ ...body, marginBottom: 28 }}>
              Through family connections within the wholesale produce distribution industry, we have access to significantly discounted fresh produce, including distributor overstock. These savings are passed directly on to your production while helping reduce unnecessary food waste.
            </p>
            <p style={{ fontWeight: 700, marginBottom: 6 }}>Examples of pricing we&apos;ve been able to secure include:</p>
            <ul style={{ listStyle: "none", padding: 0, marginBottom: 16 }}>
              {pricing.map((p) => (
                <li key={p.item} style={{ display: "flex", justifyContent: "space-between", gap: 20, padding: "14px 0", borderBottom: "1px solid rgba(124,58,237,0.2)" }}>
                  <span>{p.item}</span>
                  <span style={{ color: "#7C3AED", fontWeight: 700, textAlign: "right" }}>{p.price}</span>
                </li>
              ))}
            </ul>
            <p style={{ fontSize: "0.85rem", color: "#6B6080" }}>Pricing is subject to market conditions and availability.</p>
          </div>
        </div>
      </section>

      {/* ── EQUIPMENT & SETUP ── */}
      <section style={{ background: "#FFFFFF", padding: "90px 5%" }}>
        <div style={split}>
          <div>
            <h2 style={heading}>
              OUR EQUIPMENT <span style={{ color: "#7C3AED" }}>& SETUP</span>
            </h2>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 16 }}>
              {equipment.map((e) => (
                <li key={e} style={{ display: "flex", alignItems: "flex-start", gap: 12, color: "rgba(26,10,46,0.75)", lineHeight: 1.5 }}>
                  <CheckCircle size={18} color="#7C3AED" style={{ flexShrink: 0, marginTop: 3 }} /> {e}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ position: "relative", height: 540, borderRadius: 12, overflow: "hidden" }}>
            <Image src="/film/facs-snack-display.webp" alt="Tiered snack display, coffee brewer and FAIRSAFE first aid bag" fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "center 70%" }} />
          </div>
        </div>
      </section>

      {/* ── ON-SET PHOTOS ── */}
      <section style={{ background: "#F8F5FF", padding: "90px 5%" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <h2 style={{ ...heading, marginBottom: 32 }}>
            FACS <span style={{ color: "#7C3AED" }}>ON SET</span>
          </h2>
          <div className="facs-photos">
            {photos.map((p) => (
              <div key={p.src} className={`facs-photo${p.wide ? " facs-photo-wide" : ""}`}>
                <Image src={p.src} alt={p.alt} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE THAT CREWS REMEMBER ── */}
      <section style={{ background: "#FFFFFF", padding: "90px 5%" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <h2 style={heading}>
            SERVICE THAT <span style={{ color: "#7C3AED" }}>CREWS REMEMBER</span>
          </h2>
          <p style={body}>
            On our most recent film production, numerous crew members personally expressed their appreciation for the quality of service, generous portions, abundant snack selection, and attention to detail, with producers also recognizing our efforts.
          </p>
          <p style={{ ...body, marginBottom: 0 }}>
            As FAIRSAFE grows, we are committed to training every member of our team to deliver that same standard of care, generosity, and professionalism on every set.
          </p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "linear-gradient(135deg,#7C3AED,#4C1D95)", padding: "90px 5%", textAlign: "center", color: "white" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={heading}>THAT&apos;S THE FAIRSAFE WAY</h2>
          <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "1.05rem", lineHeight: 1.75, marginBottom: 36 }}>
            We work hard to keep your crew happy, your set safe, and your production within budget.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" style={{ ...primaryButton, background: "white", color: "#7C3AED" }}>Get a Free Quote</Link>
            <a href="tel:6043788311" style={{ ...primaryButton, background: "transparent", border: "2px solid rgba(255,255,255,0.5)", padding: "13px 30px" }}>
              <Phone size={16} /> (604) 378-8311
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
