/**
 * Every photo on the site, in one place.
 * A slot with `src` shows that photo. A slot without one shows a labelled placeholder
 * describing the photo it needs. To fill a slot: put the file in /public/images and set `src`.
 */
export type Media = { src?: string; alt: string; brief: string };

const m = (brief: string, alt = brief, src?: string): Media => ({ src, alt, brief });

export const media = {
  // Home
  "home-hero": m("Offshore platform at sunset", "Offshore platform silhouetted against a red and orange sunset", "/images/offshore-rig.jpg"),
  "home-intro-team": m("Danube Energy crew on site in PPE, wide shot"),
  "home-intro-detail": m("Field engineer overlooking pipework", "Field engineer in a hard hat and reflective coveralls overlooking yellow pipework", "/images/field-crew.jpg"),
  "env-onshore": m("Onshore facility or flow station, wide daylight shot"),
  "env-swamp": m("Swamp or creek operation in the Niger Delta, boat or swamp buggy"),
  "env-offshore": m("Offshore platform", "Offshore platform at sunset", "/images/offshore-rig.jpg"),
  "epic-engineering": m("Engineers reviewing drawings or a 3D model"),
  "epic-procurement": m("Valves, pipes or materials staged in a yard or warehouse"),
  "epic-installation": m("Crew installing equipment or piping on site"),
  "epic-commissioning": m("Technician testing a control panel or starting up equipment"),

  // How we work
  "how-hero": m("Pipeline section in a hydraulic clamp", "Technicians aligning a yellow pipeline section in a hydraulic clamp", "/images/pipeline-works.jpg"),
  "how-cycle": m("Project team planning on site", "Field engineer in a hard hat overlooking yellow pipework on site", "/images/field-crew.jpg"),
  "eq-heavy": m("Crane or excavator working on site"),
  "eq-marine": m("Swamp buggy, work boat or lifeboat"),
  "eq-subsea": m("Diving or subsea equipment on deck"),
  "eq-workshop": m("Danube Energy workshop with tools and equipment"),

  // HSE & Quality
  "hse-hero": m("Field engineer in PPE on site", "Field engineer in a hard hat and reflective coveralls on site", "/images/field-crew.jpg"),
  "hse-toolbox": m("Toolbox talk or safety briefing with the crew"),
  "hse-environment": m("Shoreline protection or restored waterfront"),

  // About
  "about-hero": m("Offshore platform", "Offshore platform at sunset", "/images/offshore-rig.jpg"),
  "about-office": m("Danube Energy head office, Refinery Road, Ekpan, Warri"),
  "about-team": m("Management or project team group photo"),
  "about-oloma": m("Export pumps at Oloma Flow Station (NNPC)"),

  // Services index + contact
  "services-hero": m("Pipeline section in a hydraulic clamp", "Technicians aligning a yellow pipeline section in a hydraulic clamp", "/images/pipeline-works.jpg"),
  "contact-office": m("Head office entrance or reception, Warri"),

  // Each service: a hero (also used on cards and the home panel) and an on-site photo
  "svc-logistics-hero": m("Supply vessel or crew boat on a Delta waterway"),
  "svc-logistics-site": m("Cargo and equipment being loaded at a jetty"),
  "svc-dredging-hero": m("Dredger working a channel"),
  "svc-dredging-site": m("Shoreline protection or restored riverbank"),
  "svc-civil-engineering-hero": m("Site preparation or road works with heavy equipment"),
  "svc-civil-engineering-site": m("Building or drainage works in progress"),
  "svc-mechanical-engineering-hero": m("Pumps, compressors or valves on a skid"),
  "svc-mechanical-engineering-site": m("Technician maintaining rotating equipment"),
  "svc-electrical-instrumentation-hero": m("Control panel or instrumentation cabinet"),
  "svc-electrical-instrumentation-site": m("E&I technician terminating cables"),
  "svc-flowlines-pipelines-hero": m("Pipeline section in a hydraulic clamp", "Technicians aligning a yellow pipeline section in a hydraulic clamp", "/images/pipeline-works.jpg"),
  "svc-flowlines-pipelines-site": m("Flowline laid along the right of way"),
  "svc-fabrication-welding-hero": m("Welder at work, sparks visible"),
  "svc-fabrication-welding-site": m("Fabricated spools or steel structures in the yard"),
  "svc-asset-integrity-hero": m("Inspector doing NDT or corrosion checks"),
  "svc-asset-integrity-site": m("Storage tanks or metering skid at a facility"),
  "svc-well-intervention-hero": m("Offshore platform", "Offshore platform at sunset", "/images/offshore-rig.jpg"),
  "svc-well-intervention-site": m("Wellhead, coiled tubing or slickline unit"),
  "svc-rental-hero": m("Crane, excavator or forklift ready for hire"),
  "svc-rental-site": m("Swamp buggy or generator set in the yard"),
  "svc-procurement-hero": m("Line pipe or OCTG stacked in a yard"),
  "svc-procurement-site": m("Valves and fittings being inspected on delivery"),
  "svc-consultancy-hero": m("Technical crew briefing on site"),
  "svc-consultancy-site": m("Security personnel at a facility gate"),
} satisfies Record<string, Media>;

export type MediaId = keyof typeof media;
export const svcHero = (slug: string) => `svc-${slug}-hero` as MediaId;
export const svcSite = (slug: string) => `svc-${slug}-site` as MediaId;
