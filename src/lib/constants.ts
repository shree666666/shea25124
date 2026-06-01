import type { Service, TeamMember, Testimonial, NavItem } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "General Dentistry", href: "/services#general" },
      { label: "Cosmetic Dentistry", href: "/services#cosmetic" },
      { label: "Orthodontics", href: "/services#orthodontics" },
      { label: "Emergency Care", href: "/services#emergency" },
      { label: "Dental Implants", href: "/services#implants" },
      { label: "Children's Dentistry", href: "/services#children" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const CLINIC_INFO = {
  name: "Universal Dental Centre",
  tagline: "Your Smile, Our Priority",
  rating: 4.8,
  reviewCount: 312,
  phone: "(02) 9688 8070",
  email: "info@universaldentalcentre.com.au",
  address: "Shop 5/1 Darcy Road, Westmead NSW 2145",
  suburb: "Westmead / Oatlands",
  city: "Sydney, NSW",
  hours: {
    monday: "8:00 AM – 6:00 PM",
    tuesday: "8:00 AM – 6:00 PM",
    wednesday: "8:00 AM – 6:00 PM",
    thursday: "8:00 AM – 7:00 PM",
    friday: "8:00 AM – 5:00 PM",
    saturday: "9:00 AM – 3:00 PM",
    sunday: "Closed",
  },
  googleMapsUrl:
    "https://maps.google.com/?q=Universal+Dental+Centre+Westmead+NSW",
  features: [
    "HICAPS On-Site",
    "All Health Funds Accepted",
    "Interest-Free Payment Plans",
    "Child Dental Benefits",
    "Emergency Appointments",
    "Wheelchair Accessible",
  ],
};

export const SERVICES: Service[] = [
  {
    id: "general",
    title: "General Dentistry",
    description:
      "Comprehensive routine care to keep your teeth healthy and strong. We focus on prevention and early detection to save you time and money.",
    icon: "tooth",
    features: [
      "Routine check-ups & cleans",
      "Dental X-rays",
      "Fillings & restorations",
      "Root canal treatment",
      "Tooth extractions",
      "Gum disease treatment",
    ],
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    description:
      "Transform your smile with our advanced cosmetic treatments. Achieve the confident, radiant smile you've always dreamed of.",
    icon: "sparkles",
    features: [
      "Teeth whitening (in-chair & take-home)",
      "Porcelain veneers",
      "Smile makeovers",
      "Composite bonding",
      "Tooth contouring",
      "Gum contouring",
    ],
  },
  {
    id: "orthodontics",
    title: "Orthodontics",
    description:
      "Straighten your teeth discreetly and comfortably. We offer both traditional and clear aligner options to suit your lifestyle.",
    icon: "aligncenter",
    features: [
      "Invisalign clear aligners",
      "Traditional metal braces",
      "Ceramic braces",
      "Retainers",
      "Teeth alignment assessment",
      "Adult orthodontics",
    ],
  },
  {
    id: "implants",
    title: "Dental Implants",
    description:
      "Permanent, natural-looking tooth replacement solutions. Dental implants restore your smile and confidence for life.",
    icon: "shield",
    features: [
      "Single tooth implants",
      "Multiple tooth implants",
      "All-on-4 implants",
      "Implant-supported dentures",
      "Bone grafting",
      "3D implant planning",
    ],
  },
  {
    id: "emergency",
    title: "Emergency Care",
    description:
      "Dental emergencies don't wait — neither do we. Same-day emergency appointments available to relieve your pain fast.",
    icon: "zap",
    features: [
      "Same-day emergency slots",
      "Toothache relief",
      "Broken tooth repair",
      "Lost filling replacement",
      "Dental trauma management",
      "After-hours advice line",
    ],
  },
  {
    id: "children",
    title: "Children's Dentistry",
    description:
      "Gentle, child-friendly dental care in a fun, welcoming environment. We build positive dental habits for life.",
    icon: "heart",
    features: [
      "Child Dental Benefits Schedule",
      "Preventive sealants",
      "Fluoride treatments",
      "Mouthguards",
      "Orthodontic assessment",
      "Early intervention",
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Dr. Sarah Chen",
    title: "Principal Dentist & Clinic Director",
    bio: "Dr. Chen brings over 15 years of experience in general and cosmetic dentistry. Her gentle approach and passion for patient comfort have made her a trusted name in the Westmead community.",
    image: "/images/team-1.jpg",
    qualifications: ["BDSc (Hons) USyd", "MRACDS", "Invisalign Certified"],
  },
  {
    name: "Dr. Amir Patel",
    title: "Orthodontist & Implant Specialist",
    bio: "Dr. Patel specialises in orthodontics and dental implants. With advanced training in both disciplines, he helps patients achieve functional and beautiful smiles.",
    image: "/images/team-2.jpg",
    qualifications: ["BDS Melb", "GradDipOrtho", "MScImpl"],
  },
  {
    name: "Dr. Emma Williams",
    title: "Paediatric & General Dentist",
    bio: "Dr. Williams is passionate about children's dental health. Her warm, playful demeanour puts even the most anxious young patients at ease.",
    image: "/images/team-3.jpg",
    qualifications: ["BDSc USyd", "GradCertPaedDent", "CDBS Provider"],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Jessica T.",
    rating: 5,
    review:
      "Absolutely the best dental experience I've ever had. Dr. Chen made me feel so comfortable — no judgment, no pain, and my smile looks incredible after the whitening treatment!",
    date: "November 2024",
    service: "Teeth Whitening",
  },
  {
    id: 2,
    name: "Michael R.",
    rating: 5,
    review:
      "I was terrified of dentists but the team here completely changed my perception. The clinic is spotless, the staff are lovely, and my implant looks and feels completely natural.",
    date: "October 2024",
    service: "Dental Implant",
  },
  {
    id: 3,
    name: "Priya S.",
    rating: 5,
    review:
      "Brought both my kids here and they actually WANT to come back. Dr. Williams is amazing with children. The waiting room even has tablets to keep them entertained!",
    date: "September 2024",
    service: "Children's Dentistry",
  },
  {
    id: 4,
    name: "David K.",
    rating: 5,
    review:
      "Emergency cracked tooth on a Saturday morning — they saw me within 2 hours. Professional, fast, and the repair is seamless. Highly recommend for any dental emergency.",
    date: "August 2024",
    service: "Emergency Care",
  },
  {
    id: 5,
    name: "Sophie L.",
    rating: 5,
    review:
      "My Invisalign journey with Dr. Patel has been amazing. Clear communication at every step, results better than expected, and the team always made time for my questions.",
    date: "July 2024",
    service: "Invisalign",
  },
  {
    id: 6,
    name: "James W.",
    rating: 4,
    review:
      "Great clinic with a fantastic team. Parking can be a little tricky during peak times but the quality of care more than makes up for it. Very reasonable pricing too.",
    date: "June 2024",
    service: "General Check-up",
  },
];

export const STATS = [
  { value: "4.8★", label: "Google Rating", sublabel: "312+ Reviews" },
  { value: "15+", label: "Years Experience", sublabel: "Serving Westmead" },
  { value: "10k+", label: "Happy Patients", sublabel: "And counting" },
  { value: "6", label: "Expert Dentists", sublabel: "Specialists on staff" },
];

export const WHY_CHOOSE_US = [
  {
    icon: "award",
    title: "Highly Rated & Trusted",
    description:
      "4.8 stars from over 312 Google reviews. Our patients speak for themselves.",
  },
  {
    icon: "clock",
    title: "Flexible Hours",
    description:
      "Open 6 days a week with early morning and late evening appointments available.",
  },
  {
    icon: "creditcard",
    title: "All Health Funds",
    description:
      "We accept all major health funds with HICAPS on-site for instant claims.",
  },
  {
    icon: "zap",
    title: "Same-Day Emergencies",
    description:
      "Dental pain can't wait. We always reserve slots for urgent cases.",
  },
  {
    icon: "users",
    title: "Family-Friendly",
    description:
      "Care for the whole family under one roof — from toddlers to seniors.",
  },
  {
    icon: "shield",
    title: "Latest Technology",
    description:
      "Digital X-rays, 3D scanning, and the latest treatment techniques for optimal outcomes.",
  },
];
