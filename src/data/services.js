import {
  House,
  GraduationCap,
  CarFront,
  Landmark,
  Plane,
  ClipboardCheck,
  MapPin,
  Building2,
  Sofa,
  BookOpenCheck
} from "lucide-react";
import {
  localities,
  rentalProperties,
  purchaseProperties,
  nriHousingServices,
  homeSetupServices,
  researchSources
} from "./relocationData";

export const housingTabs = [
  {
    id: "localities",
    label: "City & Locality Info",
    icon: MapPin,
    count: localities.length,
    description:
      "Compare 25 Indian cities across hospitals, schools, malls, public transport, airports and employment hubs."
  },
  {
    id: "rentals",
    label: "Rental Properties",
    icon: House,
    count: rentalProperties.length,
    description:
      "Browse benchmark monthly rents, security deposits, maintenance, furnishing and NRI enquiry availability."
  },
  {
    id: "purchase",
    label: "Purchase & RERA",
    icon: Landmark,
    count: purchaseProperties.length,
    description:
      "Review price per sq.ft., estimated purchase prices, maintenance costs and official state RERA portals."
  },
  {
    id: "management",
    label: "NRI Management",
    icon: Building2,
    count: nriHousingServices.length,
    description:
      "Discover end-to-end property management firms, real estate portals and documentation assistance providers."
  },
  {
    id: "setup",
    label: "Home Setup",
    icon: Sofa,
    count: homeSetupServices.length,
    description:
      "Find furniture and appliance rentals, deep cleaning, painting, interiors and fiber broadband internet."
  },
  {
    id: "sources",
    label: "Sources & RERA",
    icon: BookOpenCheck,
    count: researchSources.length,
    description:
      "Access verified real estate portals, NRI service websites and official state RERA regulatory links."
  }
];

export const services = [
  {
    id: "housing",
    icon: House,
    number: "01",
    title: "Housing",
    status: "live",
    badge: "Live · 25 Cities",
    description:
      "Explore 25 Indian cities, rental and purchase benchmarks, RERA portals, NRI management and home setup services.",
    link: "Explore Housing",
    href: "#dashboard/housing"
  },
  {
    id: "education",
    icon: GraduationCap,
    number: "02",
    title: "Education",
    status: "planned",
    badge: "Coming Soon",
    description:
      "Explore schools, admission information and education opportunities for your family.",
    link: "Open Education",
    href: "#dashboard/education",
    relatedHousingTab: "localities",
    relatedLabel: "Browse nearby schools across 25 cities"
  },
  {
    id: "transportation",
    icon: CarFront,
    number: "03",
    title: "Transportation",
    status: "planned",
    badge: "Coming Soon",
    description:
      "Understand public transport options, airport connectivity and local travel planning.",
    link: "Open Transportation",
    href: "#dashboard/transportation",
    relatedHousingTab: "localities",
    relatedLabel: "Browse transit & airport info across 25 cities"
  },
  {
    id: "banking",
    icon: Landmark,
    number: "04",
    title: "Banking & Documentation",
    status: "planned",
    badge: "Coming Soon",
    description:
      "Learn about NRI banking, important documents, RERA portals and essential procedures.",
    link: "Open Banking & Docs",
    href: "#dashboard/banking",
    relatedHousingTab: "sources",
    relatedLabel: "View official RERA portals & sources"
  },
  {
    id: "planner",
    icon: Plane,
    number: "05",
    title: "Relocation Planner",
    status: "planned",
    badge: "Coming Soon",
    description:
      "Organise your move with a structured plan covering every important step of returning to India.",
    link: "Open Planner",
    href: "#dashboard/planner"
  },
  {
    id: "checklist",
    icon: ClipboardCheck,
    number: "06",
    title: "Moving Checklist",
    status: "planned",
    badge: "Coming Soon",
    description:
      "Keep track of important tasks and monitor your relocation progress before moving back.",
    link: "Open Checklist",
    href: "#dashboard/checklist"
  }
];
