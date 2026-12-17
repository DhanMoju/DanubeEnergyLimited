"""Generates the static Danube Energy site. Run: python3 build.py
Edit content here, rebuild, commit the generated .html files. No dependencies."""
from html import escape as e
from pathlib import Path

ROOT = Path(__file__).parent
PHONE, PHONE_T = "+234 813 574 1357", "+2348135741357"
EMAIL = "info@danubeservices.com"
ADDR = "Plot 4, Refinery Road, Ekpan, Uvwie LGA, Warri, Delta State, Nigeria"
MAPS = "https://www.google.com/maps/search/?api=1&query=Plot+4+Refinery+Road+Ekpan+Warri+Delta+State"
SISTER = "https://www.danubeservices.com/"
IMG = {"rig": "offshore-rig.jpg", "crew": "field-crew.jpg", "pipe": "pipeline-works.jpg"}

GROUPS = [
    ("build", "Construction & installation", "Civil, mechanical, E&I, pipeline and fabrication works"),
    ("marine", "Marine, logistics & environment", "Moving people and materials, and restoring the sites we work on"),
    ("ops", "Operations & integrity", "Keeping facilities and wells safe, productive and compliant"),
    ("supply", "Supply & support", "Equipment, materials, manpower and security for the job"),
]

# slug, name, group, image, one-line lead, overview paragraphs, scope label, scope items
S = [
 ("logistics","Logistics Services","marine","rig","Land and marine logistics across onshore, swamp and offshore operations.",
  ["To enhance service delivery in Nigeria's maritime and energy industries, Danube Energy offers comprehensive land and marine logistics solutions encompassing project planning and execution, consultancy and equipment supply.",
   "Our logistics capability supports onshore, swamp and offshore operations, with a focus on coordination, operational efficiency and dependable service delivery."],
  "Scope",["Onshore logistics operations","Swamp logistics operations","Offshore and marine logistics support","Project planning, coordination and equipment supply"]),
 ("dredging","Dredging & Environmental Restoration","marine","rig","Dredging, canalisation and shoreline protection with close attention to the environment.",
  ["We deliver land and marine support services for projects involving dredging, canalisation and shoreline protection, with close attention to environmental conditions and the operational needs of each location.",
   "Our approach is focused on practical execution, responsible work practices and solutions that respond to the evolving needs of our clients."],
  "Scope",["Capital dredging and canalisation","Shoreline protection","Remediation and ecological restoration"]),
 ("civil-engineering","Civil Engineering","build","crew","Civil works delivered to client requirements and agreed timelines.",
  ["Drawing on experienced personnel, skilled manpower and appropriate equipment and technology, we deliver civil engineering works to client requirements and agreed timelines.",
   "Our scope spans site preparation, building construction, roads and bridges, and drainage systems, always with safety, efficiency and quality in view."],
  "Scope",["Site preparation and development","Building construction","Roads and bridges","Drainage systems"]),
 ("mechanical-engineering","Mechanical Engineering","build","pipe","Installation and maintenance of static and rotating equipment.",
  ["We provide mechanical engineering support, including the installation and maintenance of static and rotating equipment such as low- and high-pressure pumps, compressors and valves.",
   "Referenced experience: inspection of export pumps and their drivers at the Oloma Flow Station for NNPC."],
  "Scope",["Installation and maintenance of static equipment","Installation and maintenance of rotating equipment","Low- and high-pressure pumps","Compressors and valves"]),
 ("electrical-instrumentation","Electrical & Instrumentation","build","crew","E&I works delivered by specialists to recognised quality requirements.",
  ["Our Electrical and Instrumentation (E&I) services are delivered by technical personnel and specialists working to recognised quality requirements.",
   "We apply a professional, coordinated approach so that electrical and instrumentation activities stay aligned with project specifications and operational requirements."],
  "Scope",["Power systems","Control panels","Automation systems","Instrumentation works"]),
 ("flowlines-pipelines","Flowlines & Pipeline Services","build","pipe","Pipeline installation, commissioning and decommissioning.",
  ["We provide pipeline solutions covering installation, commissioning and decommissioning.",
   "Our approach takes account of local terrain and environmental conditions across Nigeria's oil and gas operating regions, supported by skilled personnel, fit-for-purpose equipment and a commitment to safe, efficient and cost-conscious execution."],
  "Scope",["Pipeline and flowline installation","Commissioning","Decommissioning"]),
 ("fabrication-welding","Fabrication & Welding","build","pipe","Structural and piping fabrication with precision and durability.",
  ["We provide fabrication and welding services for structural and piping systems across industrial applications.",
   "Our approach emphasises precision, durability, competent workmanship and compliance with applicable project standards."],
  "Scope",["Structural fabrication","Piping fabrication","Welding services"]),
 ("asset-integrity","Asset Integrity / Facility Management","ops","crew","A risk-based approach to the integrity, safety and performance of facilities.",
  ["We adopt a risk-based approach to asset integrity and facility management, supporting the integrity, safety and performance of operational facilities.",
   "Our solutions range from routine maintenance support to system upgrades, tailored to facility requirements and applicable industry standards."],
  "Scope",["Tank cleaning","Metering","Valve maintenance","Non-intrusive facility inspection","Non-destructive testing (NDT)","Corrosion monitoring","Cathodic protection systems"]),
 ("well-intervention","Well Intervention Services","ops","rig","Well intervention support backed by workshop capability.",
  ["Danube Energy is positioned to support well intervention activities for the Nigerian oil and gas industry.",
   "Our capabilities include wellhead maintenance, slickline and e-line operations, pumping and stimulation services, and coiled tubing operations, supported by workshop capability and modern technological equipment that underpin service quality, reliability and response time."],
  "Scope",["Wellhead maintenance","Slickline and e-line operations","Pumping and stimulation services","Coiled tubing operations","Well testing"]),
 ("rental","Rental Services","supply","crew","Supply and leasing of industrial tools and heavy-duty equipment.",
  ["We support oil and gas operations through the supply and leasing of industrial tools and heavy-duty equipment.",
   "Equipment availability and suitability are subject to project requirements and confirmation at the time of engagement."],
  "Equipment",["Caterpillars, cranes and excavators","Generators and forklifts","Swamp buggies and pumps","Fire trucks","Shale shakers and separators","Subsea and diving equipment","Lifeboats, offshore containers and accessories"]),
 ("procurement","Procurement Services","supply","pipe","Quality materials sourced through OEM and global supplier relationships.",
  ["Our procurement services support the operational needs of the oil and gas industry through the sourcing and timely delivery of quality materials.",
   "Backed by relationships with original equipment manufacturers (OEMs) and global suppliers, we focus on cost-effective sourcing, supply-chain risk reduction and compliance with project specifications."],
  "Materials",["Lubricants","Valves","Chemicals","Oil Country Tubular Goods (OCTG) pipes","Line pipes","Specialised oilfield equipment and materials"]),
 ("consultancy","Consultancy Services","supply","crew","Technical manpower and integrated security alongside our engineering scope.",
  ["We support clients with technical manpower and integrated security services alongside our engineering scope."],
  "Scope",["Technical manpower supply","Integrated security services"]),
]

