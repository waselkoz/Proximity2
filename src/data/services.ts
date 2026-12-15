// What Proximity builds. Drives the services panels, the inquiry form and the footer.
export const PICK_EVENT = "proximity:pick-project";

export type Service = {
  id: string;
  label: string;
  line: string;
  inside: { label: string; emoji: string }[]; // emoji: file in public/emoji
  platforms: string[];
};

export const SERVICES: Service[] = [
  {
    id: "mobile",
    label: "Mobile apps",
    line: "Apps for iPhone and Android that people keep on their home screen.",
    inside: [
      { label: "iPhone and Android", emoji: "mobile-phone" },
      { label: "Accounts and sign-in", emoji: "key" },
      { label: "Push notifications", emoji: "bell" },
      { label: "In-app payments", emoji: "credit-card" },
      { label: "Works offline", emoji: "airplane" },
      { label: "App Store and Google Play", emoji: "rocket" },
    ],
    platforms: ["iOS", "Android"],
  },
  {
    id: "websites",
    label: "Websites",
    line: "Fast company websites that explain what you do and bring in enquiries.",
    inside: [
      { label: "Edit pages yourself", emoji: "pencil" },
      { label: "Arabic, French, English", emoji: "speaking-head" },
      { label: "Forms and WhatsApp", emoji: "telephone" },
      { label: "Fast on any phone", emoji: "zap" },
      { label: "Found on Google", emoji: "magnifier" },
      { label: "Visitor analytics", emoji: "bar-chart" },
    ],
    platforms: ["Web", "Mobile web"],
  },
  {
    id: "ecommerce",
    label: "Online stores",
    line: "Stores that are easy to shop on a phone and easy to run from the back office.",
    inside: [
      { label: "Search and filters", emoji: "control-knobs" },
      { label: "Fast checkout", emoji: "cart" },
      { label: "Card or cash on delivery", emoji: "coin" },
      { label: "Order tracking", emoji: "truck" },
      { label: "Stock and promotions", emoji: "label" },
      { label: "Several languages", emoji: "globe-meridians" },
    ],
    platforms: ["Web", "iOS", "Android"],
  },
  {
    id: "webapps",
    label: "Web apps and portals",
    line: "Software your customers or your team log in to, built around how you work.",
    inside: [
      { label: "Client portals", emoji: "door" },
      { label: "Bookings and calendars", emoji: "calendar" },
      { label: "Live dashboards", emoji: "chart-up" },
      { label: "Roles and permissions", emoji: "shield" },
      { label: "Connects to your tools", emoji: "plug" },
      { label: "Secure logins, backups", emoji: "lock" },
    ],
    platforms: ["Web", "Tablet"],
  },
  {
    id: "desktop",
    label: "Desktop apps",
    line: "Programs for Windows and Mac for work that happens at a desk or a counter.",
    inside: [
      { label: "Windows and macOS", emoji: "desktop" },
      { label: "Works offline, then syncs", emoji: "arrows" },
      { label: "Printers and scanners", emoji: "printer" },
      { label: "Updates itself", emoji: "gear" },
      { label: "Fast with big data", emoji: "racing-car" },
      { label: "Signed installers", emoji: "package" },
    ],
    platforms: ["Windows", "macOS"],
  },
  {
    id: "crm",
    label: "CRMs and business tools",
    line: "One place for your clients, sales and paperwork, shaped to your business.",
    inside: [
      { label: "Clients and leads", emoji: "busts" },
      { label: "Drag-and-drop pipeline", emoji: "dividers" },
      { label: "Quotes and invoices", emoji: "receipt" },
      { label: "Team tasks", emoji: "clipboard" },
      { label: "Reports and exports", emoji: "page" },
      { label: "Spreadsheet import", emoji: "inbox" },
    ],
    platforms: ["Web", "iOS", "Android"],
  },
];

export const FEATURES = [
  { id: "accounts", label: "User accounts and login" },
  { id: "payments", label: "Online payments" },
  { id: "admin", label: "Admin dashboard" },
  { id: "languages", label: "Arabic or several languages" },
  { id: "notifications", label: "Notifications" },
  { id: "integrations", label: "Connect to my existing tools" },
];
