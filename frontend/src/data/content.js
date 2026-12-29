export const COMPANY = {
  name: "National Industrial Works",
  short: "NIW",
  tagline: "Insulation · Ceiling · Flooring · Coating",
  address: "B-401, Sky City Arcade, Near Jain Derasar, Club O7 Road, Shela, Ahmedabad, Gujarat, India - 380058",
  phone: "+91-9825170291 / +91-9898239345",
  email: "niw.enquiry@gmail.com",
  website: "www.niw-insulation.com",
  hours: "9:00 AM – 8:00 PM",
  est: "1996",
  mapsUrl: "https://maps.google.com/?q=Sky+City+Arcade,+Club+O7+Road,+Shela,+Ahmedabad+380058",
  history: "National Industrial Works was established in 1996. Over nearly three decades since then, we have built a well-experienced team of supervisors and skilled workers. We always try to anticipate problems and avoid setting up situations that could lead to complaints. Our clear vision is to provide customised services based on the exact need of every customer.",
};

export const SERVICES = [
  {
    id: "hot-cold-insulation",
    no: "01",
    title: "Hot & Cold Insulation",
    tag: "Thermal",
    img: "/img/hotcold.jpg",
    desc: "Thermal insulation for steam lines, boilers, chilled-water loops, cold rooms and process equipment — keeping heat in, cold in and energy bills down.",
    points: ["Steam & hot process lines", "Chilled water & cold storage", "Aluminium / SS cladding", "Vapour barrier finishing"],
  },
  {
    id: "sound-insulation",
    no: "02",
    title: "Sound Insulation",
    tag: "Acoustic",
    img: "/img/sound.jpg",
    desc: "Acoustic panels, enclosures and wall treatments that bring machine noise and echo under control.",
    points: ["Acoustic enclosures", "Wall & ceiling panels", "Machine noise control"],
  },
  {
    id: "epoxy-coating",
    no: "03",
    title: "Epoxy Coating",
    tag: "Surface",
    img: "/img/epoxy.jpg",
    desc: "Seamless, hard-wearing epoxy floors and coatings for factories, warehouses and clean areas.",
    points: ["Self-levelling floors", "Chemical resistant", "Easy to clean"],
  },
  {
    id: "false-ceiling",
    no: "04",
    title: "False Ceiling",
    tag: "Interior",
    img: "/img/ceiling.jpg",
    desc: "Gypsum, grid and metal false ceilings that hide services and finish spaces cleanly.",
    points: ["Gypsum & POP", "Grid / tile systems", "Metal ceilings"],
  },
  {
    id: "false-flooring",
    no: "05",
    title: "False Flooring",
    tag: "Raised Floor",
    img: "/img/flooring.jpg",
    desc: "Raised access flooring for server rooms, control rooms and offices, with room for cables below.",
    points: ["Server & control rooms", "Cable management", "Removable panels"],
  },
  {
    id: "ducting",
    no: "06",
    title: "Ducting & Duct Insulation",
    tag: "HVAC",
    img: "/img/ducting.jpg",
    desc: "Supply and return air duct installation, with thermal and acoustic duct insulation that stops heat gain and condensation.",
    points: ["Duct installation", "Duct insulation", "Cladding & finishing"],
  },
];

export const INDUSTRIES = [
  { name: "Chemical & Process Plants", note: "Hot lines, reactors, tanks" },
  { name: "Pharma & Clean Areas", note: "Ceilings, epoxy floors" },
  { name: "Food & Cold Storage", note: "Cold insulation, hygienic floors" },
  { name: "Power & Boilers", note: "High-temperature insulation" },
  { name: "Data & Control Rooms", note: "False flooring, ceilings" },
  { name: "Factories & Warehouses", note: "Epoxy coating, acoustics" },
];

export const PROCESS = [
  { no: "01", name: "Site Visit", desc: "We inspect the site, take measurements and understand your requirement." },
  { no: "02", name: "Proposal", desc: "Material selection, method and a clear, itemised quotation." },
  { no: "03", name: "Execution", desc: "Our trained team installs with safety-first working practices." },
  { no: "04", name: "Handover", desc: "Final inspection, clean-up and handover on schedule." },
];