PHASES = [("Pre-mobilisation","Scope and risk review, hazard identification, method statements, competency checks for assigned personnel."),
 ("Mobilisation","Site induction, equipment inspection and certification, emergency response arrangements, supply-chain security checks."),
 ("Execution","Permit-to-work discipline, toolbox talks, inspection and test plans, QA/QC surveillance, incident reporting."),
 ("Close-out","Punch-list closure, as-built documentation, lessons-learned review, feedback into management review.")]
EPIC = [("E","Engineering","Fixes scope, design and technical approach through design, planning and technical studies."),
 ("P","Procurement","Secures quality materials through OEM and global supplier relationships."),
 ("I","Installation","Brings fabrication, civil, mechanical and E&I works together on site."),
 ("C","Commissioning","Proves the system through testing and start-up, then hands it over. What we learn feeds the next project.")]
VALUES = [("Integrity","We operate with honesty, transparency and strong ethical principles in every business dealing."),
 ("Continuous improvement","We continually review our processes, capabilities and performance to strengthen service delivery."),
 ("Customer satisfaction","We prioritise client needs by delivering quality services and maintaining excellent relationships."),
 ("Innovation","We embrace creativity, forward thinking and technology to develop sustainable, long-term solutions.")]
EQUIP = [("Heavy lifting and earthworks","Caterpillars, cranes, excavators, forklifts","Civil engineering, site preparation, logistics"),
 ("Power and fluid handling","Generators, low- and high-pressure pumps, compressors","Mechanical, E&I, pipeline commissioning"),
 ("Swamp and marine access","Swamp buggies, lifeboats, offshore containers","Swamp and offshore logistics, dredging support"),
 ("Drilling and process support","Shale shakers and separators","Well intervention, facility operations"),
 ("Subsea","Subsea and diving equipment","Offshore installation and inspection"),
 ("Emergency and safety","Fire trucks and accessories","Facility safety and site emergency cover"),
 ("Inspection and integrity","NDT, corrosion monitoring, cathodic protection systems","Asset integrity and facility management"),
 ("Workshop","Workshop capability and modern technological equipment","Well intervention, fabrication and welding")]

NAV = [("services/index.html","Services","services"),("how-we-work.html","How we work","how"),("hse-quality.html","HSE & Quality","hse"),("about.html","About","about"),("contact.html","Contact","contact")]

def ticks(items, cls=""): return f'<ul class="ticks {cls}">' + "".join(f"<li>{e(i)}</li>" for i in items) + "</ul>"

def page(path, title, desc, body, active="", r=""):
    nav = "".join(f'<li><a href="{r}{h}"{" aria-current=\"page\"" if k==active else ""}>{e(t)}</a></li>' for h,t,k in NAV)
    svc_links = "".join(f'<li><a href="{r}services/{s[0]}.html">{e(s[1])}</a></li>' for s in S[:6])
    svc_links2 = "".join(f'<li><a href="{r}services/{s[0]}.html">{e(s[1])}</a></li>' for s in S[6:])
    html = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="claude:search" content="Corporate website for Danube Energy Limited, an engineering, procurement, installation and commissioning (EPIC) company in Warri, Nigeria, with pages for its twelve services, how it works, HSE and quality, about and contact. Deep green and sand palette with amber accents, offshore and pipeline photography and a condensed industrial typeface.">
