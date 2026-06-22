export interface Service {
  id: string;
  title: string;
  slug: string;
  shortDesc: string;
  description: string;
  subServices: string[];
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  location: string;
  description: string;
  images: string[];
  serviceSlug: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  project?: string;
}

export const services: Service[] = [
  {
    id: "construction",
    title: "Construction & Renovations",
    slug: "construction-renovations",
    shortDesc: "Full building construction, renovations, electrical work and structural extensions",
    description:
      "Halefang Constructions is capable of handling different projects of all types and deliveries. We do all types of building renovations to existing buildings and new construction projects. Our team brings expertise in every phase of construction from foundation to finishing.",
    subServices: [
      "Building Alterations & Renovations",
      "Structural Extensions",
      "New Developments and Turnkey Projects",
      "Brick Laying & Plastering",
      "New Kitchens & Renovations",
      "Building Works & Maintenance",
      "Labour Hire",
      "Electrical Installations",
      "Generator and Inverter Installations",
      "Electrical Fencing",
    ],
    icon: "Building2",
  },
  {
    id: "painting",
    title: "Painting",
    slug: "painting",
    shortDesc: "Interior and exterior painting for residential, commercial and industrial properties",
    description:
      "Whether you need house painting services or a large commercial project, we offer a full range of painting services custom to your specific needs. Our experienced team delivers flawless finishes that transform your space.",
    subServices: [
      "House Painting",
      "Commercial Painting",
      "Industrial Painting",
      "Exterior Wall Coat Paint",
      "Specialist Decoration",
      "Long Term Programmed Painting",
      "Property Service Painting Repairs",
    ],
    icon: "Paintbrush",
  },
  {
    id: "roofing",
    title: "Roofing & Ceiling",
    slug: "roofing-ceiling",
    shortDesc: "Expert roofing installation, repairs and ceiling solutions for all property types",
    description:
      "We offer expertise and high quality installation on new projects and existing properties. From pitched roofing to industrial cladding systems, our team delivers durable, weather-tight solutions.",
    subServices: [
      "Pitched Roofing Slating & Tiling",
      "Refurbishment Projects",
      "Cedar Shingles & Shakes",
      "Single Ply Membranes",
      "Industrial Roofing & Cladding Systems",
      "Roof Repairs and De-mossing",
      "Ceiling Installations",
      "Drywalling and Insulations",
      "Tile Sealing, Repairs & Installations",
      "Ceiling Waterproofing",
    ],
    icon: "Roofing",
  },
  {
    id: "paving",
    title: "Paving & Flooring",
    slug: "paving-flooring",
    shortDesc: "Complete paving and flooring solutions including vinyl, timber, carpets and block paving",
    description:
      "We do new installation, maintenance and repairs of all flooring types. Our team is proud to provide complete custom paving services that enhance the beauty and functionality of your property.",
    subServices: [
      "Vinyl Flooring",
      "Carpet Tiling",
      "Wall to Wall Carpeting",
      "Wooden Flooring",
      "Timber Floors",
      "Concrete Floors",
      "Block Paving",
      "Driveway Paving",
      "Pool Paving",
      "Walkway and Patio Paving",
      "Commercial and Industrial Paving",
    ],
    icon: "Layers",
  },
  {
    id: "plumbing",
    title: "Plumbing",
    slug: "plumbing",
    shortDesc: "Full plumbing services from bathroom installations to general plumbing repairs",
    description:
      "Our trained staff of working professionals are available to make sure all your plumbing, central heating and gas needs are met. We handle everything from tap replacements to full bathroom refurbishments.",
    subServices: [
      "Bathroom Installations & Refurbishments",
      "Toilet, Basin, Bath and Shower Replacements",
      "Tap and Washer Installations",
      "Burst or Leaking Pipe Repairs",
      "Blocked Drain Repairs",
      "Kitchen Sink and Tap Installations",
      "Dishwasher and Washing Machine Installations",
      "Shower Pump and Power Shower Installations",
      "Gas Pipe Renewals and Upgrades",
      "Hot Water Cylinder and Tank Replacements",
      "Radiator and Towel Warmer Installations",
    ],
    icon: "Wrench",
  },
  {
    id: "house-plans",
    title: "House Plans",
    slug: "house-plans",
    shortDesc: "Professional architectural house designs and planning services",
    description:
      "Whether you're looking to build a new home, remodel an existing home, or are just looking for ideas, we provide high quality house designs, architectural resources and no-obligation advice to make it possible. We offer completely independent advice throughout the house design process.",
    subServices: [
      "New Home Designs",
      "Home Remodelling Plans",
      "Structural Extensions",
      "Custom Architectural Drawings",
      "Plan Approvals",
      "Site Analysis",
      "3D Renderings",
    ],
    icon: "Ruler",
  },
];

