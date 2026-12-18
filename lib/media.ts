/**
 * Every photo on the site, in one place.
 * A slot with `src` shows that photo. A slot without one shows a labelled placeholder
 * describing the photo it needs. To fill a slot: put the file in /public/images and set `src`.
 * Photos in /public/images/stock are from Pexels (free licence, see PHOTO-CREDITS.md); swap for Danube photos when available.
 */
export type Media = { src?: string; alt: string; brief: string };

const m = (brief: string, alt = brief, src?: string): Media => ({ src, alt, brief });

export const media = {
  // Home
  "home-hero": m("Offshore platform at sunset", "Offshore platform silhouetted against a red and orange sunset", "/images/offshore-rig.jpg"),
  "home-intro-team": m("Danube Energy crew on site in PPE, wide shot", "Construction crew in hard hats and hi-vis vests on site", "/images/stock/home-intro-team.jpg"), // TEMP stand-in: replace with Danube's own photo
  "home-intro-detail": m("Field engineer overlooking pipework", "Field engineer in a hard hat and reflective coveralls overlooking yellow pipework", "/images/field-crew.jpg"),
  "env-onshore": m("Onshore facility or flow station, wide daylight shot", "Engineers in PPE at an onshore gas processing plant", "/images/stock/env-onshore.jpg"),
  "env-swamp": m("Swamp or creek operation in the Niger Delta, boat or swamp buggy", "Boat on a creek lined with mangroves", "/images/stock/env-swamp.jpg"),
  "env-offshore": m("Offshore platform", "Offshore platform at sunset", "/images/offshore-rig.jpg"),
  "epic-engineering": m("Engineers reviewing drawings or a 3D model", "Engineer in a hard hat inspecting large-diameter pipe sections", "/images/stock/epic-engineering.jpg"),
  "epic-procurement": m("Valves, pipes or materials staged in a yard or warehouse", "Steel pipe stock stacked in an industrial warehouse", "/images/stock/epic-procurement.jpg"),
  "epic-installation": m("Crew installing equipment or piping on site", "Worker securing a large pipe with a chain hoist", "/images/stock/epic-installation.jpg"),
  "epic-commissioning": m("Technician testing a control panel or starting up equipment", "Technician in a hard hat testing an electrical control cabinet", "/images/stock/epic-commissioning.jpg"),

  // How we work
  "how-hero": m("Pipeline section in a hydraulic clamp", "Technicians aligning a yellow pipeline section in a hydraulic clamp", "/images/pipeline-works.jpg"),
  "how-cycle": m("Project team planning on site", "Field engineer in a hard hat overlooking yellow pipework on site", "/images/field-crew.jpg"),
  "eq-heavy": m("Crane or excavator working on site", "Excavator working in a quarry", "/images/stock/eq-heavy.jpg"),
  "eq-marine": m("Swamp buggy, work boat or lifeboat", "Offshore supply vessel at sea", "/images/stock/eq-marine.jpg"),
  "eq-subsea": m("Diving or subsea equipment on deck", "Diver preparing equipment on a boat deck", "/images/stock/eq-subsea.jpg"), // TEMP stand-in: replace with Danube's own photo
  "eq-workshop": m("Danube Energy workshop with tools and equipment", "Workshop with welding gear, tools and gas cylinders", "/images/stock/eq-workshop.jpg"),

  // HSE & Quality
  "hse-hero": m("Field engineer in PPE on site", "Field engineer in a hard hat and reflective coveralls on site", "/images/field-crew.jpg"),
  "hse-toolbox": m("Toolbox talk or safety briefing with the crew", "Crew in hard hats gathered for a site safety briefing", "/images/stock/hse-toolbox.jpg"),
  "hse-environment": m("Shoreline protection or restored waterfront", "Mangrove roots along a tidal shoreline", "/images/stock/hse-environment.jpg"),

  // About
  "about-hero": m("Offshore platform", "Offshore platform at sunset", "/images/offshore-rig.jpg"),
  "about-office": m("Danube Energy head office, Refinery Road, Ekpan, Warri", "Modern office building with glass windows", "/images/stock/about-office.jpg"), // TEMP stand-in: replace with Danube's own photo
  "about-team": m("Management or project team group photo", "Professionals in conversation in a modern office", "/images/stock/about-team.jpg"), // TEMP stand-in: replace with Danube's own photo
  "about-oloma": m("Export pumps at Oloma Flow Station (NNPC)", "Industrial pumps and pipework at a plant", "/images/stock/svc-mechanical-engineering-hero.jpg"), // TEMP stand-in: replace with Danube's own photo

  // Services index + contact
  "services-hero": m("Pipeline section in a hydraulic clamp", "Technicians aligning a yellow pipeline section in a hydraulic clamp", "/images/pipeline-works.jpg"),
  "contact-office": m("Head office entrance or reception, Warri", "Modern office reception area", "/images/stock/contact-office.jpg"), // TEMP stand-in: replace with Danube's own photo

  // Each service: a hero (also used on cards and the home panel) and an on-site photo
  "svc-logistics-hero": m("Supply vessel or crew boat on a Delta waterway", "Offshore supply vessel alongside a platform", "/images/stock/svc-logistics-hero.jpg"),
  "svc-logistics-site": m("Cargo and equipment being loaded at a jetty", "Cargo being lifted onto a ship's deck", "/images/stock/svc-logistics-site.jpg"),
  "svc-dredging-hero": m("Dredger working a channel", "Dredger at sea discharging sand", "/images/stock/svc-dredging-hero.jpg"),
  "svc-dredging-site": m("Shoreline protection or restored riverbank", "Concrete armour units protecting a shoreline", "/images/stock/svc-dredging-site.jpg"),
  "svc-civil-engineering-hero": m("Site preparation or road works with heavy equipment", "Excavator working on a construction site", "/images/stock/svc-civil-engineering-hero.jpg"),
  "svc-civil-engineering-site": m("Building or drainage works in progress", "Drainage pipe laid in a gravel-bedded trench", "/images/stock/svc-civil-engineering-site.jpg"),
  "svc-mechanical-engineering-hero": m("Pumps, compressors or valves on a skid", "Industrial pumps and pipework at a plant", "/images/stock/svc-mechanical-engineering-hero.jpg"),
  "svc-mechanical-engineering-site": m("Technician maintaining rotating equipment", "Engineers maintaining plant machinery", "/images/stock/svc-mechanical-engineering-site.jpg"),
  "svc-electrical-instrumentation-hero": m("Control panel or instrumentation cabinet", "Row of industrial electrical control panels", "/images/stock/svc-electrical-instrumentation-hero.jpg"),
  "svc-electrical-instrumentation-site": m("E&I technician terminating cables", "Electrician testing an electrical panel with a multimeter", "/images/stock/svc-electrical-instrumentation-site.jpg"),
  "svc-flowlines-pipelines-hero": m("Pipeline section in a hydraulic clamp", "Technicians aligning a yellow pipeline section in a hydraulic clamp", "/images/pipeline-works.jpg"),
  "svc-flowlines-pipelines-site": m("Flowline laid along the right of way", "Pipelines running through forested terrain", "/images/stock/svc-flowlines-pipelines-site.jpg"),
  "svc-fabrication-welding-hero": m("Welder at work, sparks visible", "Worker in coveralls cutting steel on an offshore deck, sparks flying", "/images/stock/svc-fabrication-welding-hero.jpg"),
  "svc-fabrication-welding-site": m("Fabricated spools or steel structures in the yard", "Welder joining steel beams", "/images/stock/svc-fabrication-welding-site.jpg"),
  "svc-asset-integrity-hero": m("Inspector doing NDT or corrosion checks", "Worker in a hard hat walking an industrial plant line", "/images/stock/svc-asset-integrity-hero.jpg"),
  "svc-asset-integrity-site": m("Storage tanks or metering skid at a facility", "Row of industrial storage tanks with walkways", "/images/stock/svc-asset-integrity-site.jpg"),
  "svc-well-intervention-hero": m("Offshore platform", "Offshore platform at sunset", "/images/offshore-rig.jpg"),
  "svc-well-intervention-site": m("Wellhead, coiled tubing or slickline unit", "Crew working on equipment on a vessel deck at sea", "/images/stock/svc-well-intervention-site.jpg"),
  "svc-rental-hero": m("Crane, excavator or forklift ready for hire", "Rough-terrain mobile crane", "/images/stock/svc-rental-hero.jpg"),
  "svc-rental-site": m("Swamp buggy or generator set in the yard", "Backhoe loader moving gravel", "/images/stock/svc-rental-site.jpg"),
  "svc-procurement-hero": m("Line pipe or OCTG stacked in a yard", "Steel pipe stacked in a yard beside a gantry crane", "/images/stock/svc-procurement-hero.jpg"),
  "svc-procurement-site": m("Valves and fittings being inspected on delivery", "Industrial valves and pipework", "/images/stock/svc-procurement-site.jpg"),
  "svc-consultancy-hero": m("Technical crew briefing on site", "Engineers in hard hats reviewing plans together", "/images/stock/svc-consultancy-hero.jpg"), // TEMP stand-in: replace with Danube's own photo
  "svc-consultancy-site": m("Security personnel at a facility gate", "Crew in hard hats gathered for a site briefing", "/images/stock/hse-toolbox.jpg"), // TEMP stand-in: replace with Danube's own photo
} satisfies Record<string, Media>;

export type MediaId = keyof typeof media;
export const svcHero = (slug: string) => `svc-${slug}-hero` as MediaId;
export const svcSite = (slug: string) => `svc-${slug}-site` as MediaId;
