import {
  Truck, Waves, HardHat, Cog, Zap, Route, Hammer, ShieldCheck, Drill, Forklift, PackageCheck, Users,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "Danube Energy Limited",
  short: "Danube Energy",
  tagline: "Partner for Progress",
  phone: "0813 574 1357",
  phoneIntl: "+234 813 574 1357",
  phoneHref: "tel:+2348135741357",
  email: "info@danubeservices.com",
  address: "Plot 4 Refinery Road, Ekpan, Uvwie LGA, Warri, Delta State, Nigeria",
  maps: "https://www.google.com/maps/search/?api=1&query=Plot%204%20Refinery%20Road%2C%20Ekpan%2C%20Warri%2C%20Delta%20State%2C%20Nigeria",
  rc: "9959321",
  sister: { name: "Danube Services", href: "https://www.danubeservices.com" },
  // Enquiries are delivered by Web3Forms. The access key is public by design (it only allows sending to the inbox set up in Web3Forms).
  form: {
    endpoint: "https://api.web3forms.com/submit",
    accessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "f0b67d8a-fea9-414f-b85d-cbcdf9bda727",
  },
};

export type GroupKey = "build" | "marine" | "ops" | "supply";
export const groups: { key: GroupKey; name: string; blurb: string }[] = [
  { key: "build", name: "Construction & installation", blurb: "Civil, mechanical, E&I, pipeline and fabrication works delivered to scope, timeline and budget." },
  { key: "marine", name: "Marine, logistics & environment", blurb: "Moving people and materials across land, swamp and water, and restoring the sites we work on." },
  { key: "ops", name: "Operations & integrity", blurb: "Keeping facilities and wells safe, productive and compliant through their working life." },
  { key: "supply", name: "Supply & support", blurb: "Equipment, materials, technical manpower and security alongside our engineering scope." },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  group: GroupKey;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  lead: string;
  summary: string;
  overview: string[];
  listTitle: string;
  items: string[];
  note?: string;
};

const IMG = {
  rig: ["/images/offshore-rig.jpg", "Offshore platform silhouetted against a red and orange sunset"],
  crew: ["/images/field-crew.jpg", "Field engineer in a hard hat and reflective coveralls overlooking yellow pipework on site"],
  pipe: ["/images/pipeline-works.jpg", "Technicians in gloves aligning a yellow pipeline section in a hydraulic clamp"],
} as const;
const img = (k: keyof typeof IMG) => ({ image: IMG[k][0], imageAlt: IMG[k][1] });

