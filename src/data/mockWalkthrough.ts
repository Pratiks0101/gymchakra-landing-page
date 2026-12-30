export type WalkthroughTab = "dashboard" | "members" | "plans" | "posters" | "settings";
export type CheckIn = { name: string; time: string };
export type Payment = { name: string; amount: number; method: "UPI" };
export type CalendarSnapshot = { checkIns: CheckIn[]; payments: Payment[] };

export const kpis = [
  { label: "ACTIVE MEMBERS", value: "128", detail: "+8 this month", icon: "members" },
  { label: "THIS MONTH'S REVENUE", value: "₹48,600", detail: "Collected so far", icon: "revenue" },
  { label: "TODAY'S TURNOUT", value: "34", detail: "26% active attendance", icon: "turnout" },
  { label: "PENDING DUES", value: "₹4,200", detail: "Needs attention", icon: "dues" },
] as const;

export const revenueCurve = [
  { month: "JUL", value: 18 }, { month: "AUG", value: 25 },
  { month: "SEP", value: 22 }, { month: "OCT", value: 40 },
  { month: "NOV", value: 34 }, { month: "DEC", value: 49 },
];

export const calendarSnapshots: Record<number, CalendarSnapshot> = {
  21: { checkIns: [{ name: "Aarav Mehta", time: "07:12 AM" }], payments: [{ name: "Ira Kapoor", amount: 1200, method: "UPI" }] },
  22: { checkIns: [{ name: "Tara Joshi", time: "06:48 AM" }, { name: "Kabir Rao", time: "07:05 AM" }], payments: [{ name: "Dev Shah", amount: 1800, method: "UPI" }] },
  23: { checkIns: [{ name: "Nia Sethi", time: "08:10 AM" }], payments: [{ name: "Tara Joshi", amount: 1500, method: "UPI" }] },
  24: { checkIns: [{ name: "Aarav Mehta", time: "07:14 AM" }, { name: "Nia Sethi", time: "07:32 AM" }], payments: [{ name: "Ira Kapoor", amount: 1200, method: "UPI" }, { name: "Kabir Rao", amount: 1800, method: "UPI" }] },
  25: { checkIns: [{ name: "Tara Joshi", time: "06:42 AM" }, { name: "Dev Shah", time: "07:18 AM" }, { name: "Ira Kapoor", time: "08:05 AM" }], payments: [{ name: "Aarav Mehta", amount: 1500, method: "UPI" }, { name: "Nia Sethi", amount: 1200, method: "UPI" }] },
};

export const recentCheckIns: CheckIn[] = [
  { name: "Tara Joshi", time: "08:05 AM" },
  { name: "Aarav Mehta", time: "07:42 AM" },
  { name: "Nia Sethi", time: "07:18 AM" },
];

export const expiringMembers = [
  { id: "m1", name: "Aarav Mehta", initials: "AM", plan: "Monthly", expiry: "27 Dec 2026" },
  { id: "m2", name: "Tara Joshi", initials: "TJ", plan: "Quarterly", expiry: "28 Dec 2026" },
  { id: "m3", name: "Kabir Rao", initials: "KR", plan: "Monthly", expiry: "30 Dec 2026" },
  { id: "m4", name: "Ira Kapoor", initials: "IK", plan: "Half yearly", expiry: "31 Dec 2026" },
];

export type RegisteredMember = {
  id: string;
  name: string;
  initials: string;
  phoneMasked: string;
  plan: "Monthly" | "Quarterly" | "Half yearly" | "Annual";
  status: "Active" | "Due";
  expiry: string;
};

export const registeredMembers: RegisteredMember[] = [
  { id: "r1", name: "Aarav Mehta", initials: "AM", phoneMasked: "+91 ••••• 4102", plan: "Monthly", status: "Due", expiry: "27 Dec 2026" },
  { id: "r2", name: "Tara Joshi", initials: "TJ", phoneMasked: "+91 ••••• 2841", plan: "Quarterly", status: "Active", expiry: "28 Jan 2027" },
  { id: "r3", name: "Kabir Rao", initials: "KR", phoneMasked: "+91 ••••• 7319", plan: "Monthly", status: "Due", expiry: "30 Dec 2026" },
  { id: "r4", name: "Ira Kapoor", initials: "IK", phoneMasked: "+91 ••••• 5590", plan: "Half yearly", status: "Active", expiry: "14 Apr 2027" },
  { id: "r5", name: "Dev Shah", initials: "DS", phoneMasked: "+91 ••••• 6124", plan: "Annual", status: "Active", expiry: "10 Sep 2027" },
  { id: "r6", name: "Nia Sethi", initials: "NS", phoneMasked: "+91 ••••• 8845", plan: "Quarterly", status: "Active", expiry: "19 Feb 2027" },
  { id: "r7", name: "Rohan Verma", initials: "RV", phoneMasked: "+91 ••••• 1938", plan: "Monthly", status: "Due", expiry: "26 Dec 2026" },
];

