// ─── Curated photography ─────────────────────────────────────────
// Real industrial / laboratory imagery so the site reads as a chemical
// manufacturer, not a software company. All served from Unsplash's CDN.

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const media = {
  // Plant & process
  processPlant: u("1513828583688-c52646db42da"), // stainless process piping
  plantNight: u("1768128834456-0bb2432f727a"), // chemical plant at night
  storageSilos: u("1607113090645-8af7ec35b211"), // storage tanks / silos
  productionLine: u("1530037335614-e68828dcf258"), // bottling / production line
  engineer: u("1581091226825-a6a2a5aee158"), // engineer at equipment

  // Laboratory & QC
  chemistPipette: u("1581091012184-7e0cdfbb6797"), // chemist pipetting, bright lab
  labTeam: u("1581093450021-4a7360e9a6b5"), // scientists in R&D lab
  qcLab: u("1579154204601-01588f351e67"), // QC lab benches
  glassware: u("1532094349884-543bc11b234d"), // clean lab glassware
  beaker: u("1617155093730-a8bf47be792d"), // gloved hand, beaker
  flasks: u("1554475901-4538ddfbccc2"), // coloured reagents in flasks
  microplate: u("1532187863486-abf9dbad1b69"), // pipetting into microplate
  microscope: u("1582719471384-894fbb16e074"), // analyst at microscope
  labAnalysis: u("1578496479914-7ef3b0193be3"), // analyst with instruments

  // Supply & sustainability
  warehouse: u("1587293852726-70cdb56c2866"), // packed goods / warehouse
  greenLandscape: u("1532601224476-15c79f2f7a51"), // green hills, wind turbines
};

// Photo per chemistry platform (product family cards)
export const chemistryImages: Record<string, string> = {
  "silicone-defoamer": u("1532094349884-543bc11b234d", 900),
  "silicone-free-defoamer": u("1617155093730-a8bf47be792d", 900),
  "polyether-defoamer": u("1554475901-4538ddfbccc2", 900),
  "fatty-ester-defoamer": u("1582719471384-894fbb16e074", 900),
  "hybrid-defoamer": u("1532187863486-abf9dbad1b69", 900),
};
