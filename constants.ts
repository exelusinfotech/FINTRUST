import { 
  Calculator, 
  FileCheck, 
  BarChart3, 
  Briefcase, 
  Scale, 
  ShieldCheck, 
  Users, 
  Award,
  Clock,
  CheckCircle2
} from "lucide-react";
import { Service, TeamMember, BlogPost, Testimonial, Stat } from "./types";

export const FIRM_DETAILS = {
  name: "FinTrust & Associates",
  tagline: "Trusted Chartered Accountants for Smart Financial Decisions",
  address: "101 Financial District, Business Bay, Metropolis, NY 10012",
  phone: "+1 (555) 123-4567",
  email: "consult@fintrust.com",
  foundedYear: 1998
};

export const SERVICES: Service[] = [
  {
    id: "tax-planning",
    title: "Income Tax Filing & Planning",
    shortDescription: "Strategic tax planning and accurate filing for individuals and corporations.",
    fullDescription: "Navigate the complexities of direct taxation with our expert guidance. We ensure full compliance while optimizing your tax liabilities through legal and strategic planning.",
    benefits: ["Minimize tax liability", "Timely compliance", "Audit risk reduction"],
    targetAudience: "High Net-worth Individuals, SMEs, Corporates",
    icon: Calculator
  },
  {
    id: "audit-assurance",
    title: "Auditing & Assurance",
    shortDescription: "Independent financial audits ensuring transparency and regulatory compliance.",
    fullDescription: "Our audit services provide stakeholders with confidence in the accuracy of your financial statements. We follow rigorous international standards to deliver high-quality assurance.",
    benefits: ["Enhanced credibility", "Error detection", "Regulatory compliance"],
    targetAudience: "Corporates, Non-profits, Startups",
    icon: ShieldCheck
  },
  {
    id: "gst-compliance",
    title: "GST Registration & Returns",
    shortDescription: "End-to-end Goods & Service Tax compliance and filing solutions.",
    fullDescription: "From initial registration to monthly filings and annual returns, we handle the entire GST lifecycle to ensure your business remains compliant and avoids penalties.",
    benefits: ["Seamless input tax credit", "Penalty avoidance", "Expert representation"],
    targetAudience: "Traders, Manufacturers, Service Providers",
    icon: FileCheck
  },
  {
    id: "incorporation",
    title: "Company Incorporation",
    shortDescription: "Seamless business setup services for startups and subsidiaries.",
    fullDescription: "Start your business journey on the right foot. We assist with entity selection (LLP, Pvt Ltd, OPC), drafting deeds, and obtaining all necessary licenses.",
    benefits: ["Fast turnaround", "Legal structuring advice", "Post-incorporation support"],
    targetAudience: "Entrepreneurs, Foreign Subsidiaries",
    icon: Briefcase
  },
  {
    id: "advisory",
    title: "Advisory & Consulting",
    shortDescription: "Financial growth strategies and business valuation services.",
    fullDescription: "Beyond numbers, we offer strategic advice to help grow your business. This includes mergers & acquisitions support, due diligence, and financial restructuring.",
    benefits: ["Data-driven insights", "Growth roadmaps", "Risk management"],
    targetAudience: "Growing Businesses, Investors",
    icon: BarChart3
  },
  {
    id: "compliance",
    title: "Regulatory Compliance",
    shortDescription: "Adherence to ROC, FEMA, and other statutory regulations.",
    fullDescription: "Stay compliant with the ever-changing regulatory landscape. We manage ROC filings, secretarial compliance, and cross-border transaction reporting.",
    benefits: ["Legal safety", "Good corporate governance", "Peace of mind"],
    targetAudience: "Private Limited Companies, MNCs",
    icon: Scale
  }
];

export const TEAM: TeamMember[] = [
  {
    id: "t1",
    name: "Rajesh Verma",
    role: "Senior Partner",
    qualifications: "FCA, DISA, B.Com (Hons)",
    bio: "With over 25 years of experience, Rajesh leads the Audit and Assurance division. He is a renowned expert in forensic accounting.",
    imageUrl: "https://picsum.photos/id/1059/400/400"
  },
  {
    id: "t2",
    name: "Sarah Jenkins",
    role: "Managing Partner",
    qualifications: "FCA, CPA (USA), MBA",
    bio: "Sarah specializes in International Taxation and Cross-border mergers. She brings a global perspective to local challenges.",
    imageUrl: "https://picsum.photos/id/1062/400/400"
  },
  {
    id: "t3",
    name: "Amit Patel",
    role: "Associate Director",
    qualifications: "ACA, LLB",
    bio: "Amit handles the Corporate Law and Litigation wing, ensuring clients are protected in complex legal-financial matters.",
    imageUrl: "https://picsum.photos/id/1005/400/400"
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: "b1",
    title: "Understanding the New Tax Regime vs Old Regime",
    excerpt: "A comprehensive analysis of which tax regime benefits salaried employees the most for the upcoming financial year.",
    date: "October 15, 2023",
    author: "Rajesh Verma",
    category: "Taxation",
    imageUrl: "https://picsum.photos/id/20/600/400"
  },
  {
    id: "b2",
    title: "5 Compliance Checklists for Startups",
    excerpt: "Don't get caught off guard. Here are the mandatory filings every new Private Limited company must know.",
    date: "September 28, 2023",
    author: "Amit Patel",
    category: "Compliance",
    imageUrl: "https://picsum.photos/id/180/600/400"
  },
  {
    id: "b3",
    title: "The Role of Forensic Audit in Fraud Detection",
    excerpt: "How modern accounting practices are evolving to detect and prevent corporate fraud effectively.",
    date: "September 10, 2023",
    author: "Sarah Jenkins",
    category: "Audit",
    imageUrl: "https://picsum.photos/id/160/600/400"
  }
];

export const STATS: Stat[] = [
  { label: "Years of Experience", value: "25+", icon: Clock },
  { label: "Clients Served", value: "500+", icon: Users },
  { label: "Accuracy Rate", value: "99.9%", icon: CheckCircle2 },
  { label: "Awards Won", value: "15", icon: Award },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test1",
    clientName: "Michael Ross",
    company: "Apex Tech Solutions",
    text: "FinTrust transformed our financial structure. Their strategic advice during our funding round was invaluable."
  },
  {
    id: "test2",
    clientName: "Priya Sharma",
    company: "GreenLeaf Organics",
    text: "Professional, timely, and incredibly knowledgeable. They handle our complex tax filings with ease."
  }
];