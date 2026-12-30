"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  CircleAlert,
  Clock3,
  Image as ImageIcon,
  IndianRupee,
  KeyRound,
  Layers,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  Moon,
  MoreHorizontal,
  QrCode,
  Receipt,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import {
  calendarSnapshots,
  demoWorkspaceProfile,
  expiringMembers,
  festivalPosterTemplates,
  kpis,
  membershipPlans,
  registeredMembers,
  revenueCurve,
  type RegisteredMember,
  type WalkthroughTab,
} from "@/data/mockWalkthrough";

const tabs: { id: WalkthroughTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "members", label: "Members", icon: Users },
  { id: "plans", label: "Plans", icon: Layers },
  { id: "posters", label: "Posters", icon: Sparkles },
  { id: "settings", label: "Settings", icon: Settings2 },
];

const planFilters: ("All" | RegisteredMember["plan"])[] = [
  "All",
  "Monthly",
  "Quarterly",
  "Half yearly",
  "Annual",
];

const emptySnapshot = { checkIns: [], payments: [] };
const currency = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
const chartPoints = revenueCurve.map((point, index) => ({
  x: index * (500 / (revenueCurve.length - 1)),
  y: 145 - (point.value / 60) * 145,
}));
const chartLine = chartPoints.slice(1).reduce((path, point, index) => {
  const previous = chartPoints[index];
  const middle = (previous.x + point.x) / 2;
  return `${path} C${middle} ${previous.y} ${middle} ${point.y} ${point.x} ${point.y}`;
}, `M${chartPoints[0].x} ${chartPoints[0].y}`);

function Calendar({ day, onDay }: { day: number; onDay: (day: number) => void }) {
  const cells = [null, null, ...Array.from({ length: 31 }, (_, index) => index + 1), null, null];
  return (
    <div className="calendar">
      <div className="calendar-title">
        <span>December 2026</span>
        <ChevronDown size={13} />
      </div>
      <div className="calendar-grid weekdays">
        {["S", "M", "T", "W", "T", "F", "S"].map((value, i) => (
          <span key={i}>{value}</span>
        ))}
      </div>
      <div className="calendar-grid">
        {cells.map((date, index) =>
          date ? (
            <button
              type="button"
              key={index}
              className={date === day ? "active" : ""}
              aria-label={`December ${date}, 2026`}
              aria-pressed={date === day}
              onClick={() => onDay(date)}
            >
              {date}
            </button>
          ) : (
            <span key={index} />
          ),
        )}
      </div>
    </div>
  );
}

