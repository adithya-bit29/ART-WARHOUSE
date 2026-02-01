import { Shield, Zap, Users, BarChart3, Globe, Award } from "lucide-react";

export const features = [
  {
    id: 1,
    title: "Advanced Security",
    description: "Multi-layered security systems including CCTV surveillance, biometric access, and 24/7 security personnel.",
    icon: Shield,
    stats: "99.9% Security Rating"
  },
  {
    id: 2,
    title: "Fast Processing",
    description: "Streamlined processes ensure quick turnaround times for all storage and logistics operations.",
    icon: Zap,
    stats: "2hr Average Processing"
  },
  {
    id: 3,
    title: "Expert Team",
    description: "Highly trained professionals with years of experience in warehousing and logistics.",
    icon: Users,
    stats: "50+ Trained Staff"
  },
  {
    id: 4,
    title: "Real-time Tracking",
    description: "Advanced tracking systems provide complete visibility of your inventory at all times.",
    icon: BarChart3,
    stats: "100% Transparency"
  },
  {
    id: 5,
    title: "Pan-India Network",
    description: "Strategic locations across India ensuring efficient distribution to all major cities.",
    icon: Globe,
    stats: "15+ Locations"
  },
  {
    id: 6,
    title: "Certified Operations",
    description: "ISO certified processes ensuring international standards in all operations.",
    icon: Award,
    stats: "ISO 9001:2015"
  }
];

export const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "500+", label: "Happy Clients" },
  { value: "50,000", label: "Sq Ft Warehouse" },
  { value: "99.9%", label: "On-time Delivery" }
];
