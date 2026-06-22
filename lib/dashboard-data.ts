export interface Invoice {
  id: string;
  number: string;
  clientName: string;
  clientEmail: string;
  type: "invoice" | "quote";
  amount: number;
  status: "draft" | "sent" | "paid" | "overdue" | "accepted" | "declined";
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface DashboardProject {
  id: string;
  title: string;
  category: string;
  location: string;
  status: "planning" | "in-progress" | "completed" | "on-hold";
  budget: number;
  startDate: string;
  endDate: string;
  description: string;
}

export const invoices: Invoice[] = [
  {
    id: "inv-001",
    number: "INV-2026-001",
    clientName: "Thabo Mokoena",
    clientEmail: "thabo.mokoena@email.com",
    type: "invoice",
    amount: 250000,
    status: "paid",
    issueDate: "2026-01-15",
    dueDate: "2026-02-15",
    items: [
      { description: "Foundation excavation & pouring", quantity: 1, unitPrice: 85000 },
      { description: "Brickwork - ground floor walls", quantity: 1, unitPrice: 95000 },
      { description: "Roof framing & tiling", quantity: 1, unitPrice: 70000 },
    ],
  },
  {
    id: "inv-002",
    number: "INV-2026-002",
    clientName: "Sarah van der Merwe",
    clientEmail: "sarah.vdm@email.com",
    type: "invoice",
    amount: 185000,
    status: "sent",
    issueDate: "2026-02-20",
    dueDate: "2026-03-20",
    items: [
      { description: "Commercial roofing installation", quantity: 1, unitPrice: 120000 },
      { description: "Ceiling installation", quantity: 1, unitPrice: 45000 },
      { description: "Waterproofing", quantity: 1, unitPrice: 20000 },
    ],
  },
  {
    id: "inv-003",
    number: "INV-2026-003",
    clientName: "James Nkosi",
    clientEmail: "james.nkosi@email.com",
    type: "invoice",
    amount: 95000,
    status: "overdue",
    issueDate: "2025-12-01",
    dueDate: "2026-01-01",
    items: [
      { description: "Interior painting - full house", quantity: 1, unitPrice: 55000 },
      { description: "Exterior painting", quantity: 1, unitPrice: 40000 },
    ],
  },
  {
    id: "qte-001",
    number: "QTE-2026-001",
    clientName: "Maria Botha",
    clientEmail: "maria.botha@email.com",
    type: "quote",
    amount: 320000,
    status: "accepted",
    issueDate: "2026-03-01",
    dueDate: "2026-04-01",
    items: [
      { description: "Full bathroom renovation", quantity: 2, unitPrice: 85000 },
      { description: "Kitchen remodel", quantity: 1, unitPrice: 150000 },
    ],
  },
  {
    id: "qte-002",
    number: "QTE-2026-002",
    clientName: "David Patel",
    clientEmail: "david.patel@email.com",
    type: "quote",
    amount: 175000,
    status: "draft",
    issueDate: "2026-03-10",
    dueDate: "2026-04-10",
    items: [
      { description: "Driveway paving", quantity: 1, unitPrice: 75000 },
      { description: "Pool paving", quantity: 1, unitPrice: 55000 },
      { description: "Garden pathway", quantity: 1, unitPrice: 45000 },
    ],
  },
  {
    id: "qte-003",
    number: "QTE-2026-003",
    clientName: "Lerato Dlamini",
    clientEmail: "lerato.dlamini@email.com",
    type: "quote",
    amount: 420000,
    status: "declined",
    issueDate: "2026-02-15",
    dueDate: "2026-03-15",
    items: [
      { description: "New home design & plans", quantity: 1, unitPrice: 80000 },
      { description: "Construction - 3 bed home", quantity: 1, unitPrice: 340000 },
    ],
  },
];

export const dashboardProjects: DashboardProject[] = [
  {
    id: "dp-001",
    title: "Modern Family Home - Germiston",
    category: "Construction",
    location: "Germiston, Gauteng",
    status: "in-progress",
    budget: 850000,
    startDate: "2026-01-10",
    endDate: "2026-07-30",
    description: "New build of a 4-bedroom modern family home with open-plan living areas and premium finishes.",
  },
  {
    id: "dp-002",
    title: "Commercial Office Park",
    category: "Construction",
    location: "Midrand, Gauteng",
    status: "planning",
    budget: 2500000,
    startDate: "2026-06-01",
    endDate: "2027-03-31",
    description: "Multi-story commercial office park with basement parking and landscaped gardens.",
  },
  {
    id: "dp-003",
    title: "Sunnyridge Home Renovation",
    category: "Renovation",
    location: "Sunnyridge, Germiston",
    status: "in-progress",
    budget: 350000,
    startDate: "2026-02-15",
    endDate: "2026-05-30",
    description: "Complete home renovation including structural extensions, new kitchen, and bathroom refurbishments.",
  },
  {
    id: "dp-004",
    title: "Industrial Warehouse Roofing",
    category: "Roofing",
    location: "Alberton, Gauteng",
    status: "completed",
    budget: 520000,
    startDate: "2025-10-01",
    endDate: "2026-01-15",
    description: "Full industrial roofing installation with cladding systems and insulation.",
  },
  {
    id: "dp-005",
    title: "Residential Driveway Paving",
    category: "Paving",
    location: "Centurion, Gauteng",
    status: "on-hold",
    budget: 120000,
    startDate: "2026-03-01",
    endDate: "2026-04-15",
    description: "Block paving for driveway, walkway and patio area.",
  },
];

export const statusColors: Record<string, string> = {
  draft: "bg-gray-100 text-gray-700",
  sent: "bg-blue-100 text-blue-700",
  paid: "bg-green-100 text-green-700",
  overdue: "bg-red-100 text-red-700",
  accepted: "bg-green-100 text-green-700",
  declined: "bg-red-100 text-red-700",
  planning: "bg-purple-100 text-purple-700",
  "in-progress": "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
  "on-hold": "bg-amber-100 text-amber-700",
};

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    minimumFractionDigits: 0,
  }).format(amount);
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
}
