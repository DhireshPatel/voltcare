export const categories = [
  "All",
  "Fan Services",
  "AC Services",
  "Wiring Services",
  "Lighting Services",
  "Power Services",
  "Maintenance"
];

export const services = [
  {
    id: "fan-installation",
    title: "Fan Installation",
    category: "Fan Services",
    description: "Secure ceiling or wall fan fitting with wiring checks, alignment, and performance testing.",
    longDescription: "Our electrician installs your fan with balanced mounting, safe wiring, regulator testing, and a final safety inspection for quiet everyday operation.",
    price: 499,
    rating: 4.8,
    duration: "60 Min",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "fan-repair",
    title: "Fan Repair",
    category: "Fan Services",
    description: "Diagnosis and repair for noisy fans, speed issues, capacitor faults, and wiring problems.",
    longDescription: "Includes fault tracing, capacitor replacement guidance, blade alignment, loose connection repair, and reliable post-service testing.",
    price: 349,
    rating: 4.7,
    duration: "45 Min",
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "ceiling-fan-replacement",
    title: "Ceiling Fan Replacement",
    category: "Fan Services",
    description: "Old fan removal and new fan replacement with safe bracket and wiring setup.",
    longDescription: "We remove existing fixtures, install the replacement fan, verify ceiling support, and test speed control and stability.",
    price: 599,
    rating: 4.8,
    duration: "75 Min",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "exhaust-fan-installation",
    title: "Exhaust Fan Installation",
    category: "Fan Services",
    description: "Kitchen and bathroom exhaust fan installation with neat wiring and airflow testing.",
    longDescription: "Ideal for kitchens, washrooms, and utility spaces needing dependable ventilation and a tidy electrical setup.",
    price: 549,
    rating: 4.7,
    duration: "60 Min",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "exhaust-fan-repair",
    title: "Exhaust Fan Repair",
    category: "Fan Services",
    description: "Fix weak airflow, motor noise, faulty switches, and exhaust fan wiring issues.",
    longDescription: "A technician inspects the motor, blades, switch point, wiring, and ventilation path to restore smooth extraction.",
    price: 399,
    rating: 4.6,
    duration: "45 Min",
    image: "https://images.unsplash.com/photo-1581091215367-59ab6f01d3d1?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "ac-installation",
    title: "AC Installation",
    category: "AC Services",
    description: "Split or window AC installation with electrical setup, drain routing, and test run.",
    longDescription: "Complete AC mounting support, copper line routing coordination, dedicated power point review, and operational testing.",
    price: 1499,
    rating: 4.9,
    duration: "2 Hours",
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "ac-uninstallation",
    title: "AC Uninstallation",
    category: "AC Services",
    description: "Safe AC removal with electrical disconnection and careful indoor-outdoor unit handling.",
    longDescription: "We disconnect power safely, remove mounting hardware, and keep your AC components organized for relocation or storage.",
    price: 899,
    rating: 4.8,
    duration: "90 Min",
    image: "https://images.unsplash.com/photo-1630328512635-747f4b590642?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "ac-repair",
    title: "AC Repair",
    category: "AC Services",
    description: "Electrical troubleshooting for AC power faults, tripping, fan issues, and control problems.",
    longDescription: "A focused inspection for electrical AC issues including power supply, MCB trips, starter issues, remote response, and wiring faults.",
    price: 699,
    rating: 4.8,
    duration: "75 Min",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "ac-gas-check",
    title: "AC Gas Check",
    category: "AC Services",
    description: "Cooling performance inspection with pressure guidance and electrical health checks.",
    longDescription: "We check cooling symptoms, inspect accessible connections, and advise on gas pressure or leak-related next steps.",
    price: 499,
    rating: 4.7,
    duration: "45 Min",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "ac-wiring-setup",
    title: "AC Wiring Setup",
    category: "AC Services",
    description: "Dedicated AC wiring, socket, MCB, and load-suitable connection setup.",
    longDescription: "Professional power line planning for AC units with load review, MCB recommendation, switch socket wiring, and safety checks.",
    price: 1199,
    rating: 4.9,
    duration: "2 Hours",
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "switch-board-repair",
    title: "Switch Board Repair",
    category: "Wiring Services",
    description: "Repair sparking, loose switches, burnt sockets, and damaged switch boards.",
    longDescription: "We inspect the board, replace damaged modules when needed, tighten terminals, and test every switch point.",
    price: 299,
    rating: 4.8,
    duration: "45 Min",
    image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df7b?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "new-wiring",
    title: "New Wiring",
    category: "Wiring Services",
    description: "Fresh wiring installation for rooms, appliances, offices, and renovation projects.",
    longDescription: "Includes electrical point planning, load assessment, wire routing, switch placement, and clean installation practices.",
    price: 2499,
    rating: 4.9,
    duration: "Site Visit",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "rewiring",
    title: "Rewiring",
    category: "Wiring Services",
    description: "Upgrade old or unsafe wiring for safer capacity, better reliability, and modern usage.",
    longDescription: "Technicians inspect existing lines, identify risk points, and rewire circuits using durable materials and safer routing.",
    price: 3499,
    rating: 4.8,
    duration: "Site Visit",
    image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "concealed-wiring",
    title: "Concealed Wiring",
    category: "Wiring Services",
    description: "Clean concealed wiring setup for premium interiors, renovations, and new spaces.",
    longDescription: "A tidy solution for hidden wiring routes with practical planning for switches, lights, appliances, and future access.",
    price: 2999,
    rating: 4.7,
    duration: "Site Visit",
    image: "https://images.unsplash.com/photo-1565608438257-fac3c27beb36?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "electrical-inspection",
    title: "Electrical Inspection",
    category: "Wiring Services",
    description: "Complete safety audit for wiring, earthing, overload risks, MCBs, and major fixtures.",
    longDescription: "A detailed home or office inspection to identify electrical risks, weak points, overloads, and maintenance needs.",
    price: 799,
    rating: 4.9,
    duration: "90 Min",
    image: "https://images.unsplash.com/photo-1581094488379-6a10d207c33d?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "light-installation",
    title: "Light Installation",
    category: "Lighting Services",
    description: "Install wall lights, ceiling lights, panel lights, outdoor fixtures, and pendant lights.",
    longDescription: "Neat fixture installation with safe wiring, alignment, switch testing, and care for finished surfaces.",
    price: 349,
    rating: 4.8,
    duration: "45 Min",
    image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "chandelier-installation",
    title: "Chandelier Installation",
    category: "Lighting Services",
    description: "Premium chandelier setup with anchoring, wiring, height alignment, and glow testing.",
    longDescription: "Special care installation for heavy or delicate decorative lights with secure mounting and clean final alignment.",
    price: 1299,
    rating: 4.9,
    duration: "2 Hours",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "led-setup",
    title: "LED Setup",
    category: "Lighting Services",
    description: "LED strip, panel, profile, and ambient lighting setup for modern spaces.",
    longDescription: "Includes LED driver checks, clean wiring paths, profile placement, and balanced illumination planning.",
    price: 899,
    rating: 4.8,
    duration: "90 Min",
    image: "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "decorative-lighting",
    title: "Decorative Lighting",
    category: "Lighting Services",
    description: "Accent, facade, balcony, garden, and celebration lighting installation.",
    longDescription: "Create refined mood lighting with safe outdoor-rated wiring advice, fixture positioning, and tested connections.",
    price: 1199,
    rating: 4.7,
    duration: "Site Visit",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "inverter-installation",
    title: "Inverter Installation",
    category: "Power Services",
    description: "Inverter and battery setup with load selection, safe wiring, and backup testing.",
    longDescription: "We install inverter systems with careful battery placement, wiring checks, load planning, and backup performance verification.",
    price: 1499,
    rating: 4.9,
    duration: "2 Hours",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "ups-setup",
    title: "UPS Setup",
    category: "Power Services",
    description: "UPS installation for home offices, routers, desktops, and essential equipment.",
    longDescription: "Includes UPS placement, socket checks, backup load assessment, and safe connection setup for critical devices.",
    price: 699,
    rating: 4.7,
    duration: "60 Min",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "generator-connection",
    title: "Generator Connection",
    category: "Power Services",
    description: "Safe generator line connection planning with changeover and load safety guidance.",
    longDescription: "Set up generator connectivity with attention to load limits, isolation safety, wiring quality, and usage convenience.",
    price: 1799,
    rating: 4.8,
    duration: "Site Visit",
    image: "https://images.unsplash.com/photo-1581091012184-5c4c8b7c90f7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "mcb-installation",
    title: "MCB Installation",
    category: "Power Services",
    description: "MCB installation or replacement to improve circuit protection and overload safety.",
    longDescription: "Technicians inspect the panel, recommend suitable MCB capacity, install safely, and test tripping behavior.",
    price: 599,
    rating: 4.9,
    duration: "60 Min",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "water-motor-repair",
    title: "Water Motor Repair",
    category: "Power Services",
    description: "Electrical troubleshooting for water motor power, starter, capacitor, and wiring faults.",
    longDescription: "We inspect motor power supply, starter box, cable faults, and switch points to restore safe pump operation.",
    price: 649,
    rating: 4.7,
    duration: "75 Min",
    image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "power-backup-setup",
    title: "Power Backup Setup",
    category: "Power Services",
    description: "Backup circuit setup for essential lights, fans, routers, and appliances.",
    longDescription: "Plan and configure practical backup wiring so essential areas stay powered during outages.",
    price: 1999,
    rating: 4.8,
    duration: "Site Visit",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "home-electrical-maintenance",
    title: "Home Electrical Maintenance",
    category: "Maintenance",
    description: "Preventive maintenance for switches, sockets, lights, MCBs, earthing, and appliance points.",
    longDescription: "A complete home maintenance visit to tighten, test, clean, and report on electrical points before problems grow.",
    price: 999,
    rating: 4.9,
    duration: "2 Hours",
    image: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=900&q=80"
  }
];

export const homeServiceIds = [
  "fan-installation",
  "fan-repair",
  "ceiling-fan-replacement",
  "ac-installation",
  "ac-uninstallation",
  "ac-repair",
  "switch-board-repair",
  "new-wiring",
  "mcb-installation",
  "electrical-inspection",
  "inverter-installation",
  "water-motor-repair",
  "light-installation",
  "chandelier-installation",
  "power-backup-setup",
  "home-electrical-maintenance"
];

export const homeServices = services.filter((service) => homeServiceIds.includes(service.id));

export function getServiceById(id) {
  return services.find((service) => service.id === id);
}