export type MembershipPlan = {
  id: string;
  name: string;
  duration: string;
  price: number;
  activeCount: number;
  tag: string;
  description: string;
};

export const membershipPlans: MembershipPlan[] = [
  { id: "p1", name: "Monthly", duration: "1 month", price: 1200, activeCount: 38, tag: "FLEXIBLE", description: "Standard floor access with QR check-in." },
  { id: "p2", name: "Quarterly", duration: "3 months", price: 3200, activeCount: 46, tag: "MOST POPULAR", description: "Best value for regular members." },
  { id: "p3", name: "Half yearly", duration: "6 months", price: 5800, activeCount: 27, tag: "RETENTION", description: "Six-month commitment with renewal alerts." },
  { id: "p4", name: "Annual", duration: "12 months", price: 10500, activeCount: 17, tag: "ALL ACCESS", description: "Full-year plan with priority desk tracking." },
];

export const demoWorkspaceProfile = {
  workspaceName: "GymChakra Fitness",
  maskedPhone: "+91 ••••• 0000",
  maskedEmail: "ow•••@gymchakra.demo",
  radiusPresets: [50, 100, 150, 200] as const,
};

export type FeatureMarqueeItem = {
  id: string;
  label: string;
  detail: string;
  tag: string;
  icon: "qr" | "payments" | "renewals" | "gps" | "staff" | "posters" | "calendar" | "plans";
};

export const featureMarqueeItems: FeatureMarqueeItem[] = [
  { id: "posters", label: "9:16 Festival Posters", detail: "WhatsApp Status ready", tag: "TEMPLATES", icon: "posters" },
  { id: "qr", label: "Live Rotating QR", detail: "10s anti-screenshot code", tag: "LIVE", icon: "qr" },
  { id: "gps", label: "Static QR + GPS Lock", detail: "50m–200m radius check", tag: "GPS", icon: "gps" },
  { id: "payments", label: "Payment Logs", detail: "UPI, Cash & Card splits", tag: "REVENUE", icon: "payments" },
  { id: "renewals", label: "Expiry Reminders", detail: "Next 7 days follow-up", tag: "AUTO", icon: "renewals" },
  { id: "plans", label: "Flexible Plans", detail: "Monthly to Annual tiers", tag: "CUSTOM", icon: "plans" },
  { id: "staff", label: "Trainer Access Control", detail: "Hide revenue in 1 click", tag: "ROLES", icon: "staff" },
  { id: "calendar", label: "Daily Operations Log", detail: "Date-by-date snapshot", tag: "SECURE", icon: "calendar" },
];

export const offers = [
  { name: "Winter 1 Month", price: "₹999", plan: "Monthly" },
  { name: "Winter 2 Month", price: "₹1,799", plan: "2 months" },
  { name: "Winter 3 Month", price: "₹2,499", plan: "Quarterly" },
  { name: "Winter 6 Month", price: "₹4,599", plan: "Half yearly" },
];

export const posters = [
  { id: "diwali", label: "Diwali", title: "Happy Diwali", message: "Wishing you a season full of light and energy.", motif: "✳" },
  { id: "new-year", label: "New Year", title: "Hello, New Year", message: "Here’s to new beginnings and stronger days.", motif: "✦" },
  { id: "holi", label: "Holi", title: "Happy Holi", message: "A little more colour. A lot more joy.", motif: "✺" },
];

export type ScrollyChapterId = "revenue" | "members" | "payments" | "qr" | "access";

export type PaymentRange = "today" | "week" | "month" | "all";
export type PaymentTypeBadge = "Due Clear" | "Registration" | "Renewal";
export type PaymentMethodTag = "UPI" | "Cash" | "Card";

export type PaymentLogEntry = {
  id: string;
  member: string;
  initials: string;
  plan: string;
  date: string;
  time: string;
  type: PaymentTypeBadge;
  method: PaymentMethodTag;
  amount: number;
  recordedBy: "Owner";
  receiptRef: string;
  range: Exclude<PaymentRange, "all">[];
  note: string;
};

