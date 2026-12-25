export const SERVICE_PACKAGES = [
  {
    name: "Find",
    focus: "Tenant search",
    summary: "We market your home, check references and prepare the tenancy. You take over after the first rent payment.",
  },
  {
    name: "Collect",
    focus: "Rent collection",
    summary: "We find your tenants, collect rent and follow up on arrears. You look after the property day to day.",
  },
  {
    name: "Full",
    focus: "Management",
    summary: "A dedicated contact handles rent, inspections and repairs, from the first viewing to check-out.",
  },
  {
    name: "Portfolio",
    focus: "Multiple homes",
    summary: "Get the same services as Full across your properties, including inspections and annual condition summaries.",
  },
] as const;

type Availability = "✓" | "–" | "OPT" | "SOON";
type ServiceRow = [string, Availability, Availability, Availability, Availability];

export const LANDLORD_SERVICES: ServiceRow[] = [
  ["Property appraisal, advertising and viewings", "✓", "✓", "✓", "✓"],
  ["Referencing, checks and tenancy preparation", "✓", "✓", "✓", "✓"],
  ["Initial inventory and first rent collection", "✓", "✓", "✓", "✓"],
  ["Deposit collection and registration", "✓", "✓", "✓", "✓"],
  ["Utility / council tax notifications", "–", "✓", "✓", "✓"],
  ["Ongoing rent collection and statements", "–", "✓", "✓", "✓"],
  ["Arrears monitoring and follow-up", "–", "✓", "✓", "✓"],
  ["Dedicated management contact", "–", "–", "✓", "✓"],
  ["Compliance guidance and reminders", "–", "–", "✓", "✓"],
  ["Six-monthly property inspections", "–", "–", "✓", "✓"],
  ["Repairs and contractor coordination", "–", "–", "✓", "✓"],
  ["End-of-tenancy check-out", "–", "–", "✓", "✓"],
  ["Deposit resolution assistance", "–", "OPT", "✓", "✓"],
  ["Key holding and access coordination", "–", "–", "✓", "✓"],
  ["Annual property condition summary", "–", "–", "✓", "✓"],
  ["Maintenance tracking via our portal", "–", "–", "✓", "✓"],
  ["Landlord portal access", "–", "–", "SOON", "SOON"],
];

export const ADDITIONAL_CHARGES = [
  ["Energy Performance Certificate (EPC)", "£95"],
  ["Gas safety certificate", "£90"],
  ["Legionella risk assessment", "At cost"],
  ["Deposit protection certificate", "£20 annually or separate re-protection event"],
  ["Contractor administration", "20% of final invoice, where applicable"],
  ["Major works project management", "20% of invoice, separately agreed"],
  ["Additional property attendance", "£15 per additional visit"],
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Free Rental Valuation",
    description:
      "We visit your property in Nottinghamshire or Sutton in Ashfield to provide an honest, data-backed rental appraisal.",
  },
  {
    step: "02",
    title: "Targeted Marketing & Viewings",
    description:
      "High-clarity photography, compelling listings, and accompanied viewings scheduled around prospective tenants.",
  },
  {
    step: "03",
    title: "Rigorous Tenant Vetting",
    description:
      "Comprehensive referencing, affordability checks, previous landlord verification, and UK Right to Rent compliance.",
  },
  {
    step: "04",
    title: "Stress-Free Management",
    description:
      "Transparent statements, protected deposits, scheduled inspections, and responsive local maintenance.",
  },
];

export const COMPLIANCE_ITEMS = [
  {
    code: "my|deposits",
    title: "Tenancy Deposit Protection",
    description:
      "Every tenant deposit is legally registered and safeguarded within 30 days.",
  },
  {
    code: "CP12 & EICR",
    title: "Gas & Electrical Safety",
    description:
      "Annual Gas Safety certificates and 5-year EICR inspections tracked automatically.",
  },
  {
    code: "EPC & R2R",
    title: "EPC & Right to Rent",
    description:
      "Full Energy Performance Certificate checks and statutory Right to Rent verification.",
  },
  {
    code: "UKALA · NRLA",
    title: "Accredited Standards",
    description:
      "Backed by Client Money Protection (CMP) and the Property Redress Scheme (PRS).",
  },
];
