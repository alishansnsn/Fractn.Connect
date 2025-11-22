
export const USERS = [
  {
    id: 1,
    name: "Alexander Vane",
    role: "Fractional CFO",
    headline: "Ex-Goldman Sachs | IPO Specialist",
    rate: 8500,
    bio: "Strategic financial leader with 15 years of experience guiding tech startups through Series B and C rounds. Specialized in financial modeling, investor relations, and exit strategies.",
    experience: [
      "CFO at TechFlow (Acquired for $200M)",
      "VP Finance at SolarGrid",
      "Associate at Goldman Sachs"
    ],
    tags: ["SaaS", "Fintech", "IPO Prep"],
    status: "active",
    availability: "Immediate",
    location: "New York, NY",
    education: "MBA, Wharton"
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "Fractional CTO",
    headline: "AI/ML Infrastructure | Ex-Google DeepMind",
    rate: 12000,
    bio: "Technical visionary focused on scalable AI architecture. I help companies transition from prototype to production-grade machine learning systems.",
    experience: [
      "Senior Staff Engineer at Google DeepMind",
      "CTO at NeuroLink",
      "Architect at Palantir"
    ],
    tags: ["AI/ML", "Infrastructure", "Python"],
    status: "available",
    availability: "2 weeks notice",
    location: "San Francisco, CA",
    education: "PhD CS, Stanford"
  },
  {
    id: 3,
    name: "Marcus Thorne",
    role: "Fractional CMO",
    headline: "Brand Strategy | Luxury & Consumer",
    rate: 9500,
    bio: "Brand architect for modern luxury. I build narratives that resonate with high-net-worth individuals and aspiring consumers alike.",
    experience: [
      "CMO at Velour",
      "Brand Director at LVMH",
      "Strategy Lead at Ogilvy"
    ],
    tags: ["Luxury", "Brand Strategy", "D2C"],
    status: "available",
    availability: "Immediate",
    location: "London, UK",
    education: "BA, Central Saint Martins"
  },
  {
    id: 4,
    name: "Elena Rodriguez",
    role: "Fractional CPO",
    headline: "Product Growth & Retention | Ex-Spotify",
    rate: 10500,
    bio: "Product leader obsessed with user retention and growth loops. I help scale product teams and define product-market fit for Series A startups.",
    experience: [
      "VP Product at Spotify",
      "Head of Product at Headspace",
      "PM at Uber"
    ],
    tags: ["PLG", "Consumer Apps", "Retention"],
    status: "active",
    availability: "1 month waitlist",
    location: "Stockholm, SE",
    education: "MSc, KTH Royal Institute"
  },
  {
    id: 5,
    name: "David Kim",
    role: "Fractional CRO",
    headline: "Enterprise Sales Systems | B2B SaaS",
    rate: 11000,
    bio: "I build revenue engines. From setting up Salesforce to hiring your first 10 AEs, I operationalize your path to $10M ARR.",
    experience: [
      "CRO at SalesLoft",
      "VP Sales at Datadog",
      "Director at Oracle"
    ],
    tags: ["B2B Sales", "RevOps", "GTM Strategy"],
    status: "available",
    availability: "Immediate",
    location: "Austin, TX",
    education: "MBA, Kellogg"
  }
];

export const CONTRACTS = [
  {
    id: 101,
    talentName: "Alexander Vane",
    role: "Fractional CFO",
    rate: 8500,
    startDate: "Oct 1, 2024",
    endDate: "Oct 1, 2025",
    status: "Active",
    progress: 75,
    documents: ["Contract_Vane_Signed.pdf", "NDA_Vane.pdf", "Q4_Financial_Plan.pdf"]
  },
  {
    id: 102,
    talentName: "Elena Rodriguez",
    role: "Fractional CPO",
    rate: 10500,
    startDate: "Nov 15, 2024",
    endDate: "Nov 15, 2025",
    status: "Pending",
    progress: 0,
    documents: ["Contract_Rodriguez_Draft.pdf"]
  }
];

export const MESSAGES = [
  {
    id: 1,
    sender: "Sarah Chen",
    role: "Fractional CTO",
    content: "I've reviewed the technical architecture for the new migration. We should schedule a deeper dive into the database schema changes.",
    time: "10:42 AM",
    unread: true,
    avatarId: 2
  },
  {
    id: 2,
    sender: "Alexander Vane",
    role: "Fractional CFO",
    content: "The Q3 financial projections are ready for your review. I've updated the burn rate calculations based on the new hiring plan.",
    time: "Yesterday",
    unread: false,
    avatarId: 1
  },
  {
    id: 3,
    sender: "Marcus Thorne",
    role: "Fractional CMO",
    content: "Drafted the new brand guidelines. Let me know if the tone feels right for the target demographic.",
    time: "Oct 24",
    unread: false,
    avatarId: 3
  }
];

export const RECENT_ACTIVITY = [
  {
    id: 1,
    type: "contract",
    message: "Contract signed with Alexander Vane",
    time: "2 hours ago"
  },
  {
    id: 2,
    type: "payment",
    message: "Invoice #1024 processed ($8,500)",
    time: "5 hours ago"
  },
  {
    id: 3,
    type: "message",
    message: "New message from Sarah Chen",
    time: "10:42 AM"
  },
  {
    id: 4,
    type: "system",
    message: "Q3 Financial Report generated",
    time: "Yesterday"
  }
];
