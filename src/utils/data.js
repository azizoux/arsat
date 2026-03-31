import {
  Search,
  Users,
  FileText,
  MessageSquare,
  BarChart3,
  Shield,
  Clock,
  Award,
  Briefcase,
  Building2,
  LayoutDashboard,
  Plus,
  Command,
  UserKey,
  Cog,
} from "lucide-react";

export const jobSeekerFreatures = [
  {
    icon: Search,
    title: "Smart Job Matching",
    description:
      "AI-powered algorithm matches you with relevant opportunities based on your skills and preferences",
  },
  {
    icon: FileText,
    title: "Resume Builder",
    description:
      "Create professional resumes with our intuitive builder and templates designed by experts.",
  },
  {
    icon: MessageSquare,
    title: "Direct Communication",
    description:
      "Connect directly with hiring menagers and recruiters through our secure messaging platform",
  },
  {
    icon: Award,
    title: "Skill Assessment",
    description:
      "Showcase your abilities with verified tests and earn badges that employers trust.",
  },
];

export const employerFeatures = [
  {
    icon: Users,
    title: "Talent Pool Access",
    description:
      "Access our vast database of pre-screened candidates and find the perfect fit for your team.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description:
      "Track your hiring performance with detailed analytics and insights on candidate engagement.",
  },
  {
    icon: Clock,
    title: "Quick Hiring",
    description:
      "Streamlined hirng process reduces time-to-hire by 60% with automated screening tools.",
  },
  {
    icon: Shield,
    title: "Verified Candiates",
    description:
      "All candidates undergo background verification to reduce you're hiring trustworthy professionals.",
  },
];
//Navigation items configuration
export const NAVIGATION_MENU = [
  { id: "regulator-dashboard", name: "Dashboard", icon: LayoutDashboard },
  { id: "command", name: "Commandes", icon: Command },
  { id: "marketor", name: "Les Marketeurs", icon: Building2 },
  { id: "autorisation", name: "Les Autorisations", icon: UserKey },
  { id: "administration", name: "Administrations", icon: Cog },
];
//Categories and job types
export const CATEGORIES = [
  { value: "Engineering", label: "Engineering" },
  { value: "Design", label: "Design" },
  { value: "Marketing", label: "Marketing" },
  { value: "Sales", label: "Sales" },
  { value: "IT & Software", label: "IT & Software" },
  { value: "Customer-service", label: "Customer Service" },
  { value: "Product", label: "Product" },
  { value: "Operations", label: "Operations" },
  { value: "Finance", label: "Fiance" },
  { value: "HR", label: "Human Resources" },
  { value: "Other", label: "Other" },
];

export const JOB_TYPES = [
  { value: "Remote", label: "Remote" },
  { value: "Full-Time", label: "Full-Time" },
  { value: "Part-Time", label: "Part-Time" },
  { value: "Contract", label: "Contract" },
  { value: "Internship", label: "Internship" },
];

export const SALARY_RANGES = [
  "Less than $1000",
  "$1000 - $15,000",
  "More than $15,000",
];

export const marketors = [
  {
    id: "op_001",
    name: "CNPCIC",
    type: "operator",
    country: "China",
    status: "active",
    licenseNumber: "LIC-CHD-001",
    contractType: "PSC",
    productionCapacity: 120000,
    complianceScore: 82,
    createdAt: "2022-01-15T00:00:00Z",
  },
  {
    id: "op_002",
    name: "ExxonMobil Chad",
    type: "operator",
    country: "USA",
    status: "active",
    licenseNumber: "LIC-CHD-002",
    contractType: "Concession",
    productionCapacity: 90000,
    complianceScore: 88,
    createdAt: "2021-06-10T00:00:00Z",
  },
  {
    id: "op_003",
    name: "PetroChad Ltd",
    type: "operator",
    country: "Chad",
    status: "active",
    licenseNumber: "LIC-CHD-003",
    contractType: "PSC",
    productionCapacity: 45000,
    complianceScore: 76,
    createdAt: "2023-03-20T00:00:00Z",
  },
  {
    id: "op_004",
    name: "Glencore Energy Chad",
    type: "operator",
    country: "Switzerland",
    status: "active",
    licenseNumber: "LIC-CHD-004",
    contractType: "PSC",
    productionCapacity: 60000,
    complianceScore: 80,
    createdAt: "2020-11-05T00:00:00Z",
  },
  {
    id: "op_005",
    name: "TotalEnergies Chad",
    type: "operator",
    country: "France",
    status: "active",
    licenseNumber: "LIC-CHD-005",
    contractType: "Concession",
    productionCapacity: 75000,
    complianceScore: 91,
    createdAt: "2019-08-12T00:00:00Z",
  },
  {
    id: "op_006",
    name: "Savannah Energy Chad",
    type: "operator",
    country: "UK",
    status: "active",
    licenseNumber: "LIC-CHD-006",
    contractType: "PSC",
    productionCapacity: 30000,
    complianceScore: 79,
    createdAt: "2022-07-01T00:00:00Z",
  },
  {
    id: "op_007",
    name: "Caracal Energy Chad",
    type: "operator",
    country: "Canada",
    status: "suspended",
    licenseNumber: "LIC-CHD-007",
    contractType: "PSC",
    productionCapacity: 20000,
    complianceScore: 65,
    createdAt: "2018-04-18T00:00:00Z",
  },
  {
    id: "op_008",
    name: "Oryx Petroleum Chad",
    type: "operator",
    country: "UAE",
    status: "under_review",
    licenseNumber: "LIC-CHD-008",
    contractType: "PSC",
    productionCapacity: 35000,
    complianceScore: 70,
    createdAt: "2023-09-10T00:00:00Z",
  },
  {
    id: "op_009",
    name: "SHT Exploration",
    type: "operator",
    country: "Chad",
    status: "active",
    licenseNumber: "LIC-CHD-009",
    contractType: "PSC",
    productionCapacity: 25000,
    complianceScore: 85,
    createdAt: "2021-12-01T00:00:00Z",
  },
  {
    id: "op_010",
    name: "Africa Oil Corp Chad",
    type: "operator",
    country: "Canada",
    status: "active",
    licenseNumber: "LIC-CHD-010",
    contractType: "PSC",
    productionCapacity: 40000,
    complianceScore: 78,
    createdAt: "2022-05-22T00:00:00Z",
  },
];