export const paymentRangeOptions: { id: PaymentRange; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "week", label: "This Week" },
  { id: "month", label: "This Month" },
  { id: "all", label: "All Time" },
];

export const paymentSummaryByRange: Record<
  PaymentRange,
  { totalLabel: string; total: number; upi: number; cash: number; card: number }
> = {
  today: { totalLabel: "Total Today", total: 6800, upi: 5300, cash: 1500, card: 0 },
  week: { totalLabel: "Total This Week", total: 24500, upi: 19200, cash: 3800, card: 1500 },
  month: { totalLabel: "Total This Month", total: 63200, upi: 52400, cash: 7800, card: 3000 },
  all: { totalLabel: "Total All Time", total: 199000, upi: 169700, cash: 20300, card: 9000 },
};

export const scrollyPaymentLogs: PaymentLogEntry[] = [
  {
    id: "pay-1",
    member: "Rohan Kulkarni",
    initials: "RK",
    plan: "Quarterly Plan",
    date: "30 Dec 2026",
    time: "07:24 AM",
    type: "Renewal",
    method: "UPI",
    amount: 3800,
    recordedBy: "Owner",
    receiptRef: "GC-DEMO-4082",
    range: ["today", "week", "month"],
    note: "Demo UPI entry · 3 months extended from Jan 2027",
  },
  {
    id: "pay-2",
    member: "Sneha Deshmukh",
    initials: "SD",
    plan: "Monthly Plan",
    date: "30 Dec 2026",
    time: "08:12 AM",
    type: "Due Clear",
    method: "Cash",
    amount: 1500,
    recordedBy: "Owner",
    receiptRef: "GC-DEMO-4081",
    range: ["today", "week", "month"],
    note: "Demo cash entry · Pending balance cleared in full",
  },
  {
    id: "pay-3",
    member: "Vikram Patil",
    initials: "VP",
    plan: "Monthly Plan",
    date: "30 Dec 2026",
    time: "09:05 AM",
    type: "Registration",
    method: "UPI",
    amount: 1500,
    recordedBy: "Owner",
    receiptRef: "GC-DEMO-4080",
    range: ["today", "week", "month"],
    note: "Demo onboarding entry · Admission + first month",
  },
  {
    id: "pay-4",
    member: "Meera Nair",
    initials: "MN",
    plan: "Half Yearly",
    date: "27 Dec 2026",
    time: "06:18 PM",
    type: "Renewal",
    method: "Card",
    amount: 6000,
    recordedBy: "Owner",
    receiptRef: "GC-DEMO-4074",
    range: ["week", "month"],
    note: "Demo card entry · Front-desk POS payment",
  },
  {
    id: "pay-5",
    member: "Siddharth Joshi",
    initials: "SJ",
    plan: "Quarterly Plan",
    date: "18 Dec 2026",
    time: "05:50 PM",
    type: "Due Clear",
    method: "UPI",
    amount: 2200,
    recordedBy: "Owner",
    receiptRef: "GC-DEMO-4051",
    range: ["month"],
    note: "Demo UPI entry · Final installment received",
  },
];

export const scrollyMetrics = {
  activeMembers: 69,
  monthlyRevenue: 63200,
  pendingDues: 1300,
  todayTurnout: 42,
  morningFootfall: 26,
  eveningFootfall: 16,
  geofenceRadiusMeters: 120,
  geofenceSampleDistance: 38,
} as const;

export const scrollyRevenueCurve = [
  { month: "JUL", value: 31000 },
  { month: "AUG", value: 38500 },
  { month: "SEP", value: 42000 },
  { month: "OCT", value: 51200 },
  { month: "NOV", value: 54800 },
  { month: "DEC", value: 63200 },
] as const;

export const scrollyCheckIns: (CheckIn & { initials: string; batch: "Morning" | "Evening"; plan: string })[] = [
  { name: "Rohan Kulkarni", initials: "RK", time: "06:18 AM", batch: "Morning", plan: "Quarterly" },
  { name: "Sneha Deshmukh", initials: "SD", time: "06:42 AM", batch: "Morning", plan: "Monthly" },
  { name: "Vikram Patil", initials: "VP", time: "07:05 AM", batch: "Morning", plan: "Half yearly" },
  { name: "Meera Nair", initials: "MN", time: "05:44 PM", batch: "Evening", plan: "Monthly" },
  { name: "Siddharth Joshi", initials: "SJ", time: "06:30 PM", batch: "Evening", plan: "Quarterly" },
];