export const projects: Project[] = [
  {
    id: "residential-1",
    title: "Modern Family Home",
    slug: "modern-family-home",
    category: "Construction",
    location: "Germiston, Gauteng",
    description:
      "A complete new build of a modern family home featuring 4 bedrooms, open-plan living areas, and premium finishes throughout. This project was delivered on time and on budget, showcasing our commitment to quality construction.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    serviceSlug: "construction-renovations",
  },
  {
    id: "roofing-1",
    title: "Commercial Roofing Installation",
    slug: "commercial-roofing",
    category: "Roofing",
    location: "Pretoria, Gauteng",
    description:
      "Complete roofing installation for a commercial property including pitched roofing, insulation and cladding systems. High-quality materials and expert installation ensure long-lasting durability.",
    images: [
      "https://images.unsplash.com/photo-1631952112742-0f3af2b3fd42?w=800&q=80",
    ],
    serviceSlug: "roofing-ceiling",
  },
  {
    id: "renovation-1",
    title: "Full Home Renovation",
    slug: "full-home-renovation",
    category: "Renovation",
    location: "Johannesburg, Gauteng",
    description:
      "Complete transformation of an existing home including structural extensions, new kitchen, bathroom refurbishments, and fresh interior painting throughout.",
    images: [
      "https://images.unsplash.com/photo-1600566753086-00f18f5b0050?w=800&q=80",
    ],
    serviceSlug: "construction-renovations",
  },
  {
    id: "paving-1",
    title: "Driveway and Pool Paving",
    slug: "driveway-pool-paving",
    category: "Paving",
    location: "Centurion, Gauteng",
    description:
      "Complete block paving for a residential driveway and pool area. Premium materials and expert installation created a stunning outdoor entertainment space.",
    images: [
      "https://images.unsplash.com/photo-1621615619901-6f142715c6b7?w=800&q=80",
    ],
    serviceSlug: "paving-flooring",
  },
  {
    id: "plumbing-1",
    title: "Full Bathroom Refurbishment",
    slug: "bathroom-refurbishment",
    category: "Plumbing",
    location: "Midrand, Gauteng",
    description:
      "Complete bathroom refurbishment including new sanitary ware, tiling, shower installation, and plumbing upgrades. Modern design with premium finishes.",
    images: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
    ],
    serviceSlug: "plumbing",
  },
  {
    id: "painting-1",
    title: "Commercial Office Painting",
    slug: "commercial-office-painting",
    category: "Painting",
    location: "Sandton, Gauteng",
    description:
      "Full interior and exterior painting for a multi-story office building. Professional finish with premium long-lasting paint products.",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    ],
    serviceSlug: "painting",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Thabo Mokoena",
    role: "Homeowner",
    content:
      "Halefang did an incredible job building our family home. Professional, punctual, and the quality of work exceeded our expectations. Highly recommend their construction services.",
    rating: 5,
    project: "Modern Family Home",
  },
  {
    id: "2",
    name: "Sarah van der Merwe",
    role: "Property Developer",
    content:
      "We've worked with Halefang on multiple projects. Their attention to detail and ability to deliver on time makes them our go-to construction partner in Gauteng.",
    rating: 5,
    project: "Commercial Roofing Installation",
  },
  {
    id: "3",
    name: "James Nkosi",
    role: "Business Owner",
    content:
      "The team handled our office painting with minimal disruption to our business. The finish is flawless. Will definitely use them again.",
    rating: 5,
  },
  {
    id: "4",
    name: "Maria Botha",
    role: "Homeowner",
    content:
      "From house plans to completion, Halefang guided us through every step. Our dream home became a reality thanks to their expertise and dedication.",
    rating: 5,
    project: "Modern Family Home",
  },
  {
    id: "5",
    name: "David Patel",
    role: "Property Investor",
    content:
      "Excellent paving work on our investment property. The driveway and patio look stunning. Great value for money and professional service throughout.",
    rating: 4,
    project: "Driveway and Pool Paving",
  },
];

export const companyStats = [
  { label: "Years of Experience", value: "14+" },
  { label: "Projects Completed", value: "200+" },
  { label: "Happy Clients", value: "150+" },
  { label: "Awards Won", value: "1" },
];