<meta name="description" content="{e(desc)}">
<link rel="icon" href="{r}assets/img/logo-mark.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{r}assets/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
  <div class="bar">
    <a class="brand" href="{r}index.html" aria-label="Danube Energy Limited home"><img src="{r}assets/img/logo-mark.png" alt=""><span><b>DANUBE</b><small>ENERGY LIMITED</small></span></a>
    <nav id="nav" aria-label="Main"><ul>{nav}<li><a class="sis" href="{SISTER}">Danube Services ↗</a></li></ul></nav>
    <div class="hact"><a class="call" href="tel:{PHONE_T}">{PHONE}</a><a class="btn a" href="{r}contact.html">Request a proposal</a>
    <button class="menu" id="menu" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button></div>
  </div>
</header>
<main id="main">
{body}
</main>
<footer class="band">
  <div class="wrap cols">
    <div><img class="logo" src="{r}assets/img/logo-lockup.png" alt="Danube Energy Limited"><p>A fully integrated EPIC company serving International Oil Companies, National Oil Companies and key stakeholders across Nigeria's energy sector.</p><p><a href="{SISTER}">Manpower and support services: Danube Services ↗</a></p></div>
    <div><h3>Services</h3><ul>{svc_links}</ul></div>
    <div><h3>&nbsp;</h3><ul>{svc_links2}</ul></div>
    <div><h3>Contact</h3><ul><li><a href="tel:{PHONE_T}">{PHONE}</a></li><li><a href="mailto:{EMAIL}">{EMAIL}</a></li><li>{e(ADDR)}</li><li><a href="{MAPS}" target="_blank" rel="noopener">Get directions ↗</a></li></ul>
      <h3 style="margin-top:22px">Company</h3><ul><li><a href="{r}about.html">About</a></li><li><a href="{r}how-we-work.html">How we work</a></li><li><a href="{r}hse-quality.html">HSE &amp; Quality</a></li><li><a href="{r}contact.html">Contact</a></li></ul></div>
  </div>
  <div class="base"><span>© <span id="yr">2026</span> Danube Energy Limited · RC 9959321</span><span>Registrations and certificates available on request</span></div>
</footer>
<script src="{r}assets/site.js"></script>
</body>
</html>
'''
    out = ROOT / path; out.parent.mkdir(parents=True, exist_ok=True); out.write_text(html)

def hero(r, crumbs, h1, lede, img, btns=True):
    c = '<span>›</span>'.join([f'<a href="{r}{h}">{e(t)}</a>' if h else f'<span aria-current="page">{e(t)}</span>' for t,h in crumbs])
    b = f'<div class="ctas"><a class="btn a" href="{r}contact.html">Request a proposal</a><a class="btn o" href="tel:{PHONE_T}">Call {PHONE}</a></div>' if btns else ""
    return f'''<section class="phero band"><img src="{r}assets/img/{IMG[img]}" alt=""><div class="wrap">
<nav class="crumb" aria-label="Breadcrumb">{c}</nav><h1>{e(h1)}</h1><p>{e(lede)}</p>{b}</div></section>'''

def sister():
    return f'''<section class="band" style="padding-top:0"><div class="wrap"><div class="sister"><div><h3>Need technical manpower, supply or security?</h3><p>Danube Services handles manpower, procurement and support services for energy and industrial projects.</p></div><a class="btn o" href="{SISTER}">Visit Danube Services ↗</a></div></div></section>'''

def cta(r, h="Let's move your project forward.", p="Share the scope, location and timing of your project and our team will come back to you with a clear, practical proposal.", svc=""):
    q = f"?service={svc}" if svc else ""
    return f'''<section class="cta band"><div class="wrap"><div><h2>{e(h)}</h2><p>{e(p)}</p><a class="tel" href="tel:{PHONE_T}">{PHONE}</a></div>
