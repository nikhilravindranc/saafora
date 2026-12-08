const SAAFORA_SOLUTIONS = [
  {
    title: "Façade & Exterior Solutions",
    tagline: "Shaping the building envelope.",
    image: "assets/img/solutions/01-facade.jpg",
    icon: `<path d="M6 27V9l6-4 6 4v18" stroke="currentColor" stroke-width="1.4"/><path d="M18 27V13l4-2 4 2v14" stroke="currentColor" stroke-width="1.4"/><path d="M9 27V15h6v12" stroke="currentColor" stroke-width="1.4"/>`,
    items: ["ACP Cladding", "Structural Glazing", "Spider Glazing", "Glass Façades", "HPL Cladding", "Aluminium Façade Systems", "Louvers", "Exterior Architectural Fabrication"]
  },
  {
    title: "Windows & Doors",
    tagline: "Performance, proportion and natural light.",
    image: "assets/img/solutions/02-windows-doors.jpg",
    icon: `<rect x="6" y="7" width="9" height="18" rx="0.5" stroke="currentColor" stroke-width="1.4"/><path d="M10.5 7v18" stroke="currentColor" stroke-width="1.4"/><rect x="18" y="7" width="8" height="18" rx="0.5" stroke="currentColor" stroke-width="1.4"/><path d="M25 12l-2.5 2 2.5 2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`,
    items: ["uPVC Windows & Doors", "Aluminium Windows & Doors", "Heavy-Duty Aluminium Sliding Systems", "Multi-Track Systems", "Folding Doors", "Glass Doors", "Ventilators", "Mesh Systems"]
  },
  {
    title: "Glass Solutions",
    tagline: "Glass, engineered for architecture.",
    image: "assets/img/solutions/03-glass.jpg",
    icon: `<rect x="7" y="6" width="18" height="20" rx="0.5" stroke="currentColor" stroke-width="1.4"/><path d="M7 12h18M7 18h18M13 6v20M19 6v20" stroke="currentColor" stroke-width="1"/>`,
    items: ["Structural Glazing", "Spider Glazing", "Toughened Glass", "Glass Partitions", "Glass Doors", "Railings", "Balustrades", "Shower Enclosures", "Skylights", "Architectural Glass Works"]
  },
  {
    title: "Ceiling Solutions",
    tagline: "Designed above. Finished with precision.",
    image: "assets/img/solutions/04-ceiling.jpg",
    icon: `<path d="M6 10h20M6 10v3M12 10v3M18 10v3M24 10v3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M9 22V13M23 22V13" stroke="currentColor" stroke-width="1.4"/><path d="M9 22h14" stroke="var(--color-taupe)" stroke-width="1.4"/>`,
    items: ["Gypsum False Ceilings", "PVC False Ceilings", "PVC Paneling", "WPVC Systems", "Grid & Metal Ceilings", "Decorative Ceilings", "Panel-Based Solutions"]
  },
  {
    title: "Wall & Surface Solutions",
    tagline: "Surfaces that complete the space.",
    image: "assets/img/solutions/05-wall.jpg",
    icon: `<rect x="6" y="6" width="20" height="20" rx="0.5" stroke="currentColor" stroke-width="1.4"/><path d="M6 13h9M15 13v13M6 20h20" stroke="currentColor" stroke-width="1"/><path d="M20 6v7M6 6v7" stroke="var(--color-taupe)" stroke-width="1"/>`,
    items: ["Gypsum Wall Systems", "Gypsum Partitions", "PVC Wall Paneling", "WPVC Wall Paneling", "Decorative Cladding", "Interior Wall Finishing", "Exterior Wall Finishing"]
  },
  {
    title: "Gypsum Plastering",
    tagline: "Smooth, true walls and ceilings.",
    image: "assets/img/solutions/05-wall.jpg",
    icon: `<rect x="6" y="9" width="20" height="14" rx="0.5" stroke="currentColor" stroke-width="1.4"/><path d="M6 23h20" stroke="var(--color-taupe)" stroke-width="1.4"/><path d="M10 16h12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M10 19.5h8" stroke="var(--color-taupe)" stroke-width="1.4" stroke-linecap="round"/>`,
    items: ["Interior Wall Plastering", "Ceiling Plastering", "Machine-Applied Gypsum Plaster", "Smooth Finish Walls", "Ready-for-Paint Surfaces", "Residential & Commercial Plastering"]
  },
  {
    title: "Interior Solutions",
    tagline: "Functional spaces, thoughtfully finished.",
    image: "assets/img/solutions/06-interior.jpg",
    icon: `<rect x="7" y="9" width="18" height="14" rx="0.5" stroke="currentColor" stroke-width="1.4"/><path d="M7 16h18" stroke="currentColor" stroke-width="1.4"/><path d="M12 16v7M20 16v7" stroke="currentColor" stroke-width="1"/><circle cx="10" cy="12.5" r="0.9" fill="var(--color-taupe)"/><circle cx="22" cy="19.5" r="0.9" fill="var(--color-taupe)"/>`,
    items: ["Modular Kitchens", "Kitchen Interiors", "Cabinets", "Utility Units", "Wardrobes", "Aluminium Wardrobes", "Custom Storage Solutions"]
  },
  {
    title: "Partition Solutions",
    tagline: "Define spaces without compromising openness.",
    image: "assets/img/solutions/07-partition.jpg",
    icon: `<path d="M16 5v22" stroke="currentColor" stroke-width="1.4"/><path d="M9 9v14M23 9v14" stroke="var(--color-taupe)" stroke-width="1.4"/><path d="M9 9h7M9 23h7M16 9h7M16 23h7" stroke="currentColor" stroke-width="1"/>`,
    items: ["Aluminium Partitions", "Glass Partitions", "Gypsum Partitions", "Office Partitions", "Frameless Glass Systems", "Aluminium-and-Glass Partitions"]
  },
  {
    title: "Aluminium & Architectural Works",
    tagline: "Structure, shade and architectural detail.",
    image: "assets/img/solutions/08-aluminium.jpg",
    icon: `<path d="M16 6l10 8v12H6V14z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M11 26V17h10v9" stroke="currentColor" stroke-width="1.4"/><path d="M9 14h14" stroke="var(--color-taupe)" stroke-width="1.4"/>`,
    items: ["Aluminium Fabrication", "Structures", "Frames", "Louvers", "Railings", "Pergolas", "Canopies", "Balcony Enclosures", "Architectural Screens", "Custom Aluminium Works"]
  }
];
