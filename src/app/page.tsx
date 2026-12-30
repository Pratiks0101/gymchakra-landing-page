import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Clock3,
  MapPin,
  QrCode,
} from "lucide-react";
import Image from "next/image";
import BentoCard from "@/components/BentoCard";
import FeatureMarqueeStrip from "@/components/FeatureMarqueeStrip";
import HeroEyebrowBeam from "@/components/HeroEyebrowBeam";
import MotionReveal from "@/components/MotionReveal";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import GymChakraScrollytelling from "@/components/walkthrough/GymChakraScrollytelling";
import GymChakraWalkthrough from "@/components/walkthrough/GymChakraWalkthrough";

const signup = "https://app.gymchakra.co.in/signup";
const login = "https://app.gymchakra.co.in/login";

export default function Home() {
  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav shell" aria-label="Main navigation">
          <a className="brand" href="#" aria-label="GymChakra home">
            <span className="brand-mark"><Image src="/gymchakra-logo.png" alt="" width={36} height={36} priority /></span>
            <span>GymChakra<span className="brand-dot">.</span></span>
          </a>
          <div className="nav-links" aria-label="Section links">
            <a href="#preview" className="is-current">Preview</a>
            <a href="#scrollytelling">Features</a>
            <a href="#workflow">Modes</a>
            <a href="#pricing">Pricing</a>
          </div>
          <div className="nav-actions">
            <a className="nav-secondary-pill nav-login" href={login}>Login</a>
            <a className="button button-small nav-cta-primary" href={signup}>Get started <ArrowUpRight size={14} /></a>
          </div>
        </nav>
        <div className="shell nav-progress-shell">
          <ScrollProgressBar />
        </div>
      </header>

      <section className="hero" id="product">
        <div className="hero-glow" />
        <div className="hero-stage shell">
          <div className="hero-content">
            <HeroEyebrowBeam label="THE OPERATING SYSTEM FOR YOUR GYM" />
            <MotionReveal><h1>More gym.<br /><span>Less admin.</span></h1></MotionReveal>
            <p>Memberships, money and the little things in between. Finally, a calmer way to run your gym.</p>
            <div className="hero-actions">
              <a className="button" href={signup}>Get started <ArrowUpRight size={16} /></a>
              <a className="button button-secondary" href="#preview">Take a look inside <ArrowDownRight size={15} /></a>
            </div>
          </div>
          <a className="hero-scroll-cue" href="#preview" aria-label="Scroll to interactive product preview">
            <span>BUILT FOR THE EVERYDAY</span>
            <span className="hero-scroll-arrow">CLICK HERE TO EXPLORE ↓</span>
          </a>
        </div>
        <MotionReveal>
          <div className="showcase-wrap" id="preview">
            <div className="showcase shell" id="walkthrough">
              <div className="showcase-top"><span><span className="status-dot" /> INTERACTIVE PRODUCT PREVIEW</span><span>GO ON, CLICK AROUND <ArrowDownRight size={14} /></span></div>
              <GymChakraWalkthrough />
              <div className="showcase-bottom"><span>01 / A CLEARER VIEW OF YOUR DAY</span><span>DEMO DATA ONLY · NOTHING IS SAVED</span></div>
            </div>
          </div>
        </MotionReveal>
      </section>

      <FeatureMarqueeStrip />

      <GymChakraScrollytelling />

      <section className="section shell" id="workflow">
        <MotionReveal className="section-heading">
          <div><div className="section-kicker">02 / CHECK-IN &amp; FOLLOW-UP MODES</div><h2>Run the desk.<br /><em>Skip the register.</em></h2></div>
          <p>Two check-in modes and one clear follow-up workflow—so you spend less time chasing entries and unpaid fees.</p>
        </MotionReveal>
        <div className="bento bento-outcomes">
          <BentoCard index={0}>
            <div className="card-topline"><span>01 — LIVE KIOSK QR</span><QrCode size={19} /></div>
            <h3>Stop screenshot sharing at the door.</h3>
            <p>Display a rotating QR code on any tablet or screen. Codes refresh every 10 seconds, and members scan with their phone camera—no app download needed.</p>
            <div className="outcome-meta">Best for staffed front desks</div>
          </BentoCard>
          <BentoCard index={1}>
            <div className="card-topline"><span>02 — STATIC STANDEE + GPS</span><MapPin size={19} /></div>
            <h3>No screen at the entrance? Print once.</h3>
            <p>Place a single printed standee at reception. Each scan checks the member’s location inside your gym before marking attendance.</p>
            <div className="outcome-meta">Zero hardware required</div>
          </BentoCard>
          <BentoCard index={2}>
            <div className="card-topline"><span>03 — RENEWALS &amp; DUES</span><Clock3 size={19} /></div>
            <h3>Collect fees before memberships lapse.</h3>
            <p>Filter expiring members, record UPI or cash payments, and send ready-to-use WhatsApp reminders without copying numbers from a notebook.</p>
            <div className="outcome-meta">Faster monthly collections</div>
          </BentoCard>
        </div>
      </section>

      <section className="migration">
        <MotionReveal>
          <div className="shell migration-inner">
            <div>
              <div className="section-kicker">03 / START MID-MONTH</div>
              <h2>Switch anytime.<br /><em>No gym downtime.</em></h2>
              <p>You don’t need to wait for the 1st of the month. Move active members over during quiet hours and keep daily check-ins running normally.</p>
              <a className="text-link light-link" href="#preview">Try the interactive preview <ArrowDownRight size={15} /></a>
            </div>
            <div className="migration-steps" aria-label="Onboarding steps">
              <div className="migration-step">
                <span className="step-num">01</span>
                <div>
                  <strong>Add active members</strong>
                  <p>Enter current plans, expiry dates, and pending dues as you go.</p>
                </div>
              </div>
              <div className="migration-step">
                <span className="step-num">02</span>
                <div>
                  <strong>Place your entrance QR</strong>
                  <p>Pick a rotating screen kiosk or print a GPS-enabled standee.</p>
                </div>
              </div>
              <div className="migration-step">
                <span className="step-num">03</span>
                <div>
                  <strong>Follow up on renewals</strong>
                  <p>See who expires next and log every payment in one place.</p>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </section>

      <section className="section shell pricing-section" id="pricing">
        <MotionReveal className="section-heading">
          <div><div className="section-kicker">04 / EVERYTHING IN ONE PLACE</div><h2>One tool for the desk.<br /><em>Not three spreadsheets.</em></h2></div>
          <p>Track members, attendance, collections, and renewals from a single workspace on desktop or phone.</p>
        </MotionReveal>
        <MotionReveal className="pricing-card" delay={0.1}>
          <div><span className="pricing-tag"><span className="status-dot" /> GYMCHAKRA</span><h3>Run your front desk<br />in one tab.</h3><p>Manage daily check-ins, payment follow-ups, and member offers without switching apps.</p><a href={login} className="button button-secondary">Log in to view plans <ArrowUpRight size={15} /></a><small>View live plans and pricing after sign in on app.gymchakra.co.in.</small></div>
          <div className="pricing-features"><span>INCLUDED IN THE WORKSPACE</span>{["Member and membership management", "Live rotating QR & static GPS check-in", "Revenue and payment tracking", "Expiry reminders and renewals", "Offers and festival posters", "Daily operations calendar"].map((item) => <div key={item}><Check size={16} /> {item}</div>)}</div>
        </MotionReveal>
      </section>

      <section className="faq-section shell">
        <MotionReveal><div className="section-kicker">05 / FREQUENTLY ASKED</div><h2>Straight answers.<br /><em>No guesswork.</em></h2></MotionReveal>
        <MotionReveal className="faq-list" delay={0.1}>
          <details><summary>Can I start in the middle of a month?<span>+</span></summary><p>Yes. Add members with their existing expiry dates anytime—you do not need to wait for a new billing cycle.</p></details>
          <details><summary>Do members need to download an app to check in?<span>+</span></summary><p>No. Members scan the QR with their phone camera and check in through the browser. The static standee also verifies location at your gym.</p></details>
          <details><summary>Do members need a dedicated scanner or can they share screenshots for check-ins?<span>+</span></summary><p>Live Rotating QR refreshes every 10 seconds with a 5-minute window to stop screenshot sharing, while the Static GPS Standee uses radius verification (50m–200m) for reception setups.</p></details>
          <details><summary>Can floor trainers see monthly revenue, payment splits, or analytics?<span>+</span></summary><p>No, Trainer view hides financials and revenue curves while keeping attendance, footfall, and due follow-ups accessible in one click.</p></details>
          <details><summary>Can I track UPI, cash, and card collections separately without mixing up due clearances?<span>+</span></summary><p>Payment Logs split totals across UPI, cash, and card with Registration, Renewal, and Due Clear with appropriate tag of owner or trainer name, plus receipt previews.</p></details>
          <details><summary>Where do expiring-member reminders and 9:16 festival posters live?<span>+</span></summary><p>Expiring Soon sits right on the dashboard for Remind/Renew actions, and vertical festival templates (9:16) stay ready in the workspace/posters view.</p></details>
          {/* <div className="faq-end"><CircleHelp size={17} /> Ready to check it out live? Sign up at app.gymchakra.co.in.</div> */}
        </MotionReveal>
      </section>
      <section className="final-cta"><div className="shell"><div className="section-kicker">READY TO SWITCH</div><h2>Stop chasing renewals<br /><em>in notebooks and chats.</em></h2><p>Set up your gym, turn on QR check-in, and track every due payment in one place.</p><a href={signup} className="button">Get started <ArrowUpRight size={16} /></a></div></section>
      <footer className="footer shell"><a className="brand" href="#"><span className="brand-mark"><Image src="/gymchakra-logo.png" alt="" width={36} height={36} /></span><span>GymChakra<span className="brand-dot">.</span></span></a><span>MEMBERSHIPS · ATTENDANCE · COLLECTIONS</span><a href={login}>Log in <ArrowUpRight size={14} /></a></footer>
    </main>
  );
}