export const VALUES = [
  { k: "On-time", v: "Work planned around your shutdowns and deadlines." },
  { k: "Quality", v: "Right materials, careful finishing, no shortcuts." },
  { k: "Fair price", v: "Clear quotes with value for every rupee." },
  { k: "Safety", v: "Safe site practices for every crew, every day." },
];

export const STATS = [
  { value: "30", label: "Years since 1996" },
  { value: "60+", label: "Projects completed" },
  { value: "90+", label: "Happy clients" },
  { value: "6", label: "Core services" },
];

export const CLIENTS = [
  { name: "Zydus Lifesciences Ltd.", short: "Zydus", note: "formerly Zydus Cadila" },
  { name: "Intas Pharmaceuticals Ltd.", short: "Intas", logo: "intas.png" },
  { name: "Baxter Pharmaceuticals India Pvt. Ltd.", short: "Baxter", logo: "baxter.svg" },
  { name: "Kamla Amrut Pharmaceuticals LLP", short: "Kamla Amrut", note: "Kaplife", logo: "kaplife.png" },
  { name: "INDBEST Healthcare Pvt. Ltd.", short: "INDBEST", logo: "indbest.png" },
  { name: "Kitten Oncology", short: "Kitten Oncology", logo: "kitten.png" },
  { name: "Antelopus Selan Energy Ltd.", short: "Antelopus Selan", logo: "antelopus.png" },
  { name: "S.Mark Engineering (I) Pvt. Ltd.", short: "S.Mark", note: "& S.Mark Oil Field Engineering", logo: "smark.png" },
  { name: "Jay Chemical Industries Pvt. Ltd.", short: "Jay Chemical", logo: "jay.png" },
  { name: "MaheshRaj Chemicals Pvt. Ltd.", short: "MaheshRaj", logo: "maheshraj.png" },
  { name: "MSN Intermediates Pvt. Ltd.", short: "MSN Intermediates" },
  { name: "Hexa Biochem", short: "Hexa Biochem", note: "Chiripal Group", logo: "hexa.png" },
  { name: "Chiripal Poly Films Ltd.", short: "Chiripal", note: "Bareja Plant", logo: "chiripal.png" },
  { name: "Resipol Adhesives Pvt. Ltd.", short: "Resipol" },
  { name: "Vishal Fabrics Ltd.", short: "Vishal Fabrics", logo: "vishal.png" },
  { name: "Mangal Textile Mills (India) Pvt. Ltd.", short: "Mangal Textile", note: "Sekhani Group", logo: "sekhani.png" },
  { name: "Sayaji Industries Ltd.", short: "Sayaji", note: "Maize Products", logo: "sayaji.svg" },
];

export const TESTIMONIALS = [
  { q: "Their team insulated our entire steam line network during a planned shutdown and finished a day early. Heat loss dropped noticeably and the finish is very neat.", who: "Plant Head", org: "Pharmaceutical Manufacturer, Gujarat", svc: "Hot Insulation" },
  { q: "Our chilled water lines used to sweat and drip all summer. After NIW's cold insulation, the problem is completely gone.", who: "Maintenance Manager", org: "Food Processing Unit", svc: "Cold Insulation" },
  { q: "Professional supervisors, disciplined workers and a clear quotation with no surprises. Exactly what we look for in a contractor.", who: "Purchase Manager", org: "Chemical Industry", svc: "Turnkey Package" },
  { q: "The epoxy flooring in our warehouse is seamless, easy to clean and has held up perfectly under forklift traffic.", who: "Operations Head", org: "Textile Processing House", svc: "Epoxy Coating" },
  { q: "Duct installation and duct insulation were completed with minimal disturbance to our running office.", who: "Admin Manager", org: "Corporate Office, Ahmedabad", svc: "Ducting" },
  { q: "They anticipated issues before they became problems. The sound insulation around our DG set made a big difference.", who: "Project Engineer", org: "Engineering Company", svc: "Sound Insulation" },
];

export const MARQUEE = [
  "Hot Insulation",
  "Cold Insulation",
  "Sound Insulation",
  "False Ceiling",
  "False Flooring",
  "Epoxy Coating",
  "Ducting & Duct Insulation",
];
