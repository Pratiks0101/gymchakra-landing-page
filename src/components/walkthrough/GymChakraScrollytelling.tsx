"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  Eye,
  EyeOff,
  IndianRupee,
  MapPin,
  Moon,
  QrCode,
  RefreshCw,
  Search,
  ShieldCheck,
  Smartphone,
  Sun,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  accessCalendarSnapshots,
  accessRecentTransactions,
  paymentRangeOptions,
  paymentSummaryByRange,
  registeredMembers,
  scrollyChapters,
  scrollyCheckIns,
  scrollyDueMembers,
  scrollyMetrics,
  scrollyPaymentLogs,
  scrollyRevenueCurve,
  weeklyFootfall,
  type PaymentRange,
  type RegisteredMember,
  type ScrollyChapterId,
} from "@/data/mockWalkthrough";

const formatINR = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

const curvePoints = scrollyRevenueCurve.map((point, index) => ({
  x: index * (420 / (scrollyRevenueCurve.length - 1)),
  y: 112 - ((point.value - 20000) / 48000) * 96,
}));

const curvePath = curvePoints.slice(1).reduce((path, point, index) => {
  const prev = curvePoints[index];
  const mid = (prev.x + point.x) / 2;
  return `${path} C${mid} ${prev.y} ${mid} ${point.y} ${point.x} ${point.y}`;
}, `M${curvePoints[0].x} ${curvePoints[0].y}`);

function MiniQrMatrix({ seed }: { seed: number }) {
  return (
    <div className="scrolly-qr-matrix" role="img" aria-label="Decorative rotating demo QR code">
      {Array.from({ length: 169 }, (_, index) => {
        const x = index % 13;
        const y = Math.floor(index / 13);
        const finder = (left: number, top: number) => {
          const dx = x - left;
          const dy = y - top;
          return dx >= 0 && dx < 4 && dy >= 0 && dy < 4
            ? dx === 0 || dx === 3 || dy === 0 || dy === 3 || (dx === 1 && dy === 1) || (dx === 2 && dy === 2)
            : null;
        };
        const fixed = finder(0, 0) ?? finder(9, 0) ?? finder(0, 9);
        const filled = fixed ?? (x * 13 + y * 29 + x * y * 5 + seed * 11) % 10 < 5;
        return <span key={index} className={filled ? "is-filled" : ""} />;
      })}
    </div>
  );
}

