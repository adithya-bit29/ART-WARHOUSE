import { Package, Truck, Warehouse, ShieldCheck, Clock, Headphones } from "lucide-react";

export const services = [
  {
    id: 1,
    title: "Warehousing Solutions",
    description: "State-of-the-art storage facilities with climate control, security systems, and optimal organization for your valuable goods.",
    icon: Warehouse,
    features: ["Climate Controlled", "24/7 Security", "Inventory Management"]
  },
  {
    id: 2,
    title: "Logistics & Distribution",
    description: "Efficient transportation and distribution services ensuring your products reach their destination safely and on time.",
    icon: Truck,
    features: ["Express Delivery", "Route Optimization", "Real-time Tracking"]
  },
  {
    id: 3,
    title: "Packaging Services",
    description: "Professional packaging solutions tailored to protect your products during storage and transit.",
    icon: Package,
    features: ["Custom Packaging", "Fragile Handling", "Eco-friendly Options"]
  },
  {
    id: 4,
    title: "Quality Assurance",
    description: "Rigorous quality control processes to ensure your inventory maintains its condition throughout the supply chain.",
    icon: ShieldCheck,
    features: ["Quality Checks", "Documentation", "Compliance"]
  },
  {
    id: 5,
    title: "Express Services",
    description: "Time-sensitive solutions for urgent shipments with priority handling and expedited delivery.",
    icon: Clock,
    features: ["Same-day Dispatch", "Priority Handling", "Urgent Deliveries"]
  },
  {
    id: 6,
    title: "Customer Support",
    description: "Dedicated support team available to assist with inquiries, tracking, and custom requirements.",
    icon: Headphones,
    features: ["24/7 Support", "Dedicated Account Manager", "Custom Solutions"]
  }
];