<div class="ctas"><a class="btn a" href="{r}contact.html{q}">Request a proposal</a><a class="btn o" href="mailto:{EMAIL}">Email us</a></div></div></section>'''

def epic_block(intro=True):
    cells = "".join(f'<div><span class="L">{l}</span><h3>{n}</h3><p>{e(t)}</p></div>' for l,n,t in EPIC)
    return f'''<style>.stages{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;margin-top:36px;background:#ffffff14;border-radius:8px;overflow:hidden}}.stages div{{background:var(--green);padding:28px 24px}}.stages .L{{font:700 88px/.9 "Barlow Condensed",sans-serif;color:var(--amber);display:block;margin-bottom:14px}}.stages p{{margin:0;font-size:15px;color:#DCD2BF}}.rail{{margin-top:14px;padding:14px 20px;background:var(--moss);border-radius:6px;color:#fff;font-weight:500;font-size:15px}}@media(max-width:900px){{.stages{{grid-template-columns:repeat(2,minmax(0,1fr))}}}}@media(max-width:520px){{.stages{{grid-template-columns:minmax(0,1fr)}}}}</style>
<div class="stages">{cells}</div><div class="rail">HSSE, QA/QC and project controls apply at every stage.</div>'''

def phases(): return '<div class="steps">' + "".join(f"<div><h3>{n}</h3><p>{e(t)}</p></div>" for n,t in PHASES) + "</div>"

def svc_card(r, s):
    tags = "".join(f"<li>{e(t)}</li>" for t in s[7][:3])
    return f'<article class="card"><h3>{e(s[1])}</h3><p>{e(s[4])}</p><ul class="tags">{tags}</ul><a class="more" href="{r}services/{s[0]}.html">View service →</a></article>'

def creds():
    return '''<dl class="facts"><div><dt>Company</dt><dd>Danube Energy Limited</dd></div><div><dt>RC number</dt><dd>9959321</dd></div><div><dt>Legal status</dt><dd>Limited Liability Company</dd></div><div><dt>Quality management</dt><dd>ISO 9001:2015</dd></div><div><dt>Supply-chain security</dt><dd>ISO 28001:2007</dd></div></dl>'''

# ---------- HOME ----------
tabs_data = "".join(f'<template data-i="{i}" data-slug="{s[0]}" data-name="{e(s[1])}" data-lead="{e(s[5][0])}" data-label="{s[6]}" data-items="{e("|".join(s[7]))}"></template>' for i,s in enumerate(S))
home = f'''
<style>
.hero{{position:relative;background:var(--green);color:var(--sand);min-height:min(86vh,760px);display:grid;align-items:end;overflow:hidden}}
.hero>img{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:60% 45%}}
.hero::after{{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#26352a33 0%,#26352a00 30%,#1a241ddd 78%,#1a241d 100%)}}
.hero .wrap{{position:relative;z-index:1;width:100%}}
.hero h1{{font-size:clamp(52px,9vw,112px);color:#fff;margin-bottom:.25em;max-width:12ch}}
.hero p{{font-size:clamp(17px,1.8vw,20px);color:#EDE3D2;max-width:56ch}}.hero .btn.o{{color:#fff}}
.disc{{font-size:13px;color:var(--sand);opacity:.85;margin-bottom:18px}}
.glance{{background:var(--amber);color:#fff;padding-block:28px}}
.glance .wrap{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}}
.glance b{{display:block;font:700 30px/1.05 "Barlow Condensed",sans-serif}}.glance span{{font-size:14px;opacity:.92}}
@media(max-width:760px){{.glance .wrap{{grid-template-columns:repeat(2,minmax(0,1fr))}}}}
.svc{{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);margin-top:36px;border:1px solid var(--line);border-radius:8px;overflow:hidden;background:var(--card)}}
.tabs{{display:flex;flex-direction:column;border-right:1px solid var(--line)}}
.tabs button{{all:unset;box-sizing:border-box;display:flex;gap:12px;align-items:center;min-height:48px;padding:10px 18px;cursor:pointer;font-size:15px;border-bottom:1px solid var(--line)}}
.tabs button:last-child{{border-bottom:0}}.tabs button span{{font:600 14px "Barlow Condensed",sans-serif;color:var(--moss);width:22px}}
.tabs button[aria-selected=true]{{background:var(--green);color:var(--sand)}}.tabs button[aria-selected=true] span{{color:var(--amber)}}
.tabs button:focus-visible{{outline:3px solid var(--amber);outline-offset:-3px}}
.panel{{padding:clamp(24px,4vw,48px)}}.panel h3{{font-size:clamp(30px,3.5vw,42px)}}.panel .lbl{{font-size:14px;color:var(--soft);margin:24px 0 0}}
.top{{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:16px 40px}}
@media(max-width:860px){{.svc{{grid-template-columns:minmax(0,1fr)}}.tabs{{flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--line);scroll-snap-type:x mandatory}}.tabs button{{flex:none;border-bottom:0;border-right:1px solid var(--line);scroll-snap-align:start}}}}
.vals{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin-top:28px}}.vals div{{border-top:3px solid var(--moss);padding-top:16px}}.vals h3{{font-size:22px}}.vals p{{font-size:15px;color:var(--soft);margin:0}}
@media(max-width:900px){{.vals{{grid-template-columns:repeat(2,minmax(0,1fr))}}}}@media(max-width:520px){{.vals{{grid-template-columns:minmax(0,1fr)}}}}
</style>
<section class="hero band">
  <img src="assets/img/offshore-rig.jpg" alt="Offshore platform silhouetted against a red and orange sunset">
  <div class="wrap">
    <p class="disc">Engineering · Procurement · Installation · Commissioning</p>
    <h1>Partner for Progress.</h1>
    <p>EPIC onshore and offshore services for Nigeria's energy sector, delivered from the first engineering study to the final handover.</p>
    <div class="ctas"><a class="btn a" href="contact.html">Request a proposal</a><a class="btn o" href="services/index.html">Explore our services</a></div>
  </div>
</section>
<section class="glance band" aria-label="Company at a glance"><div class="wrap">
  <div><b>12</b><span>engineering disciplines</span></div>
  <div><b>Onshore · Swamp · Offshore</b><span>operating environments</span></div>
  <div><b>ISO 9001 &amp; 28001</b><span>quality and supply-chain security systems</span></div>
  <div><b>RC 9959321</b><span>limited liability company</span></div>
</div></section>
<section class="band"><div class="wrap two" style="align-items:start">
  <div><h2>End-to-end EPIC solutions, delivered with speed, precision and innovation.</h2></div>
  <div><p class="lede">Danube Energy Limited is a fully integrated Engineering, Procurement, Installation and Commissioning company serving International Oil Companies, National Oil Companies and key stakeholders across Nigeria's energy sector.</p>
  <p>Whether the scope is a flowline in the swamp, a facility upgrade onshore or marine support offshore, our teams bring the right people, equipment and technical approach to each assignment.</p><a class="more" href="about.html">About Danube Energy →</a></div>
</div></section>
<section class="band tint" id="services"><div class="wrap">
  <div class="top"><div><h2>Twelve disciplines, one accountable partner.</h2><p class="lede">Construction and installation services across multiple engineering disciplines, with resources aligned to each client's scope, timeline, quality expectations and budget.</p></div><a class="btn o" href="services/index.html">All services</a></div>
  <div class="svc"><div class="tabs" role="tablist" id="tabs" aria-label="Services"></div><div class="panel" role="tabpanel" id="panel"></div></div>
  {tabs_data}
</div></section>
<section class="band dark"><div class="wrap">
  <div class="top"><div><h2>From design to handover.</h2><p class="lede">Every project moves through four EPIC stages under one quality and HSSE framework.</p></div><a class="btn o" href="how-we-work.html" style="color:#fff">How we work</a></div>
  {epic_block()}
</div></section>
<section class="band"><div class="wrap two">
  <img src="assets/img/field-crew.jpg" alt="Field engineer in a hard hat and reflective coveralls overlooking yellow pipework" loading="lazy">
  <div><h2>Safety built in, not added at the end.</h2><p class="lede">Hazards are identified before work starts, controlled while it runs and reviewed when it closes.</p>
  {ticks(["Risk review, hazard identification and method statements before mobilisation","Permit-to-work discipline, toolbox talks and QA/QC surveillance on site","ISO 9001:2015 quality and ISO 28001:2007 supply-chain security systems","A 90%+ customer-satisfaction target across all service deliveries"],"one")}
  <p style="margin-top:20px"><a class="more" href="hse-quality.html">HSE &amp; Quality →</a></p></div>
</div></section>
<section class="band tint"><div class="wrap">
  <h2>What we stand on</h2><p class="lede">We do not just meet industry standards; we strive to deliver with excellence on every project.</p>
  <div class="vals">{"".join(f"<div><h3>{n}</h3><p>{e(t)}</p></div>" for n,t in VALUES)}</div>
</div></section>
<section class="band"><div class="wrap two" style="align-items:start">
  <div><h2>Credentials, ready for prequalification.</h2><p class="lede">Copies of registrations, licences, certificates and further project references are available on request for tendering, prequalification or procurement review.</p>
  <div class="ctas"><a class="btn a" href="contact.html?type=documents">Request documentation</a></div></div>
  {creds()}
</div></section>
{sister()}
{cta("")}
'''
page("index.html", "Danube Energy Limited", "Danube Energy Limited is a fully integrated EPIC company in Warri, Nigeria, delivering onshore, swamp and offshore services to IOCs, NOCs and the wider energy sector.", home)

# ---------- SERVICES INDEX ----------
r = "../"
groups_html = ""
for k, gname, gdesc in GROUPS:
    cards = "".join(svc_card(r, s) for s in S if s[2] == k)
    if k == "supply":
        cards += f'<article class="card alt"><h3>Not sure where your need fits?</h3><p>Tell us the scope, location and timing and we will point you to the right team.</p><a class="more" href="{r}contact.html">Talk to us →</a></article>'
    groups_html += f'<div class="grp"><h3>{e(gname)}</h3><span>{e(gdesc)}</span></div><div class="cards">{cards}</div>'
body = hero(r, [("Home","index.html"),("Services",None)], "Twelve disciplines, one accountable partner.",
    "Construction and installation services across multiple engineering disciplines, with the right people, resources and technical approach aligned to each project.", "pipe") + \
    f'<section class="band"><div class="wrap">{groups_html}</div></section>' + cta(r)
page("services/index.html", "Services · Danube Energy", "Twelve EPIC engineering disciplines from Danube Energy Limited, from logistics and dredging to well intervention, procurement and consultancy.", body, "services", r)

# ---------- SERVICE PAGES ----------
for s in S:
    slug, name, grp, img, lead, paras, label, items = s
    others = "".join(f'<li><a href="{o[0]}.html">{e(o[1])}</a></li>' for o in S if o[0] != slug)
    alt_img = "field-crew.jpg" if img != "crew" else "pipeline-works.jpg"
    body = hero(r, [("Home","index.html"),("Services","services/index.html"),(name,None)], name, lead, img) + f'''
<section class="band"><div class="wrap two">
  <div><h2>{e(lead)}</h2>{"".join(f"<p>{e(p)}</p>" for p in paras)}</div>
  <img src="{r}assets/img/{alt_img}" alt="" loading="lazy">
</div></section>
<section class="band tint"><div class="wrap">
  <h2>What we provide</h2><p class="lede">{ {"Scope":"The scope we cover.","Equipment":"Equipment we supply and lease.","Materials":"Materials we source and deliver."}[label] }</p>{ticks(items)}
  {'<p class="note" style="margin-top:16px">Equipment availability and suitability are subject to project requirements and confirmation at the time of engagement.</p>' if slug=="rental" else ""}
</div></section>
<section class="band dark"><div class="wrap">
  <h2>How we deliver</h2><p class="lede">Every assignment runs through the same risk-based HSSE cycle, from mobilisation to handover.</p>{phases()}
  <p style="margin-top:28px"><a class="more" href="{r}hse-quality.html">Our HSE &amp; Quality systems →</a></p>
</div></section>
<section class="band"><div class="wrap">
  <div class="grp" style="margin-top:0"><h3>Other services</h3><span><a class="more" href="index.html">All services →</a></span></div>
  <ul class="ticks" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">{others}</ul>
</div></section>
{cta(r, f"Discuss your {name.split(' /')[0].replace(' Services','').lower()} requirement", svc=slug)}'''
    page(f"services/{slug}.html", f"{name} · Danube Energy", f"{name} from Danube Energy Limited: {lead}", body, "services", r)

# ---------- HOW WE WORK ----------
r = ""
eq_rows = "".join(f"<tr><td><b>{e(a)}</b></td><td>{e(b)}</td><td>{e(c)}</td></tr>" for a,b,c in EQUIP)
cycle = "".join(f"<li>{e(x)}</li>" for x in ["Develop the project plan","Establish the schedule","Determine the methodology","Manage deliverables","Lead and manage the team","Report to upper management"])
body = hero(r, [("Home","index.html"),("How we work",None)], "From design to handover.", "Four EPIC stages, one quality and HSSE framework, and the equipment and people to deliver across onshore, swamp and offshore sites.", "pipe") + f'''
<section class="band dark"><div class="wrap"><h2>EPIC delivery methodology</h2><p class="lede">Every Danube Energy project moves through four stages, from design to handover.</p>{epic_block()}</div></section>
<style>.cyc{{list-style:none;padding:0;margin:20px 0 0;counter-reset:s;display:grid;gap:8px}}.cyc li{{counter-increment:s;display:flex;gap:16px;align-items:center;padding:14px 18px;background:var(--card);border:1px solid var(--line);border-radius:6px;font-weight:500}}.cyc li::before{{content:counter(s);font:700 24px/1 "Barlow Condensed",sans-serif;color:var(--amber);width:20px}}
table.eq{{width:100%;border-collapse:collapse;background:var(--card);font-size:15px}}table.eq th{{background:var(--green);color:var(--sand);text-align:left;font-size:14px;font-weight:600;padding:14px 18px}}table.eq td{{padding:14px 18px;border-bottom:1px solid var(--line);vertical-align:top}}table.eq td:not(:first-child){{color:var(--soft)}}
@media(max-width:600px){{table.eq{{font-size:15px}}.stack thead{{display:none}}.stack tr{{display:grid;padding-block:12px;border-bottom:1px solid var(--line)}}.stack td{{display:flow-root;border:0;padding:3px 16px;padding-inline-start:calc(16px + 7.5em)}}.stack td::before{{content:attr(data-l);float:inline-start;width:7em;margin-inline-start:-7.5em;color:var(--ink);font-weight:500}}}}</style>
<section class="band"><div class="wrap two" style="align-items:start">
  <div><h2>How we run projects</h2><p class="lede">Our project leadership follows a disciplined six-step cycle, with HSSE, QA/QC and project controls applied throughout.</p><img src="assets/img/pipeline-works.jpg" alt="Technicians aligning a yellow pipeline section in a hydraulic clamp" loading="lazy" style="margin-top:24px"></div>
  <ol class="cyc">{cycle}</ol>
</div></section>
<section class="band tint"><div class="wrap">
  <h2>Equipped to mobilise fast.</h2><p class="lede">Modern, fit-for-purpose equipment and workshop capability keep mobilisation fast and response times short across onshore, swamp and offshore sites.</p>
  <div style="border-radius:8px;overflow:hidden;border:1px solid var(--line);margin-top:28px"><table class="eq stack"><thead><tr><th>Capability area</th><th>Equipment and tools</th><th>Supports</th></tr></thead><tbody>{eq_rows}</tbody></table></div>
  <p class="note" style="margin-top:16px">Our preventive and predictive maintenance programme keeps equipment availability high. Availability and suitability are subject to project requirements and confirmation at the time of engagement.</p>
</div></section>
{cta(r)}'''
page("how-we-work.html", "How we work · Danube Energy", "Danube Energy's EPIC delivery methodology, six-step project cycle and equipment capability.", body, "how", r)

# ---------- HSE & QUALITY ----------
body = hero(r, [("Home","index.html"),("HSE & Quality",None)], "Safety built in, not added at the end.", "Safety and security are built into every Danube Energy project from mobilisation to handover, under ISO-based quality and supply-chain security systems.", "crew") + f'''
<section class="band"><div class="wrap"><h2>HSSE &amp; risk management</h2><p class="lede">Our approach is risk-based: hazards are identified before work starts, controlled while it runs and reviewed when it closes.</p>{phases()}
<p class="note" style="margin-top:24px">Quality, health, safety and security responsibilities are led by the QHSE Manager and carried by the HSE and QA/QC supervisors on every site.</p></div></section>
<style>.big{{font:700 clamp(96px,14vw,168px)/.85 "Barlow Condensed",sans-serif;color:var(--amber)}}.iso{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:18px}}.iso div{{background:var(--card);color:var(--ink);padding:22px;border-radius:6px}}.iso b{{display:block;font:700 30px/1 "Barlow Condensed",sans-serif;color:var(--green);margin-bottom:6px}}:root[data-theme=dark] .iso b{{color:var(--amber)}}@media(prefers-color-scheme:dark){{:root:not([data-theme=light]) .iso b{{color:var(--amber)}}}}@media(max-width:520px){{.iso{{grid-template-columns:minmax(0,1fr)}}}}</style>
<section class="band dark"><div class="wrap two" style="align-items:start">
  <div><div class="big">90%+</div><p class="lede" style="margin-top:16px">Our target for customer satisfaction across all service deliveries. Quality objectives guide departmental processes and are reviewed periodically during management review meetings.</p></div>
  <div><h2>Quality objectives</h2>{ticks(["Competent workforce, through continuous training and professional development","Full compliance with all relevant statutory and regulatory requirements","Equipment availability, through predictive and preventive maintenance"],"one")}
  <div class="iso"><div><b>ISO 9001:2015</b>Quality Management System</div><div><b>ISO 28001:2007</b>Security Management System for the Supply Chain</div></div></div>
</div></section>
<section class="band"><div class="wrap">
  <h2>Long-term value for clients, communities and the environment.</h2>
  <div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));margin-top:28px">
    <article class="card"><h3>Environmental stewardship</h3><p>Shoreline protection, remediation and ecological restoration. Corrosion monitoring and cathodic protection extend asset life and reduce the risk of leaks and failures.</p></article>
    <article class="card"><h3>Responsible operations</h3><p>Pipeline and civil works that take account of local terrain and environmental conditions, with ISO-based systems giving documented control over quality and supply-chain security.</p></article>
    <article class="card"><h3>People and local capability</h3><p>A skilled workforce built through continuous training, and a commitment to building Nigerian technical capacity on every project we execute.</p></article>
    <article class="card"><h3>Ethics and transparency</h3><p>We deal honestly, report transparently and hold ourselves to strong ethical principles in every business relationship.</p></article>
  </div>
</div></section>
{cta(r)}'''
page("hse-quality.html", "HSE & Quality · Danube Energy", "HSSE and risk management, quality objectives, ISO 9001:2015 and ISO 28001:2007 systems, and sustainability at Danube Energy.", body, "hse", r)

# ---------- ABOUT ----------
body = hero(r, [("Home","index.html"),("About",None)], "A fully integrated EPIC company for Nigeria's energy sector.", "Technology-driven, innovation-focused and value-oriented, delivering safe, secure, quality and timely solutions from Warri, Delta State.", "crew", btns=False) + f'''
<section class="band"><div class="wrap two" style="align-items:start">
  <div><h2>End-to-end solutions, delivered with speed, precision and innovation.</h2></div>
  <div><p class="lede">Danube Energy Limited is a fully integrated Engineering, Procurement, Installation and Commissioning (EPIC) company operating in Nigeria, West Africa.</p>
  <p>From the first engineering study to the final handover, we work to industry best practice and in strict compliance with regulatory requirements and recognised quality and security management standards.</p>
  <p>Our service portfolio spans the oil and gas, refinery and petrochemical, marine, infrastructure and power sectors. At Danube Energy, we move projects forward, create long-term value and remain your Partner for Progress.</p></div>
</div></section>
<section class="band tint"><div class="wrap"><div class="cards">
  <article class="card"><h3>Who we serve</h3><p>International Oil Companies, National Oil Companies and key stakeholders across the energy sector.</p></article>
  <article class="card"><h3>Where we work</h3><p>Onshore, swamp and offshore, across oil and gas, refinery and petrochemical, marine, infrastructure and power.</p></article>
  <article class="card"><h3>How we are organised</h3><p>A Board-governed company led by the Managing Director, with project delivery, QHSE and corporate functions on clear lines of responsibility.</p></article>
</div></div></section>
<section class="band dark"><div class="wrap two" style="align-items:start">
  <div><h3 style="font-size:34px">Our vision</h3><p class="lede">To be a leading, resourceful and reputable EPIC company providing onshore and offshore services with excellence and reliability.</p></div>
  <div><h3 style="font-size:34px">Our mission</h3><p class="lede">To ensure complete customer satisfaction by delivering reliable, timely and high-quality products and services at competitive prices.</p></div>
</div></section>
<section class="band"><div class="wrap">
  <h2>Core values</h2>
  <div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin-top:24px">{"".join(f'<article class="card"><h3>{n}</h3><p>{e(t)}</p></article>' for n,t in VALUES)}</div>
  <h2 style="margin-top:64px">Our promise</h2>
  <div class="cards" style="margin-top:24px">
    <article class="card alt"><h3>Technology</h3><p>Modern technology and fit-for-purpose solutions for sustainable, efficient and reliable project delivery.</p></article>
    <article class="card alt"><h3>Cost</h3><p>Cost-effective solutions without compromising quality or safety, applying our expertise to improve project value.</p></article>
    <article class="card alt"><h3>Quality &amp; safety</h3><p>Professional execution, compliance with applicable requirements and a safety-conscious approach throughout delivery.</p></article>
  </div>
</div></section>
<style>.org{{display:grid;gap:12px}}.org .n{{background:var(--card);border:1px solid var(--line);border-left:3px solid var(--amber);padding:14px 18px;border-radius:4px}}.org .n b{{display:block}}.org .n span{{font-size:14px;color:var(--soft)}}.org .row{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}}.org .row .n{{border-left-color:var(--moss)}}@media(max-width:760px){{.org .row{{grid-template-columns:minmax(0,1fr)}}}}
.proj{{background:var(--green);color:var(--sand);border-radius:8px;padding:28px;margin-bottom:18px}}.proj h3{{color:#fff;font-size:32px}}.proj small{{display:block;font-weight:600;color:var(--amber);margin-bottom:8px;font-size:14px}}</style>
<section class="band tint"><div class="wrap two" style="align-items:start">
  <div><h2>Clear lines of responsibility.</h2><p class="lede">Governance sits with the Board of Directors. The Managing Director leads the business.</p>
  <div class="org">
    <div class="n"><b>Board of Directors</b><span>Governance and strategic direction</span></div>
    <div class="n"><b>Managing Director / CEO</b><span>Executive leadership</span></div>
    <div class="row"><div class="n"><b>Project / Construction Manager</b><span>EPIC delivery · welders and fitters</span></div><div class="n"><b>QHSE Manager</b><span>HSE and QA/QC supervisors</span></div><div class="n"><b>Head, Finance &amp; Admin</b><span>Corporate management · partnerships and MoUs</span></div></div>
  </div>
  <p style="margin-top:18px">We work with original equipment manufacturers and global suppliers for cost-effective sourcing, reduced supply-chain risk and specification-compliant equipment.</p></div>
  <div><div class="proj"><small>Referenced project · Client: NNPC</small><h3>Oloma Flow Station</h3><p style="margin:0">Inspection of export pumps and their drivers. Discipline: Mechanical Engineering.</p></div>
  {creds()}<p class="note" style="margin-top:14px">Copies of registrations, licences, certificates and further project references are available on request.</p>
  <a class="btn a" href="contact.html?type=documents">Request documentation</a></div>
</div></section>
{sister()}
{cta(r)}'''
page("about.html", "About · Danube Energy", "About Danube Energy Limited: vision, mission, core values, corporate structure, project experience and credentials.", body, "about", r)

# ---------- CONTACT ----------
opts = "".join(f'<option value="{s[0]}">{e(s[1])}</option>' for s in S) + '<option value="full-epic">Full EPIC scope / multiple services</option><option value="other">Other / not sure</option>'
body = f'''
<section class="band" style="padding-bottom:24px"><div class="wrap">
  <nav class="crumb" aria-label="Breadcrumb" style="color:var(--soft)"><a href="index.html">Home</a><span>›</span><span aria-current="page">Contact</span></nav>
  <h1 style="max-width:18ch">Let's move your project forward.</h1>
  <p class="lede">Share the scope, location and timing of your project and our team will come back to you with a clear, practical proposal.</p>
</div></section>
<section class="band" style="padding-top:16px"><div class="wrap two cgrid" style="align-items:start">
  <form class="enq" id="form" novalidate>
    <fieldset><legend>What do you need?</legend><div class="seg">
      <label><input type="radio" name="type" id="t-proposal" value="proposal" checked>Request a proposal</label>
      <label><input type="radio" name="type" id="t-documents" value="documents">Prequalification documents</label>
      <label><input type="radio" name="type" id="t-general" value="general">General enquiry</label>
    </div></fieldset>
    <label>Full name<input id="name" name="name" autocomplete="name" required></label>
    <label>Company<input id="company" name="company" autocomplete="organization"></label>
    <label>Email<input id="email" name="email" type="email" autocomplete="email" required></label>
    <label>Phone<input id="phone" name="phone" type="tel" autocomplete="tel"></label>
    <label>Service<select id="service" name="service">{opts}</select></label>
    <label>Environment<select id="env" name="environment"><option>Onshore</option><option>Swamp</option><option>Offshore</option><option>Not sure yet</option></select></label>
    <label>Work location<input id="loc" name="location" placeholder="e.g. Warri, Delta State"></label>
    <label>Timeline<input id="when" name="timeline" placeholder="e.g. Mobilise in Q1"></label>
    <label class="w">Scope and requirements<textarea id="msg" name="message" required placeholder="Scope of work, quantities, specifications and anything else we should know"></textarea></label>
    <label class="w chk"><input type="checkbox" id="ok" name="consent" required>I agree to Danube Energy contacting me about this enquiry.</label>
    <button class="btn a" type="submit">Send enquiry</button>
    <p id="sent" role="status"></p>
  </form>
  <aside>
    <dl class="facts">
      <div><dt>Telephone</dt><dd><a href="tel:{PHONE_T}">{PHONE}</a></dd></div>
      <div><dt>Email</dt><dd><a href="mailto:{EMAIL}">{EMAIL}</a></dd></div>
      <div><dt>Head office</dt><dd>{e(ADDR)}</dd></div>
    </dl>
    <div class="ctas"><a class="btn a" href="tel:{PHONE_T}">Call now</a><a class="btn o" href="{MAPS}" target="_blank" rel="noopener">Get directions ↗</a></div>
  </aside>
</div></section>
<section class="band tint"><div class="wrap">
  <h2>What happens next</h2>
  <div class="steps" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
    <div><h3>We review your scope</h3><p>Our team reads the requirement and matches it to the right discipline leads.</p></div>
    <div><h3>We ask scoping questions</h3><p>Where anything is unclear, such as site conditions or specifications, we come back to you first.</p></div>
    <div><h3>You get a clear proposal</h3><p>A practical proposal with the approach, resources and assumptions set out.</p></div>
  </div>
  <p class="note" style="margin-top:28px">Danube Energy Limited · RC 9959321 · ISO 9001:2015 · ISO 28001:2007. Copies of registrations and certificates are available on request.</p>
</div></section>
{sister()}'''
page("contact.html", "Contact · Danube Energy", "Request a proposal or prequalification documents from Danube Energy Limited, Warri, Delta State.", body, "contact", r)
print("built", 6 + len(S), "pages")