export const scrollyDueMembers = [
  { id: "d1", name: "Karan Verma", initials: "KV", plan: "Monthly", status: "Due today", batch: "Morning" },
  { id: "d2", name: "Ananya Iyer", initials: "AI", plan: "Monthly", status: "2 days left", batch: "Evening" },
  { id: "d3", name: "Pranav Sawant", initials: "PS", plan: "Quarterly", status: "Due in 4 days", batch: "Morning" },
] as const;

export const weeklyFootfall = [
  { day: "Mon", count: 38 },
  { day: "Tue", count: 44 },
  { day: "Wed", count: 36 },
  { day: "Thu", count: 49 },
  { day: "Fri", count: 42 },
  { day: "Sat", count: 31 },
  { day: "Sun", count: 14 },
] as const;

export const accessRecentTransactions = [
  { id: "t1", member: "Rohan Kulkarni", method: "UPI", amount: 3800, date: "Dec 30" },
  { id: "t2", member: "Sneha Deshmukh", method: "Cash", amount: 1500, date: "Dec 30" },
  { id: "t3", member: "Vikram Patil", method: "UPI", amount: 1500, date: "Dec 29" },
] as const;

export const accessCalendarSnapshots: Record<number, { checkIns: number; collected: number }> = {
  24: { checkIns: 34, collected: 4800 },
  25: { checkIns: 28, collected: 3200 },
  26: { checkIns: 41, collected: 6500 },
  27: { checkIns: 39, collected: 5100 },
  28: { checkIns: 18, collected: 1500 },
  29: { checkIns: 44, collected: 7200 },
  30: { checkIns: 0, collected: 5300 },
};

export type FestivalPosterTemplate = {
  id: "ganesh" | "sankranti";
  label: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  tag: string;
  footerHours: string;
};

export const festivalPosterTemplates: FestivalPosterTemplate[] = [
  {
    id: "ganesh",
    label: "Ganesh Chaturthi",
    title: "Happy Ganesh Chaturthi",
    subtitle: "Ready-to-share vertical greeting with your gym branding.",
    image: "/posters/ganesh-chaturthi.jpg",
    alt: "Portrait Ganesh Chaturthi greeting poster for GymChakra Fitness",
    tag: "FESTIVAL SPECIAL",
    footerHours: "6 AM – 11 AM · 4 PM – 10 PM",
  },
  {
    id: "sankranti",
    label: "Makar Sankranti",
    title: "Happy Makar Sankranti",
    subtitle: "Seasonal member greeting formatted for WhatsApp Status.",
    image: "/posters/makar-sankranti.jpeg",
    alt: "Portrait Makar Sankranti greeting poster for GymChakra Fitness",
    tag: "SEASONAL GREETING",
    footerHours: "6 AM – 11 AM · 4 PM – 10 PM",
  },
];

export const scrollyChapters: { id: ScrollyChapterId; step: string; title: string; summary: string; bullet: string }[] = [
  {
    id: "revenue",
    step: "01",
    title: "Revenue & KPI",
    summary: "See active members, monthly collections, and pending dues beside searchable daily check-ins.",
    bullet: "69 active · ₹63,200 collected · ₹1,300 due",
  },
  {
    id: "members",
    step: "02",
    title: "Members",
    summary: "Browse registered members with masked demo phones, plan tiers, Active or Due status badges, and expiry dates.",
    bullet: "Search · Plan filters · Active / Due badges",
  },
  {
    id: "payments",
    step: "03",
    title: "Payment Logs",
    summary: "Filter collections by timeframe, split UPI, cash, and card totals, and preview every receipt row.",
    bullet: "₹1,99,000 all time · Due Clear · Renewal",
  },
  {
    id: "qr",
    step: "04",
    title: "Live Kiosk QR vs. Static GPS Standee",
    summary: "Prevent screenshot check-ins with a 10-second rotating screen code, or print one GPS-checked standee for reception.",
    bullet: "10s rotating timer · 120m GPS check",
  },
  {
    id: "access",
    step: "05",
    title: "One-Click Trainer Access Control",
    summary: "Flip to Trainer View to hide revenue and analytics while keeping floor attendance and due-member reminders visible.",
    bullet: "Role toggle · Hides financials for staff",
  },
];