function Dashboard({
  day,
  setDay,
  notify,
}: {
  day: number;
  setDay: (day: number) => void;
  notify: (message: string) => void;
}) {
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [reminded, setReminded] = useState<string[]>([]);
  const [renewed, setRenewed] = useState<string[]>([]);
  const snapshot = calendarSnapshots[day] ?? emptySnapshot;
  const total = snapshot.payments.reduce((sum, payment) => sum + payment.amount, 0);
  const icons = { members: Users, revenue: IndianRupee, turnout: UserCheck, dues: CircleAlert };

  const filteredExpiring = expiringMembers.filter((member) =>
    member.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <div className="demo-page-heading">
        <div>
          <div className="demo-eyebrow">YOUR GYM AT A GLANCE</div>
          <h3>
            Welcome to GymChakra Fitness <span>✨</span>
          </h3>
          <p>Here&apos;s what&apos;s happening at your gym today.</p>
        </div>
        <div className="demo-date">
          <CalendarDays size={13} /> 25 Dec 2026
        </div>
      </div>

      <div className="kpi-grid">
        {kpis.map((kpi) => {
          const Icon = icons[kpi.icon];
          return (
            <div className={`kpi kpi-${kpi.icon}`} key={kpi.label}>
              <div className="kpi-top">
                <span>{kpi.label}</span>
                <Icon size={15} />
              </div>
              <strong className="tabular">{kpi.value}</strong>
              <small>{kpi.detail}</small>
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <div className="demo-card chart-card">
            <div className="demo-card-heading">
              <div>
                <h4>Revenue analytics</h4>
                <p>Monthly earnings and collection overview</p>
              </div>
              <span className="growth">
                <TrendingUp size={12} /> Growth
              </span>
            </div>
            <div className="chart">
              <div className="chart-labels">
                <span>₹60k</span>
                <span>₹40k</span>
                <span>₹20k</span>
                <span>₹0</span>
              </div>
              <svg viewBox="0 0 500 145" preserveAspectRatio="none" aria-label="Example revenue trend from July to December" role="img">
                <defs>
                  <linearGradient id="revenue-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity=".3" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={`${chartLine} L500 145 L0 145 Z`} fill="url(#revenue-fill)" />
                <path d={chartLine} fill="none" stroke="#10b981" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <div className="chart-months">
              {revenueCurve.map((point) => (
                <span key={point.month}>{point.month}</span>
              ))}
            </div>
          </div>

          <div className="demo-card activity-card expiring-inline-card">
            <div className="demo-card-heading expiring-head">
              <div>
                <h4>
                  <Clock3 size={14} /> Expiring Soon
                </h4>
                <p>Next 7 days · Client-side follow-up</p>
              </div>
              <span className="demo-date tabular">
                {expiringMembers.length - renewed.length} due
              </span>
            </div>

            <div className="search-box expiring-search">
              <Search size={13} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search expiring members..."
                aria-label="Search expiring demo members"
              />
            </div>

            <div className="member-list expiring-inline-list">
              {filteredExpiring.map((member) => {
                const isReminded = reminded.includes(member.id);
                const isRenewed = renewed.includes(member.id);
                return (
                  <div className="member-row expiring-row" key={member.id}>
                    <span className="activity-avatar">{member.initials}</span>
                    <span className="member-name">
                      <strong>{member.name}</strong>
                      <small>
                        {member.plan} · {member.expiry}
                      </small>
                    </span>
                    <div className="member-actions">
                      <button
                        type="button"
                        disabled={isReminded || isRenewed}
                        onClick={() => {
                          setReminded((prev) => [...prev, member.id]);
                          notify(`Demo reminder queued for ${member.name}. No message was sent.`);
                        }}
                      >
                        <MessageCircle size={12} /> {isReminded ? "Reminded" : "Remind"}
                      </button>
                      <button
                        type="button"
                        disabled={isRenewed}
                        onClick={() => {
                          setRenewed((prev) => [...prev, member.id]);
                          notify(`${member.name} marked as renewed in this demo.`);
                        }}
                      >
                        <RefreshCw size={12} /> {isRenewed ? "Renewed" : "Renew"}
                      </button>
                    </div>
                  </div>
                );
              })}
              {filteredExpiring.length === 0 && (
                <p className="feed-empty">No expiring demo members match your search.</p>
              )}
            </div>
          </div>
        </div>

        <div className="demo-card calendar-card">
          <div className="demo-card-heading">
            <div>
              <h4>
                <CalendarDays size={14} /> Daily operations
              </h4>
              <p>Choose a day to see its snapshot</p>
            </div>
            <MoreHorizontal size={17} />
          </div>
          <Calendar day={day} onDay={setDay} />
          <div className="snapshot">
            <span>SNAPSHOT FOR DEC {day}</span>
            <strong className="tabular">
              {snapshot.checkIns.length} check-ins <i>·</i> {currency(total)}
            </strong>
          </div>
          <div className="snapshot-feed">
            <span>
              CHECK-INS <b>{snapshot.checkIns.length}</b>
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={day}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.15 }}
              >
                {snapshot.checkIns.length ? (
                  snapshot.checkIns.map((item) => (
                    <div className="feed-row" key={item.name}>
                      <span>{item.name}</span>
                      <time className="tabular">{item.time}</time>
                    </div>
                  ))
                ) : (
                  <div className="feed-empty">No check-ins in this demo.</div>
                )}
                <span className="feed-label">
                  PAYMENTS RECEIVED <b>{snapshot.payments.length}</b>
                </span>
                {snapshot.payments.map((item) => (
                  <div className="feed-row" key={item.name}>
                    <span>
                      {item.name} <small>· {item.method}</small>
                    </span>
                    <strong className="tabular">+{currency(item.amount)}</strong>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  );
}

function Members() {
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [planFilter, setPlanFilter] = useState<"All" | RegisteredMember["plan"]>("All");

  const filtered = registeredMembers.filter((member) => {
    const matchesPlan = planFilter === "All" || member.plan === planFilter;
    const matchesQuery =
      member.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      member.phoneMasked.toLowerCase().includes(query.trim().toLowerCase());
    return matchesPlan && matchesQuery;
  });

  return (
    <div className="feature-page">
      <div className="demo-page-heading">
        <div>
          <div className="demo-eyebrow">DIRECTORY PREVIEW</div>
          <h3>
            Registered Members<span>.</span>
          </h3>
          <p>Filter plans and spot due balances with masked demo contacts only.</p>
        </div>
        <div className="demo-date tabular">{filtered.length} shown</div>
      </div>

      <div className="demo-card members-panel">
        <div className="members-toolbar">
          <div className="search-box members-search">
            <Search size={14} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search member name or masked phone..."
              aria-label="Search registered demo members"
            />
          </div>

          <div className="plan-filter-pills" role="tablist" aria-label="Filter members by plan">
            {planFilters.map((plan) => (
              <button
                key={plan}
                type="button"
                role="tab"
                aria-selected={planFilter === plan}
                className={planFilter === plan ? "selected" : ""}
                onClick={() => setPlanFilter(plan)}
              >
                {planFilter === plan && (
                  <motion.span
                    layoutId="walkthrough-member-plan-pill"
                    className="plan-pill-bg"
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span>{plan}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="demo-table-scroll">
          <table className="demo-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Phone</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Expiry</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length ? (
                filtered.map((member) => (
                  <tr key={member.id}>
                    <td>
                      <span className="table-member-cell">
                        <span className="activity-avatar">{member.initials}</span>
                        <strong>{member.name}</strong>
                      </span>
                    </td>
                    <td className="tabular table-muted">{member.phoneMasked}</td>
                    <td>{member.plan}</td>
                    <td>
                      <span className={`demo-status-badge ${member.status === "Active" ? "is-active" : "is-due"}`}>
                        {member.status}
                      </span>
                    </td>
                    <td className="tabular table-muted">{member.expiry}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="feed-empty">
                    No registered demo members match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="demo-disclaimer">Read-only directory preview with fictional, masked contacts. Nothing is saved.</p>
    </div>
  );
}

function Plans({ notify }: { notify: (message: string) => void }) {
  const [selectedPlan, setSelectedPlan] = useState(membershipPlans[1].id);
  return (
    <div className="feature-page">
      <div className="demo-page-heading">
        <div>
          <div className="demo-eyebrow">MEMBERSHIP TIERS</div>
          <h3>
            Plans &amp; Durations<span>.</span>
          </h3>
          <p>Sample INR pricing and active member counts across your core plans.</p>
        </div>
        <div className="demo-date tabular">
          {membershipPlans.reduce((sum, plan) => sum + plan.activeCount, 0)} active
        </div>
      </div>

      <div className="plans-grid">
        {membershipPlans.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          return (
            <button
              key={plan.id}
              type="button"
              className={`demo-card plan-card${isSelected ? " selected" : ""}`}
              aria-pressed={isSelected}
              onClick={() => {
                setSelectedPlan(plan.id);
                notify(`${plan.name} plan (${currency(plan.price)}) highlighted in this demo.`);
              }}
            >
              <div className="plan-card-top">
                <span className="plan-tag">{plan.tag}</span>
                <span className="plan-duration">{plan.duration}</span>
              </div>
              <h4>{plan.name}</h4>
              <strong className="plan-price tabular">{currency(plan.price)}</strong>
              <p>{plan.description}</p>
              <div className="plan-card-foot">
                <span className="tabular">{plan.activeCount} active members</span>
                <Users size={13} />
              </div>
            </button>
          );
        })}
      </div>

      <p className="demo-disclaimer">Sample demo rates only. Manage live plans inside app.gymchakra.co.in.</p>
    </div>
  );
}

function Posters({ notify }: { notify: (message: string) => void }) {
  const reduceMotion = useReducedMotion();
  const [posterId, setPosterId] = useState<"ganesh" | "sankranti">("ganesh");
  const activePoster =
    festivalPosterTemplates.find((item) => item.id === posterId) ?? festivalPosterTemplates[0];

  return (
    <div className="feature-page">
      <div className="demo-page-heading">
        <div>
          <div className="demo-eyebrow">FESTIVAL GREETINGS</div>
          <h3>
            Vertical Posters<span>.</span>
          </h3>
          <p>Portrait 9:16 templates stamped with your gym logo header and contact footer.</p>
        </div>
        <div className="demo-date">9:16 Status</div>
      </div>

      <div className="demo-card walkthrough-posters-card">
        <div className="walkthrough-posters-copy">
          <div className="plan-filter-pills" role="tablist" aria-label="Choose festival poster template">
            {festivalPosterTemplates.map((template) => (
              <button
                key={template.id}
                type="button"
                role="tab"
                aria-selected={posterId === template.id}
                className={posterId === template.id ? "selected" : ""}
                onClick={() => setPosterId(template.id)}
              >
                {posterId === template.id && (
                  <motion.span
                    layoutId="walkthrough-poster-template-pill"
                    className="plan-pill-bg"
                    transition={
                      reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }
                    }
                  />
                )}
                <span>{template.label}</span>
              </button>
            ))}
          </div>

          <div className="walkthrough-poster-meta">
            <strong>{activePoster.title}</strong>
            <p>{activePoster.subtitle}</p>
            <button
              type="button"
              className="walkthrough-poster-btn"
              onClick={() => notify(`${activePoster.label} poster link copied (demo only).`)}
            >
              <Sparkles size={13} /> Preview WhatsApp Status share
            </button>
          </div>
        </div>

        <div className="walkthrough-poster-wrap">
          <div className="walkthrough-poster-shell">
            <div className="walkthrough-poster-head">
              <span className="settings-chip-logo">
                <Image src="/gymchakra-logo.png" alt="GymChakra Fitness" width={18} height={18} />
              </span>
              <span>GymChakra Fitness</span>
              <small>{activePoster.tag}</small>
            </div>
            <div className="walkthrough-poster-viewport aspect-9/16">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePoster.id}
                  className="walkthrough-poster-layer"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: reduceMotion ? 0 : 0.18 }}
                >
                  <Image
                    src={activePoster.image}
                    alt={activePoster.alt}
                    fill
                    sizes="(max-width: 600px) 210px, 236px"
                    className="walkthrough-poster-img"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="walkthrough-poster-foot">
              <span className="tabular">{activePoster.footerHours}</span>
              <strong>9:16</strong>
            </div>
          </div>
        </div>
      </div>

      <p className="demo-disclaimer">Local demo poster templates only. Nothing is uploaded or published.</p>
    </div>
  );
}

function Settings({ notify }: { notify: (message: string) => void }) {
  const reduceMotion = useReducedMotion();
  const [qrMode, setQrMode] = useState<"live" | "static">("static");
  const [radiusMeters, setRadiusMeters] = useState<(typeof demoWorkspaceProfile.radiusPresets)[number]>(100);

  return (
    <div className="feature-page">
      <div className="demo-page-heading">
        <div>
          <div className="demo-eyebrow">WORKSPACE CONFIGURATION</div>
          <h3>
            Settings Preview<span>.</span>
          </h3>
          <p>Lightweight client-only preview of your GymChakra workspace controls.</p>
        </div>
        <div className="demo-date">Demo only</div>
      </div>

      <div className="settings-grid">
        {/* 1. Gym Profile */}
        <div className="demo-card settings-card">
          <div className="demo-card-heading">
            <div>
              <h4>
                <Building2 size={14} /> Gym Profile
              </h4>
              <p>Branding chips shown on receipts, standees, and posters</p>
            </div>
          </div>

          <div className="settings-profile-rows">
            <div className="settings-meta-row">
              <span>Workspace</span>
              <strong>{demoWorkspaceProfile.workspaceName}</strong>
            </div>
            <div className="settings-meta-row">
              <span>Front desk phone</span>
              <strong className="tabular">{demoWorkspaceProfile.maskedPhone}</strong>
            </div>
          </div>

          <div className="settings-brand-chips">
            <div className="settings-brand-chip">
              <span className="settings-chip-logo">
                <Image src="/gymchakra-logo.png" alt="GymChakra logo preview" width={24} height={24} />
              </span>
              <div>
                <strong>Logo asset</strong>
                <small>Square mark ready</small>
              </div>
            </div>
            <div className="settings-brand-chip">
              <span className="settings-chip-banner">
                <ImageIcon size={14} />
              </span>
              <div>
                <strong>Banner chip</strong>
                <small>Header &amp; poster strip</small>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Attendance & QR Check-in Mode */}
        <div className="demo-card settings-card">
          <div className="demo-card-heading">
            <div>
              <h4>
                <QrCode size={14} /> Attendance &amp; QR Check-in Mode
              </h4>
              <p>Switch entrance mode and geofence preset radius</p>
            </div>
          </div>

          <div className="settings-qr-options">
            <button
              type="button"
              className={`settings-qr-choice${qrMode === "live" ? " selected" : ""}`}
              aria-pressed={qrMode === "live"}
              onClick={() => {
                setQrMode("live");
                notify("Attendance mode set to Live Rotating QR (demo only).");
              }}
            >
              <RefreshCw size={14} />
              <span>
                <strong>Live Rotating QR</strong>
                <small>Fresh code every 10 seconds on a desk screen</small>
              </span>
            </button>

            <button
              type="button"
              className={`settings-qr-choice${qrMode === "static" ? " selected" : ""}`}
              aria-pressed={qrMode === "static"}
              onClick={() => {
                setQrMode("static");
                notify("Attendance mode set to Static QR + GPS Lock (demo only).");
              }}
            >
              <MapPin size={14} />
              <span>
                <strong>Static QR + GPS Lock</strong>
                <small>Printed entrance QR with radius verification</small>
              </span>
            </button>
          </div>

          <div className="settings-radius-wrap">
            <div className="settings-radius-head">
              <span>GPS lock radius</span>
              <strong className="tabular">{radiusMeters}m</strong>
            </div>
            <div className="settings-radius-pills" role="tablist" aria-label="GPS radius preset">
              {demoWorkspaceProfile.radiusPresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  role="tab"
                  aria-selected={radiusMeters === preset}
                  className={radiusMeters === preset ? "selected" : ""}
                  onClick={() => {
                    setRadiusMeters(preset);
                    notify(`GPS lock preset updated to ${preset}m (demo only).`);
                  }}
                >
                  {radiusMeters === preset && (
                    <motion.span
                      layoutId="walkthrough-radius-pill"
                      className="plan-pill-bg"
                      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="tabular">{preset}m</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Account & Security */}
        <div className="demo-card settings-card">
          <div className="demo-card-heading">
            <div>
              <h4>
                <ShieldCheck size={14} /> Account &amp; Security
              </h4>
              <p>Owner sign-in identity and session controls</p>
            </div>
          </div>

          <div className="settings-profile-rows">
            <div className="settings-meta-row">
              <span>Owner email</span>
              <strong className="tabular">{demoWorkspaceProfile.maskedEmail}</strong>
            </div>
          </div>

          <button
            type="button"
            className="settings-action-row"
            onClick={() => notify("Demo only: No password reset email was sent.")}
          >
            <KeyRound size={13} />
            <span>Send password reset link</span>
            <ArrowUpRight size={13} />
          </button>
        </div>

        {/* 4. Quick Links: Receipt Settings & Staff & Trainers */}
        <div className="demo-card settings-card">
          <div className="demo-card-heading">
            <div>
              <h4>
                <Settings2 size={14} /> More Workspace Controls
              </h4>
              <p>Quick previews available inside the full app</p>
            </div>
          </div>

          <div className="settings-quick-links">
            <button
              type="button"
              className="settings-quick-card"
              onClick={() => notify("Receipt Settings preview: custom prefix, GST toggle, and WhatsApp share format.")}
            >
              <span className="settings-quick-icon">
                <Receipt size={15} />
              </span>
              <span className="settings-quick-copy">
                <strong>Receipt Settings</strong>
                <small>Prefix, payment notes &amp; digital slip layout</small>
              </span>
              <ArrowUpRight size={14} />
            </button>

            <button
              type="button"
              className="settings-quick-card"
              onClick={() => notify("Staff & Trainers preview: restrict revenue/analytics with one click.")}
            >
              <span className="settings-quick-icon">
                <Users size={15} />
              </span>
              <span className="settings-quick-copy">
                <strong>Staff &amp; Trainers</strong>
                <small>Role access toggles for floor staff</small>
              </span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <p className="demo-disclaimer">Client-only demo preview with masked sample identifiers. Nothing is saved.</p>
    </div>
  );
}

export default function GymChakraWalkthrough() {
  const [tab, setTab] = useState<WalkthroughTab>("dashboard");
  const [light, setLight] = useState(false);
  const [day, setDay] = useState(24);
  const [toast, setToast] = useState("");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <div className={`walkthrough ${light ? "preview-light" : ""}`}>
      <aside className="demo-rail">
        <div className="demo-logo">
          <Image src="/gymchakra-logo.png" alt="GymChakra" width={36} height={36} />
        </div>
        <div className="rail-items">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              type="button"
              key={id}
              onClick={() => setTab(id)}
              aria-label={label}
              aria-pressed={tab === id}
              className={tab === id ? "active" : ""}
            >
              {tab === id && (
                <motion.span
                  layoutId="walkthrough-rail-tab"
                  className="rail-indicator"
                  transition={
                    reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 35 }
                  }
                />
              )}
              <Icon size={17} />
            </button>
          ))}
        </div>
      </aside>

      <div className="demo-body">
        <div className="demo-header">
          <div className="demo-workspace">
            <span className="workspace-icon">G</span>
            <span>
              <strong>GymChakra Fitness</strong>
              <small>YOUR WORKSPACE</small>
            </span>
            <ChevronDown size={13} />
          </div>
          <div className="demo-header-right">
            <span className="demo-badge">
              <span /> DEMO WORKSPACE
            </span>
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setLight(!light)}
              aria-label={`Switch preview to ${light ? "dark" : "light"} mode`}
            >
              {light ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <span className="header-avatar">GF</span>
          </div>
        </div>

        <div className="demo-nav">
          {tabs.map(({ id, label }) => (
            <button
              type="button"
              key={id}
              onClick={() => setTab(id)}
              className={tab === id ? "active" : ""}
              aria-pressed={tab === id}
            >
              {label}
              {tab === id && (
                <motion.span
                  layoutId="walkthrough-tab"
                  className="tab-indicator"
                  transition={
                    reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 35 }
                  }
                />
              )}
            </button>
          ))}
          <span className="demo-nav-end">
            <BarChart3 size={13} /> ALL SYSTEMS LOOKING GOOD
          </span>
        </div>

        <div className="demo-content">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              initial={reduceMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -5 }}
              transition={{ duration: reduceMotion ? 0 : 0.16 }}
            >
              {tab === "dashboard" && <Dashboard day={day} setDay={setDay} notify={setToast} />}
              {tab === "members" && <Members />}
              {tab === "plans" && <Plans notify={setToast} />}
              {tab === "posters" && <Posters notify={setToast} />}
              {tab === "settings" && <Settings notify={setToast} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {toast && (
          <motion.div
            key={toast}
            className="demo-toast"
            role="status"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          >
            <Check size={15} />
            {toast}
            <button type="button" onClick={() => setToast("")} aria-label="Dismiss notification">
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