export const services: Service[] = [
  { slug: "logistics", name: "Logistics Services", short: "Logistics", group: "marine", icon: Truck, ...img("rig"),
    lead: "Land and marine logistics across onshore, swamp and offshore operations.",
    summary: "Land and marine logistics, from project planning and execution to consultancy and equipment supply.",
    overview: ["To enhance service delivery in Nigeria's maritime and energy industries, Danube Energy offers comprehensive land and marine logistics solutions encompassing project planning and execution, consultancy and equipment supply.",
      "Our logistics capability supports onshore, swamp and offshore operations, with a focus on coordination, operational efficiency and dependable service delivery."],
    listTitle: "Logistics support", items: ["Onshore logistics operations", "Swamp logistics operations", "Offshore and marine logistics support", "Project planning, coordination and equipment supply"] },
  { slug: "dredging", name: "Dredging & Environmental Restoration", short: "Dredging & Restoration", group: "marine", icon: Waves, ...img("rig"),
    lead: "Dredging, canalisation and shoreline protection, with close attention to the environment.",
    summary: "Land and marine support for dredging, canalisation, shoreline protection and ecological restoration.",
    overview: ["We deliver land and marine support services for projects involving dredging, canalisation and shoreline protection, with close attention to environmental conditions and the operational needs of each location.",
      "Our approach is focused on practical execution, responsible work practices and solutions that respond to the evolving needs of our clients."],
    listTitle: "Dredging and restoration", items: ["Capital dredging and canalisation", "Shoreline protection", "Remediation and ecological restoration"] },
  { slug: "civil-engineering", name: "Civil Engineering", short: "Civil Engineering", group: "build", icon: HardHat, ...img("crew"),
    lead: "Civil works delivered to client requirements and agreed timelines.",
    summary: "Site preparation, building construction, roads, bridges and drainage, delivered safely and to schedule.",
    overview: ["Drawing on experienced personnel, skilled manpower and appropriate equipment and technology, we deliver civil engineering works to client requirements and agreed timelines.",
      "Our scope spans site preparation, building construction, roads and bridges, and drainage systems, always with safety, efficiency and quality in view."],
    listTitle: "Civil works", items: ["Site preparation and development", "Building construction", "Roads and bridges", "Drainage systems"] },
  { slug: "mechanical-engineering", name: "Mechanical Engineering", short: "Mechanical", group: "build", icon: Cog, ...img("pipe"),
    lead: "Installation and maintenance of static and rotating equipment.",
    summary: "Installation and maintenance of pumps, compressors, valves and other static and rotating equipment.",
    overview: ["We provide mechanical engineering support, including the installation and maintenance of static and rotating equipment such as low- and high-pressure pumps, compressors and valves.",
      "Referenced experience: inspection of export pumps and their drivers at the Oloma Flow Station for NNPC."],
    listTitle: "Mechanical scope", items: ["Installation and maintenance of static equipment", "Installation and maintenance of rotating equipment", "Low- and high-pressure pumps", "Compressors and valves"] },
  { slug: "electrical-instrumentation", name: "Electrical & Instrumentation", short: "E&I", group: "build", icon: Zap, ...img("crew"),
    lead: "E&I works delivered by specialists to recognised quality requirements.",
    summary: "Power systems, control panels, automation and instrumentation, aligned to project specifications.",
    overview: ["Our Electrical and Instrumentation (E&I) services are delivered by technical personnel and specialists working to recognised quality requirements.",
      "We apply a professional, coordinated approach so that electrical and instrumentation activities stay aligned with project specifications and operational requirements."],
    listTitle: "E&I scope", items: ["Power systems", "Control panels", "Automation systems", "Instrumentation works"] },
  { slug: "flowlines-pipelines", name: "Flowlines & Pipeline Services", short: "Flowlines & Pipelines", group: "build", icon: Route, ...img("pipe"),
    lead: "Pipeline installation, commissioning and decommissioning.",
    summary: "Pipeline and flowline installation, commissioning and decommissioning across Nigeria's terrain.",
    overview: ["We provide pipeline solutions covering installation, commissioning and decommissioning.",
      "Our approach takes account of local terrain and environmental conditions across Nigeria's oil and gas operating regions, supported by skilled personnel, fit-for-purpose equipment and a commitment to safe, efficient and cost-conscious execution."],
    listTitle: "Pipeline scope", items: ["Pipeline and flowline installation", "Commissioning", "Decommissioning"] },
  { slug: "fabrication-welding", name: "Fabrication & Welding", short: "Fabrication & Welding", group: "build", icon: Hammer, ...img("pipe"),
    lead: "Structural and piping fabrication with precision and durability.",
    summary: "Structural and piping fabrication and welding, to applicable project standards.",
    overview: ["We provide fabrication and welding services for structural and piping systems across industrial applications.",
      "Our approach emphasises precision, durability, competent workmanship and compliance with applicable project standards."],
    listTitle: "Fabrication scope", items: ["Structural fabrication", "Piping fabrication", "Welding services"] },
  { slug: "asset-integrity", name: "Asset Integrity / Facility Management", short: "Asset Integrity", group: "ops", icon: ShieldCheck, ...img("crew"),
    lead: "A risk-based approach to the integrity, safety and performance of facilities.",
    summary: "Inspection, NDT, corrosion monitoring, cathodic protection and routine facility maintenance.",
    overview: ["We adopt a risk-based approach to asset integrity and facility management, supporting the integrity, safety and performance of operational facilities.",
      "Our solutions range from routine maintenance support to system upgrades, tailored to facility requirements and applicable industry standards."],
    listTitle: "Integrity and facility scope", items: ["Tank cleaning", "Metering", "Valve maintenance", "Non-intrusive facility inspection", "Non-destructive testing (NDT)", "Corrosion monitoring", "Cathodic protection systems"] },
  { slug: "well-intervention", name: "Well Intervention Services", short: "Well Intervention", group: "ops", icon: Drill, ...img("rig"),
    lead: "Well intervention support backed by workshop capability.",
    summary: "Wellhead maintenance, slickline and e-line, pumping and stimulation, coiled tubing and well testing.",
    overview: ["Danube Energy is positioned to support well intervention activities for the Nigerian oil and gas industry.",
      "Our capabilities include wellhead maintenance, slickline and e-line operations, pumping and stimulation services, and coiled tubing operations, supported by workshop capability and modern technological equipment that underpin service quality, reliability and response time."],
    listTitle: "Well intervention scope", items: ["Wellhead maintenance", "Slickline and e-line operations", "Pumping and stimulation services", "Coiled tubing operations", "Well testing"] },
  { slug: "rental", name: "Rental Services", short: "Rental", group: "supply", icon: Forklift, ...img("crew"),
    lead: "Supply and leasing of industrial tools and heavy-duty equipment.",
    summary: "Cranes, excavators, generators, swamp buggies, subsea equipment and more, for lease.",
    overview: ["We support oil and gas operations through the supply and leasing of industrial tools and heavy-duty equipment."],
    listTitle: "Equipment we supply and lease", items: ["Caterpillars, cranes and excavators", "Generators and forklifts", "Swamp buggies and pumps", "Fire trucks", "Shale shakers and separators", "Subsea and diving equipment", "Lifeboats, offshore containers and accessories"],
    note: "Equipment availability and suitability are subject to project requirements and confirmation at the time of engagement." },
  { slug: "procurement", name: "Procurement Services", short: "Procurement", group: "supply", icon: PackageCheck, ...img("pipe"),
    lead: "Quality materials sourced through OEM and global supplier relationships.",
    summary: "Valves, chemicals, lubricants, OCTG and line pipe, sourced through OEMs and global suppliers.",
    overview: ["Our procurement services support the operational needs of the oil and gas industry through the sourcing and timely delivery of quality materials.",
      "Backed by relationships with original equipment manufacturers (OEMs) and global suppliers, we focus on cost-effective sourcing, supply-chain risk reduction and compliance with project specifications."],
    listTitle: "Materials we source", items: ["Lubricants", "Valves", "Chemicals", "Oil Country Tubular Goods (OCTG) pipes", "Line pipes", "Specialised oilfield equipment and materials"] },
  { slug: "consultancy", name: "Consultancy Services", short: "Consultancy", group: "supply", icon: Users, ...img("crew"),
    lead: "Technical manpower and integrated security alongside our engineering scope.",
    summary: "Technical manpower supply and integrated security services alongside our engineering scope.",
    overview: ["We support clients with technical manpower and integrated security services alongside our engineering scope."],
    listTitle: "Consultancy scope", items: ["Technical manpower supply", "Integrated security services"] },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const epic = [
  { letter: "E", name: "Engineering", text: "Fixes scope, design and technical approach through design, planning and technical studies." },
  { letter: "P", name: "Procurement", text: "Secures quality materials through OEM and global supplier relationships." },
  { letter: "I", name: "Installation", text: "Brings fabrication, civil, mechanical and E&I works together on site." },
  { letter: "C", name: "Commissioning", text: "Proves the system through testing and start-up and hands it over. What we learn feeds the next project." },
];

export const phases = [
  { name: "Pre-mobilisation", text: "Scope and risk review, hazard identification, method statements and competency checks for assigned personnel." },
  { name: "Mobilisation", text: "Site induction, equipment inspection and certification, emergency response arrangements and supply-chain security checks." },
  { name: "Execution", text: "Permit-to-work discipline, toolbox talks, inspection and test plans, QA/QC surveillance and incident reporting." },
  { name: "Close-out", text: "Punch-list closure, as-built documentation, lessons-learned review and feedback into management review." },
];

export const projectCycle = ["Develop the project plan", "Establish the schedule", "Determine the methodology", "Manage deliverables", "Lead and manage the team", "Report to upper management"];

export const hseCommitments = [
  "Hazards are identified before work starts",
  "Permit-to-work discipline and toolbox talks on every site",
  "QA/QC surveillance and incident reporting throughout execution",
  "Lessons learned feed back into management review",
];

export const values = [
  { name: "Integrity", text: "We operate with honesty, transparency and strong ethical principles in every business dealing." },
  { name: "Continuous improvement", text: "We continually review our processes, capabilities and performance to strengthen service delivery." },
  { name: "Customer satisfaction", text: "We prioritise client needs by delivering quality services and maintaining excellent relationships." },
  { name: "Innovation", text: "We embrace creativity, forward thinking and technology to develop sustainable, long-term solutions." },
];

export const promise = [
  { name: "Technology", text: "Modern technology and fit-for-purpose solutions for sustainable, efficient and reliable project delivery." },
  { name: "Cost", text: "Cost-effective solutions without compromising quality or safety, applying our expertise to improve project value." },
  { name: "Quality & safety", text: "Professional execution, compliance with applicable requirements and a safety-conscious approach throughout delivery." },
];

export const equipment = [
  ["Heavy lifting and earthworks", "Caterpillars, cranes, excavators, forklifts", "Civil engineering, site preparation, logistics"],
  ["Power and fluid handling", "Generators, low- and high-pressure pumps, compressors", "Mechanical, E&I, pipeline commissioning"],
  ["Swamp and marine access", "Swamp buggies, lifeboats, offshore containers", "Swamp and offshore logistics, dredging support"],
  ["Drilling and process support", "Shale shakers and separators", "Well intervention, facility operations"],
  ["Subsea", "Subsea and diving equipment", "Offshore installation and inspection"],
  ["Emergency and safety", "Fire trucks and accessories", "Facility safety and site emergency cover"],
  ["Inspection and integrity", "NDT, corrosion monitoring, cathodic protection systems", "Asset integrity and facility management"],
  ["Workshop", "Workshop capability and modern technological equipment", "Well intervention, fabrication and welding"],
] as const;

export const credentials = [
  ["Company", "Danube Energy Limited"],
  ["RC number", site.rc],
  ["Legal status", "Limited Liability Company"],
  ["Quality management", "ISO 9001:2015"],
  ["Supply-chain security", "ISO 28001:2007"],
] as const;