function RevenueChapter({ light }: { light: boolean }) {
  const [query, setQuery] = useState("");
  const filtered = scrollyCheckIns.filter(
    (entry) =>
      entry.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      entry.batch.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="scrolly-panel-inner">
      <div className="scrolly-kpi-row">
        <div className="scrolly-kpi">
          <span>
            <Users size={13} /> Active members
          </span>
          <strong className="tabular-nums">{scrollyMetrics.activeMembers}</strong>
          <small>62 regular · 7 new</small>
        </div>
        <div className="scrolly-kpi is-emerald">
          <span>
            <IndianRupee size={13} /> Monthly revenue
          </span>
          <strong className="tabular-nums">{formatINR(scrollyMetrics.monthlyRevenue)}</strong>
          <small>+15% vs November</small>
        </div>
        <div className="scrolly-kpi is-amber">
          <span>
            <Clock3 size={13} /> Pending dues
          </span>
          <strong className="tabular-nums">{formatINR(scrollyMetrics.pendingDues)}</strong>
          <small>3 members to follow up</small>
        </div>
      </div>

      <div className="scrolly-split-grid">
        <div className="scrolly-subcard">
          <div className="scrolly-subcard-head">
            <div>
              <strong>Revenue trend</strong>
              <span>July – December collections</span>
            </div>
            <span className="scrolly-pill-emerald">
              <TrendingUp size={11} /> +103%
            </span>
          </div>
          <div className="scrolly-chart-box">
            <svg
              viewBox="0 0 420 120"
              preserveAspectRatio="none"
              role="img"
              aria-label="Mock revenue curve ending at ₹63,200 in December"
            >
              <defs>
                <linearGradient id={light ? "scrolly-fill-light" : "scrolly-fill-dark"} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={light ? "0.28" : "0.34"} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d={`${curvePath} L420 120 L0 120 Z`}
                fill={`url(#${light ? "scrolly-fill-light" : "scrolly-fill-dark"})`}
              />
              <path
                d={curvePath}
                fill="none"
                stroke={light ? "#059669" : "#10b981"}
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
          <div className="scrolly-chart-months">
            {scrollyRevenueCurve.map((point) => (
              <span key={point.month} className="tabular-nums">
                {point.month}
              </span>
            ))}
          </div>
        </div>

        <div className="scrolly-subcard">
          <div className="scrolly-subcard-head">
            <div>
              <strong>Recent check-ins</strong>
              <span>Manual search &amp; live log</span>
            </div>
            <span className="scrolly-count-tag tabular-nums">{filtered.length}</span>
          </div>
          <label className="scrolly-search">
            <Search size={13} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name or batch..."
              aria-label="Search demo check-in logs"
            />
          </label>
          <div className="scrolly-log-list">
            {filtered.length ? (
              filtered.map((entry) => (
                <div className="scrolly-log-row" key={entry.name}>
                  <span className="scrolly-avatar">{entry.initials}</span>
                  <div className="scrolly-log-meta">
                    <strong>{entry.name}</strong>
                    <small>
                      {entry.batch} · {entry.plan}
                    </small>
                  </div>
                  <time className="tabular-nums">{entry.time}</time>
                </div>
              ))
            ) : (
              <p className="scrolly-empty">No demo entries match &ldquo;{query}&rdquo;.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentsChapter() {
  const reduceMotion = useReducedMotion();
  const [range, setRange] = useState<PaymentRange>("all");
  const [previewId, setPreviewId] = useState<string | null>(null);

  const summary = paymentSummaryByRange[range];
  const rows =
    range === "all"
      ? scrollyPaymentLogs
      : scrollyPaymentLogs.filter((entry) => entry.range.includes(range));

  return (
    <div className="scrolly-panel-inner">
      <div className="scrolly-pay-topbar">
        <div className="scrolly-segment" role="tablist" aria-label="Payment log timeframe">
          {paymentRangeOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={range === option.id}
              className={range === option.id ? "is-active" : ""}
              onClick={() => {
                setRange(option.id);
                setPreviewId(null);
              }}
            >
              {range === option.id && (
                <motion.span
                  layoutId="scrolly-payment-range-pill"
                  className="scrolly-segment-pill"
                  transition={{ duration: reduceMotion ? 0 : 0.2 }}
                />
              )}
              <span className="scrolly-segment-label">{option.label}</span>
            </button>
          ))}
        </div>
        <span className="scrolly-count-tag tabular-nums">{rows.length} entries</span>
      </div>

      <div className="scrolly-pay-kpis">
        <div className="scrolly-kpi is-emerald">
          <span>
            <IndianRupee size={12} /> {summary.totalLabel}
          </span>
          <strong className="tabular-nums">{formatINR(summary.total)}</strong>
          <small>Collected across modes</small>
        </div>
        <div className="scrolly-kpi">
          <span>
            <Smartphone size={12} /> UPI / Digital
          </span>
          <strong className="tabular-nums">{formatINR(summary.upi)}</strong>
          <small>Direct bank transfers</small>
        </div>
        <div className="scrolly-kpi">
          <span>
            <Wallet size={12} /> Cash Received
          </span>
          <strong className="tabular-nums">{formatINR(summary.cash)}</strong>
          <small>Logged at front desk</small>
        </div>
        <div className="scrolly-kpi">
          <span>
            <CreditCard size={12} /> Card Payment
          </span>
          <strong className="tabular-nums">{formatINR(summary.card)}</strong>
          <small>POS terminal receipts</small>
        </div>
      </div>

      <div className="scrolly-subcard scrolly-pay-list-card">
        <div className="scrolly-subcard-head">
          <div>
            <strong>Recorded payments</strong>
            <span>Non-sensitive demo entries · Recorded by Owner</span>
          </div>
          <span className="scrolly-pill-emerald">Verified log</span>
        </div>

        <div className="scrolly-pay-list">
          {rows.map((entry) => {
            const isOpen = previewId === entry.id;
            const badgeClass =
              entry.type === "Due Clear"
                ? "is-due-clear"
                : entry.type === "Registration"
                  ? "is-registration"
                  : "is-renewal";

            return (
              <div className="scrolly-pay-item" key={entry.id}>
                <div className="scrolly-pay-row">
                  <span className="scrolly-avatar">{entry.initials}</span>
                  <div className="scrolly-pay-main">
                    <div className="scrolly-pay-title-line">
                      <strong>{entry.member}</strong>
                      <span className={`scrolly-type-badge ${badgeClass}`}>{entry.type}</span>
                    </div>
                    <small>
                      {entry.plan} · <span className="scrolly-method-tag">{entry.method}</span> ·{" "}
                      <span className="scrolly-owner-tag">{entry.recordedBy}</span>
                    </small>
                  </div>
                  <div className="scrolly-pay-right">
                    <strong className="scrolly-pay-amount tabular-nums">{formatINR(entry.amount)}</strong>
                    <button
                      type="button"
                      className="scrolly-view-btn"
                      aria-expanded={isOpen}
                      onClick={() => setPreviewId(isOpen ? null : entry.id)}
                    >
                      <Eye size={12} /> {isOpen ? "Hide" : "View"}
                    </button>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="scrolly-pay-preview"
                      initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={reduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.16 }}
                    >
                      <div className="scrolly-pay-preview-inner">
                        <span className="tabular-nums">
                          {entry.receiptRef} · {entry.date} at {entry.time}
                        </span>
                        <p>{entry.note}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function QrChapter() {
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState<"live" | "static">("live");
  const [seconds, setSeconds] = useState(10);
  const [seed, setSeed] = useState(1);
  const [gpsStatus, setGpsStatus] = useState<"verified" | "checking">("verified");

  useEffect(() => {
    if (mode !== "live" || reduceMotion) return;
    const interval = window.setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setSeed((current) => current + 1);
          return 10;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [mode, reduceMotion]);

  function triggerGpsCheck() {
    setGpsStatus("checking");
    window.setTimeout(() => setGpsStatus("verified"), reduceMotion ? 0 : 450);
  }

  return (
    <div className="scrolly-panel-inner">
      <div className="scrolly-segment" role="tablist" aria-label="Attendance check-in mode">
        {[
          { id: "live" as const, label: "Live Kiosk QR" },
          { id: "static" as const, label: "Static GPS Standee" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={mode === item.id}
            className={mode === item.id ? "is-active" : ""}
            onClick={() => setMode(item.id)}
          >
            {mode === item.id && (
              <motion.span
                layoutId="scrolly-qr-mode-pill"
                className="scrolly-segment-pill"
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
              />
            )}
            <span className="scrolly-segment-label">{item.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mode}
          className="scrolly-qr-stage"
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
          transition={{ duration: reduceMotion ? 0 : 0.18 }}
        >
          <div className="scrolly-qr-copy">
            <span className="scrolly-chip">
              {mode === "live" ? (
                <>
                  <QrCode size={12} /> ROTATING SCREEN CODE
                </>
              ) : (
                <>
                  <MapPin size={12} /> PRINTABLE STAND-IN
                </>
              )}
            </span>
            <h4>
              {mode === "live"
                ? "Auto-rotates every 10 seconds to stop screenshot sharing."
                : "One printed standee paired with a gym-radius GPS check."}
            </h4>
            <p>
              {mode === "live"
                ? "Run this on a reception tablet or monitor. Members scan with their phone camera—no app download needed."
                : "No spare screen? Print the vertical standee once and let members verify check-in from inside the gym radius."}
            </p>

            {mode === "live" ? (
              <div className="scrolly-timer-box">
                <div className="scrolly-timer-head">
                  <span>
                    <RefreshCw size={12} /> Next rotation
                  </span>
                  <strong className="tabular-nums">{reduceMotion ? "10s static" : `${seconds}s`}</strong>
                </div>
                <div className="scrolly-progress-track">
                  <div
                    className="scrolly-progress-fill"
                    style={{ width: `${reduceMotion ? 100 : (seconds / 10) * 100}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="scrolly-gps-card">
                <div className="scrolly-gps-head">
                  <span className="scrolly-gps-status">
                    <CheckCircle2 size={14} />
                    {gpsStatus === "verified" ? "Inside gym radius" : "Checking location..."}
                  </span>
                  <span className="scrolly-gps-radius tabular-nums">
                    {scrollyMetrics.geofenceSampleDistance}m / {scrollyMetrics.geofenceRadiusMeters}m
                  </span>
                </div>
                <button type="button" className="scrolly-gps-btn" onClick={triggerGpsCheck}>
                  <MapPin size={13} /> Simulate GPS check
                </button>
              </div>
            )}
          </div>

          <div className="scrolly-standee">
            <div className="scrolly-standee-head">
              <span className="scrolly-standee-logo">
                <Image src="/gymchakra-logo.png" alt="GymChakra logo" width={20} height={20} />
              </span>
              <span>GYMCHAKRA FITNESS</span>
            </div>
            <strong>{mode === "live" ? "Scan to check in" : "Front Desk Standee"}</strong>
            <small>{mode === "live" ? "LIVE KIOSK DEMO" : "GPS VERIFIED ENTRY"}</small>
            <MiniQrMatrix seed={mode === "live" ? seed : 4} />
            <div className="scrolly-standee-foot">
              <span className="tabular-nums">
                {mode === "live" ? `CODE #${seed} · 10s TTL` : `MAX ${scrollyMetrics.geofenceRadiusMeters}M RADIUS`}
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function MembersChapter() {
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [planFilter, setPlanFilter] = useState<"All" | RegisteredMember["plan"]>("All");
  const filters: ("All" | RegisteredMember["plan"])[] = ["All", "Monthly", "Quarterly", "Half yearly", "Annual"];

  const filtered = registeredMembers.filter((member) => {
    const matchesPlan = planFilter === "All" || member.plan === planFilter;
    const matchesQuery =
      member.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      member.phoneMasked.toLowerCase().includes(query.trim().toLowerCase());
    return matchesPlan && matchesQuery;
  });

  return (
    <div className="scrolly-panel-inner">
      <div className="scrolly-members-top">
        <label className="scrolly-search scrolly-members-search">
          <Search size={13} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search member or masked phone..."
            aria-label="Search demo members directory"
          />
        </label>
        <span className="scrolly-count-tag tabular-nums">{filtered.length} members</span>
      </div>

      <div className="scrolly-segment" role="tablist" aria-label="Filter members by plan">
        {filters.map((plan) => (
          <button
            key={plan}
            type="button"
            role="tab"
            aria-selected={planFilter === plan}
            className={planFilter === plan ? "is-active" : ""}
            onClick={() => setPlanFilter(plan)}
          >
            {planFilter === plan && (
              <motion.span
                layoutId="scrolly-member-plan-pill"
                className="scrolly-segment-pill"
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
              />
            )}
            <span className="scrolly-segment-label">{plan}</span>
          </button>
        ))}
      </div>

      <div className="scrolly-table-scroll">
        <table className="scrolly-table">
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
                    <span className="scrolly-table-member">
                      <span className="scrolly-avatar">{member.initials}</span>
                      <strong>{member.name}</strong>
                    </span>
                  </td>
                  <td className="tabular-nums scrolly-table-muted">{member.phoneMasked}</td>
                  <td>{member.plan}</td>
                  <td>
                    <span className={`scrolly-status-pill ${member.status === "Active" ? "is-active" : "is-due"}`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="tabular-nums scrolly-table-muted">{member.expiry}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="scrolly-empty">
                  No demo members match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AccessChapter({ light }: { light: boolean }) {
  const reduceMotion = useReducedMotion();
  const [role, setRole] = useState<"owner" | "trainer">("owner");
  const [selectedDay, setSelectedDay] = useState(30);
  const calendarDays = [24, 25, 26, 27, 28, 29, 30];
  const daySnap = accessCalendarSnapshots[selectedDay] ?? { checkIns: 0, collected: 0 };
  const maxFootfall = Math.max(...weeklyFootfall.map((item) => item.count));

  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const trainerTodayCheckIns = 0;
  const attendancePct = Math.round((trainerTodayCheckIns / scrollyMetrics.activeMembers) * 100);
  const ringOffset = ringCircumference * (1 - attendancePct / 100);

  return (
    <div className="scrolly-panel-inner">
      <div className="scrolly-access-bar">
        <div className="scrolly-segment" role="tablist" aria-label="Workspace role preview">
          {[
            { id: "owner" as const, label: "Owner view" },
            { id: "trainer" as const, label: "Trainer view" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={role === item.id}
              className={role === item.id ? "is-active" : ""}
              onClick={() => setRole(item.id)}
            >
              {role === item.id && (
                <motion.span
                  layoutId="scrolly-role-pill"
                  className="scrolly-segment-pill"
                  transition={{ duration: reduceMotion ? 0 : 0.2 }}
                />
              )}
              <span className="scrolly-segment-label">{item.label}</span>
            </button>
          ))}
        </div>

        <span className="scrolly-role-badge">
          {role === "owner" ? (
            <>
              <ShieldCheck size={13} /> Full owner analytics
            </>
          ) : (
            <>
              <EyeOff size={13} /> Revenue &amp; transactions hidden
            </>
          )}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {role === "owner" ? (
          <motion.div
            key="owner"
            className="scrolly-role-content"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          >
            <div className="scrolly-access-kpis is-owner">
              <div className="scrolly-kpi">
                <span>
                  <Users size={12} /> Active Members
                </span>
                <strong className="tabular-nums">{scrollyMetrics.activeMembers}</strong>
              </div>
              <div className="scrolly-kpi is-emerald">
                <span>
                  <IndianRupee size={12} /> Monthly Revenue
                </span>
                <strong className="tabular-nums">{formatINR(scrollyMetrics.monthlyRevenue)}</strong>
              </div>
              <div className="scrolly-kpi">
                <span>
                  <UserCheck size={12} /> Today&apos;s Turnout
                </span>
                <strong className="tabular-nums">0/{scrollyMetrics.activeMembers}</strong>
              </div>
              <div className="scrolly-kpi is-amber">
                <span>
                  <Clock3 size={12} /> Pending Dues
                </span>
                <strong className="tabular-nums">{formatINR(scrollyMetrics.pendingDues)}</strong>
              </div>
            </div>

            <div className="scrolly-access-grid">
              <div className="scrolly-access-main">
                <div className="scrolly-subcard">
                  <div className="scrolly-subcard-head">
                    <div>
                      <strong>Revenue Analytics</strong>
                      <span>Monthly collection trend</span>
                    </div>
                    <span className="scrolly-pill-emerald">
                      <TrendingUp size={11} /> Owner only
                    </span>
                  </div>
                  <div className="scrolly-chart-box scrolly-chart-compact">
                    <svg viewBox="0 0 420 120" preserveAspectRatio="none" aria-label="Owner revenue curve" role="img">
                      <defs>
                        <linearGradient
                          id={light ? "access-rev-fill-light" : "access-rev-fill-dark"}
                          x1="0"
                          x2="0"
                          y1="0"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#10b981" stopOpacity={light ? "0.28" : "0.34"} />
                          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d={`${curvePath} L420 120 L0 120 Z`}
                        fill={`url(#${light ? "access-rev-fill-light" : "access-rev-fill-dark"})`}
                      />
                      <path
                        d={curvePath}
                        fill="none"
                        stroke={light ? "#059669" : "#10b981"}
                        strokeWidth="2.5"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>
                </div>

                <div className="scrolly-subcard">
                  <div className="scrolly-subcard-head">
                    <div>
                      <strong>Expiring Soon</strong>
                      <span>Next 7 days renewals</span>
                    </div>
                    <span className="scrolly-count-tag tabular-nums">{scrollyDueMembers.length}</span>
                  </div>
                  <div className="scrolly-log-list">
                    {scrollyDueMembers.map((member) => (
                      <div className="scrolly-log-row" key={member.id}>
                        <span className="scrolly-avatar">{member.initials}</span>
                        <div className="scrolly-log-meta">
                          <strong>{member.name}</strong>
                          <small>
                            {member.plan} · {member.batch}
                          </small>
                        </div>
                        <span className="scrolly-due-pill">{member.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="scrolly-subcard scrolly-access-side">
                <div className="scrolly-subcard-head">
                  <div>
                    <strong>Daily Operations Calendar</strong>
                    <span>December 2026</span>
                  </div>
                  <CalendarDays size={14} className="scrolly-emerald-icon" />
                </div>

                <div className="scrolly-mini-cal" role="group" aria-label="Select December day">
                  {calendarDays.map((d) => (
                    <button
                      key={d}
                      type="button"
                      className={`tabular-nums${selectedDay === d ? " is-selected" : ""}`}
                      onClick={() => setSelectedDay(d)}
                    >
                      {d}
                    </button>
                  ))}
                </div>

                <div className="scrolly-mini-snap">
                  <span className="tabular-nums">DEC {selectedDay} SNAPSHOT</span>
                  <strong className="tabular-nums">
                    {daySnap.checkIns} check-ins · {formatINR(daySnap.collected)}
                  </strong>
                </div>

                <div className="scrolly-mini-tx">
                  <span className="scrolly-mini-tx-label">RECENT TRANSACTIONS</span>
                  {accessRecentTransactions.map((tx) => (
                    <div className="scrolly-mini-tx-row" key={tx.id}>
                      <span>
                        <strong>{tx.member}</strong>
                        <small>
                          {tx.method} · {tx.date}
                        </small>
                      </span>
                      <b className="tabular-nums">{formatINR(tx.amount)}</b>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="trainer"
            className="scrolly-role-content"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          >
            <div className="scrolly-access-kpis is-trainer">
              <div className="scrolly-kpi">
                <span>
                  <Users size={12} /> Total Members
                </span>
                <strong className="tabular-nums">{scrollyMetrics.activeMembers}</strong>
              </div>
              <div className="scrolly-kpi is-emerald">
                <span>
                  <UserCheck size={12} /> Today&apos;s Check-ins
                </span>
                <strong className="tabular-nums">{trainerTodayCheckIns}</strong>
              </div>
              <div className="scrolly-kpi is-amber">
                <span>
                  <Clock3 size={12} /> Pending Due Members
                </span>
                <strong className="tabular-nums">{scrollyDueMembers.length}</strong>
              </div>
            </div>

            <div className="scrolly-access-grid">
              <div className="scrolly-access-main">
                <div className="scrolly-subcard">
                  <div className="scrolly-subcard-head">
                    <div>
                      <strong>Today&apos;s Attendance</strong>
                      <span>Floor view · Zero financials</span>
                    </div>
                    <UserCheck size={14} className="scrolly-emerald-icon" />
                  </div>
                  <div className="scrolly-ring-row">
                    <svg className="scrolly-ring" viewBox="0 0 100 100" role="img" aria-label={`${attendancePct}% attendance today`}>
                      <circle cx="50" cy="50" r={ringRadius} className="scrolly-ring-track" />
                      <circle
                        cx="50"
                        cy="50"
                        r={ringRadius}
                        className="scrolly-ring-value"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                      />
                      <text x="50" y="54" textAnchor="middle" className="scrolly-ring-text tabular-nums">
                        {attendancePct}%
                      </text>
                    </svg>
                    <div className="scrolly-footfall">
                      <span className="scrolly-trainer-ring-copy">
                        <strong className="tabular-nums">
                          {trainerTodayCheckIns} / {scrollyMetrics.activeMembers}
                        </strong>{" "}
                        members checked in so far today.
                      </span>
                      <small>Weekly footfall breakdown</small>
                      <div className="scrolly-week-bars" aria-label="Weekly footfall bar chart">
                        {weeklyFootfall.map((entry) => (
                          <div className="scrolly-week-bar-col" key={entry.day}>
                            <div className="scrolly-week-bar-track">
                              <i
                                style={{ height: `${Math.max(10, Math.round((entry.count / maxFootfall) * 100))}%` }}
                              />
                            </div>
                            <span>{entry.day}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="scrolly-subcard">
                  <div className="scrolly-subcard-head">
                    <div>
                      <strong>Expiring Soon</strong>
                      <span>Follow-up list for floor staff</span>
                    </div>
                    <span className="scrolly-count-tag tabular-nums">{scrollyDueMembers.length}</span>
                  </div>
                  <div className="scrolly-log-list">
                    {scrollyDueMembers.map((member) => (
                      <div className="scrolly-log-row" key={member.id}>
                        <span className="scrolly-avatar">{member.initials}</span>
                        <div className="scrolly-log-meta">
                          <strong>{member.name}</strong>
                          <small>
                            {member.plan} · {member.batch}
                          </small>
                        </div>
                        <span className="scrolly-due-pill">{member.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="scrolly-subcard scrolly-access-side">
                <div className="scrolly-subcard-head">
                  <div>
                    <strong>Daily Operations Calendar</strong>
                    <span>Check-ins snapshot only</span>
                  </div>
                  <CalendarDays size={14} className="scrolly-emerald-icon" />
                </div>

                <div className="scrolly-mini-cal" role="group" aria-label="Select December day">
                  {calendarDays.map((d) => (
                    <button
                      key={d}
                      type="button"
                      className={`tabular-nums${selectedDay === d ? " is-selected" : ""}`}
                      onClick={() => setSelectedDay(d)}
                    >
                      {d}
                    </button>
                  ))}
                </div>

                <div className="scrolly-mini-snap">
                  <span className="tabular-nums">DEC {selectedDay} CHECK-INS</span>
                  <strong className="tabular-nums">{daySnap.checkIns} floor check-ins</strong>
                </div>

                <div className="scrolly-hidden-note">
                  <EyeOff size={14} />
                  <span>Revenue, analytics, and transaction amounts are restricted to Owner view.</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function renderChapterPanel(id: ScrollyChapterId, light: boolean) {
  switch (id) {
    case "revenue":
      return <RevenueChapter light={light} />;
    case "members":
      return <MembersChapter />;
    case "payments":
      return <PaymentsChapter />;
    case "qr":
      return <QrChapter />;
    case "access":
      return <AccessChapter light={light} />;
  }
}

export default function GymChakraScrollytelling() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [light, setLight] = useState(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reduceMotion) return;
    const next = Math.min(
      scrollyChapters.length - 1,
      Math.max(0, Math.floor(latest * scrollyChapters.length)),
    );
    if (next !== activeIndex) {
      setActiveIndex(next);
    }
  });

  function jumpToChapter(index: number) {
    setActiveIndex(index);
    if (reduceMotion || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const scrollable = Math.max(0, trackRef.current.offsetHeight - window.innerHeight);
    if (scrollable > 0) {
      const targetY = absoluteTop + ((index + 0.15) / scrollyChapters.length) * scrollable;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }

  const activeChapter = scrollyChapters[activeIndex] ?? scrollyChapters[0];

  return (
    <section
      id="scrollytelling"
      className={`scrolly-section${light ? " scrolly-light" : ""}`}
      aria-label="GymChakra interactive feature chapters"
    >
      <div className="shell">
        <div className="scrolly-top-bar">
          <div>
            <div className="section-kicker">01 / INSIDE THE DAILY WORKFLOW</div>
            <h2>
              Five screens you&apos;ll<br />
              <em>actually use every day.</em>
            </h2>
          </div>

          <div className="scrolly-top-actions">
            <button
              type="button"
              className="scrolly-theme-btn"
              onClick={() => setLight((value) => !value)}
              aria-label={light ? "Switch preview to dark mode" : "Switch preview to light mode"}
            >
              {light ? <Moon size={14} /> : <Sun size={14} />}
              <span>{light ? "Dark preview" : "Light preview"}</span>
            </button>
            <a className="button button-secondary button-small" href="#pricing">
              See what&apos;s included
            </a>
          </div>
        </div>

        {reduceMotion ? (
          <div className="scrolly-static-stack">
            {scrollyChapters.map((chapter) => (
              <article className="scrolly-static-card" key={chapter.id}>
                <div className="scrolly-static-head">
                  <span className="scrolly-step-badge tabular-nums">{chapter.step}</span>
                  <div>
                    <h3>{chapter.title}</h3>
                    <p>{chapter.summary}</p>
                  </div>
                </div>
                <div className="scrolly-panel">{renderChapterPanel(chapter.id, light)}</div>
              </article>
            ))}
          </div>
        ) : (
          <>
            {/* Desktop scroll-pinned stage */}
            <div ref={trackRef} className="scrolly-track">
              <div className="scrolly-sticky">
                <div className="scrolly-progress-shell" aria-hidden="true">
                  <motion.div className="scrolly-progress-bar" style={{ scaleX: progressScaleX }} />
                </div>

                <div className="scrolly-grid">
                  <nav className="scrolly-rail" aria-label="Feature chapters">
                    {scrollyChapters.map((chapter, index) => {
                      const isActive = index === activeIndex;
                      return (
                        <button
                          key={chapter.id}
                          type="button"
                          className={`scrolly-chapter-btn${isActive ? " is-active" : ""}`}
                          aria-current={isActive ? "step" : undefined}
                          onClick={() => jumpToChapter(index)}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="scrolly-active-chapter-bg"
                              className="scrolly-chapter-highlight"
                              transition={{ duration: 0.22 }}
                            />
                          )}
                          <span className="scrolly-chapter-step tabular-nums">{chapter.step}</span>
                          <span className="scrolly-chapter-copy">
                            <strong>{chapter.title}</strong>
                            <small>{chapter.summary}</small>
                            <em className="tabular-nums">{chapter.bullet}</em>
                          </span>
                        </button>
                      );
                    })}
                  </nav>

                  <div className="scrolly-stage-col">
                    <div className="scrolly-panel">
                      <div className="scrolly-panel-chrome">
                        <span className="scrolly-panel-title">
                          <span className="scrolly-dot" />
                          {activeChapter.step} · {activeChapter.title}
                        </span>
                        <span className="scrolly-demo-label">DEMO DATA ONLY</span>
                      </div>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={activeChapter.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.2 }}
                        >
                          {renderChapterPanel(activeChapter.id, light)}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile stacked cards (prevents sticky trapping and overflow at 375x812) */}
            <div className="scrolly-mobile-stack">
              {scrollyChapters.map((chapter) => (
                <article className="scrolly-static-card" key={chapter.id}>
                  <div className="scrolly-static-head">
                    <span className="scrolly-step-badge tabular-nums">{chapter.step}</span>
                    <div>
                      <h3>{chapter.title}</h3>
                      <p>{chapter.summary}</p>
                    </div>
                  </div>
                  <div className="scrolly-panel">{renderChapterPanel(chapter.id, light)}</div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
