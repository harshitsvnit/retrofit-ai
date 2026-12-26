export const defects = {
  corrosion: {
    id:"corrosion", name:"Column spalling & rebar corrosion", short:"Rebar corrosion", category:"Material deterioration",
    severity:"Critical", risk:86, code:"RF-01", confidence:92,
    cause:"Moisture and chloride ingress can depassivate reinforcement. Corrosion products expand, causing cover cracking, delamination and spalling. Insufficient cover, carbonation, leakage or poor concrete quality may accelerate deterioration.",
    cues:"Longitudinal splitting, rust staining, hollow-sounding cover and exposed reinforcement. Confirm bar section loss and extent of delamination on site.",
    remedy:["Barricade the affected zone and provide temporary shoring where load-bearing capacity is uncertain.","Sound the surrounding concrete; mark and remove all loose or delaminated material to sound substrate without damaging reinforcement.","Expose reinforcement around its perimeter where required; clean steel to an appropriate preparation grade and measure residual bar diameter.","Replace or supplement bars only to an engineer-approved detail; apply compatible passivating corrosion-protection system.","Apply bonding treatment and reinstate cover using shrinkage-compensated repair mortar or micro-concrete; provide adequate curing and restore protective coating."],
    materials:["Polymer-modified repair mortar / micro-concrete","Rebar passivator or corrosion-inhibiting primer","Approved supplementary reinforcement and couplers, if designed","Bond coat and protective anti-carbonation coating"],
    cost:"₹180–450 / sq.ft (indicative repair allowance; access and extent dependent)",
    codes:["IS 456:2000 — durability, cover and concrete repair context","IS 15988:2013 — seismic evaluation and strengthening of existing RC buildings, where applicable","IS 13935:2009 — repair and seismic strengthening of masonry buildings, if masonry is affected"],
    ndt:["Rebound Hammer — surface uniformity screening","Ultrasonic Pulse Velocity (UPV) — concrete uniformity / suspected defects","Half-Cell Potential — corrosion probability mapping","Cover meter / GPR and local bar exposure — cover and reinforcement condition","Carbonation depth and chloride content tests"]
  },
  flexural: {
    id:"flexural", name:"Beam flexural cracking", short:"Flexural cracking", category:"Reinforced concrete distress",
    severity:"Moderate", risk:57, code:"RF-02", confidence:89,
    cause:"Flexural tension, excessive loading, inadequate reinforcement, long-term deflection, shrinkage or restraint may produce cracks near the tension face. Crack width, pattern, loading history and whether cracks are active are essential to interpretation.",
    cues:"Predominantly vertical cracks near the beam soffit around the high-moment region; possible sagging or serviceability concerns.",
    remedy:["Record crack locations and widths; install tell-tales or gauges if movement is suspected.","Check loading, support conditions, beam dimensions, reinforcement detailing and deflection against the design basis.","For stable, dormant structural cracks, inject a compatible low-viscosity epoxy under a designed procedure; do not inject moving or wet cracks indiscriminately.","Where analysis requires strengthening, design bonded CFRP laminates or steel plates with anchorage and end-debonding checks.","Prepare substrate, install strengthening system to manufacturer specifications, inspect bond quality and reinstate fire / environmental protection."],
    materials:["Structural epoxy injection resin (selected for crack width and moisture condition)","CFRP laminate / fabric system or designed steel plate","Primer, saturant and structural adhesive","Fire-protective and UV-resistant coating as required"],
    cost:"₹120–350 / sq.ft (indicative; strengthening system and access dependent)",
    codes:["IS 456:2000 — strength, serviceability and detailing","IS 15988:2013 — existing RC building assessment / strengthening context","IS 875 (Part 2) — imposed loads, where relevant"],
    ndt:["Crack-width mapping and monitoring","Rebound Hammer / UPV as supplementary concrete screening","Cover meter / GPR to locate reinforcement","Load history and deflection survey; structural analysis"]
  },
  shear: {
    id:"shear", name:"Diagonal shear cracks", short:"Shear cracking", category:"Structural distress",
    severity:"Critical", risk:91, code:"RF-03", confidence:88,
    cause:"Diagonal tension cracking may indicate high shear demand, inadequate transverse reinforcement, poor detailing, support distress, load changes or seismic actions. Sudden diagonal cracks require urgent engineering review.",
    cues:"Inclined cracks, often approximately 30–45 degrees, near supports or beam-column joints; pattern and location matter.",
    remedy:["Restrict access and loading; provide temporary support if directed by the responsible engineer.","Map crack geometry and inspect supports, joints, stirrups, anchorage and any signs of crushing or displacement.","Undertake structural analysis using verified dimensions, reinforcement details and realistic load combinations.","Design CFRP U-wraps / full wraps, steel jacketing or another strengthening system for shear demand, anchorage, fire and durability.","Prepare substrate, round sharp corners to system requirements, install designed wrap layers and anchors, cure and conduct quality checks."],
    materials:["CFRP fabric and compatible epoxy resin system","Primer, putty and saturant","Mechanical anchors / end anchors where designed","Protective coating and fire protection where required"],
    cost:"₹250–650 / sq.ft (indicative; wrap configuration and access dependent)",
    codes:["IS 456:2000 — shear design and detailing","IS 15988:2013 — seismic evaluation / retrofit of existing RC buildings","IS 1893 (Part 1):2016 — seismic demand, where applicable"],
    ndt:["Detailed crack mapping and crack monitoring","UPV / Rebound Hammer for concrete condition screening","Cover meter / GPR and selective reinforcement exposure","Half-cell potential if corrosion is suspected"]
  },
  masonry: {
    id:"masonry", name:"Masonry diagonal / stepped cracking", short:"Masonry cracking", category:"Masonry distress",
    severity:"Moderate", risk:64, code:"RF-04", confidence:90,
    cause:"Differential foundation movement, thermal/moisture movement, inadequate lintel or tie detailing, out-of-plane action, weak mortar or seismic in-plane shear can create stepped or diagonal cracking. Identify whether movement is ongoing before repair.",
    cues:"Stepped cracking along bed and head joints, diagonal cracks from openings, separation at wall junctions or gaps at frame interfaces.",
    remedy:["Survey crack pattern, plumbness, wall restraint and foundation movement; monitor active cracks before cosmetic repair.","Remove loose plaster and unsound mortar locally; investigate drainage, leaks and nearby excavation.","For stable cracks, rake and repoint joints or install engineered helical-bar stitching across cracks with compatible grout.","Where required by analysis, install anchored welded wire mesh / ferrocement or designed FRP reinforcement on one or both faces.","Apply compatible render or shotcrete in controlled layers; ensure mesh anchorage, curing and connection to the surrounding frame."],
    materials:["Helical stainless-steel bars and grout","Welded wire mesh / galvanized mesh","Cementitious polymer-modified grout / shotcrete","Anchors, connectors and compatible plaster system"],
    cost:"₹90–260 / sq.ft (indicative; wall thickness and access dependent)",
    codes:["IS 1905:1987 — structural use of unreinforced masonry","IS 4326:2013 — earthquake-resistant design and construction of buildings","IS 13935:2009 — repair and seismic strengthening of masonry buildings"],
    ndt:["Crack-width and level monitoring","Plumbness / out-of-plane survey","Infrared moisture survey where dampness is present","Selective mortar / masonry sampling and borescope inspection"]
  },
  softstorey: {
    id:"softstorey", name:"Seismic soft-storey vulnerability", short:"Soft-storey sway", category:"Seismic irregularity",
    severity:"Critical", risk:96, code:"RF-05", confidence:85,
    cause:"A comparatively open or weak ground storey can have much lower lateral stiffness and strength than upper floors. Infill discontinuity, open parking, column discontinuity and poor ductile detailing can concentrate drift and plastic hinging at the lower level.",
    cues:"Open ground floor beneath infilled upper storeys, weak-column / strong-beam concern, concentrated drift or damage at ground-storey columns.",
    remedy:["Commission a building-wide condition survey and collect drawings, material strengths, reinforcement details and occupancy / soil data.","Develop and calibrate a three-dimensional analytical model; evaluate torsion, drift, P-Delta effects, diaphragm and foundation demands.","Compare retrofit schemes, including steel bracing, RC shear walls, column jacketing or other engineered systems.","Design new elements, collectors, diaphragm connections and foundations for force transfer; check compatibility and construction sequencing.","Install temporary supports as designed, construct retrofit elements in a controlled sequence and instrument / inspect the building after intervention."],
    materials:["Structural steel bracing and gusset / anchor assemblies","Reinforced concrete shear-wall system and reinforcement","High-strength non-shrink grout and connection plates","Foundation strengthening materials as designed"],
    cost:"₹350–900+ / sq.ft of affected floor area (conceptual allowance only; project-specific design required)",
    codes:["IS 1893 (Part 1):2016 — criteria for earthquake resistant design","IS 13920:2016 — ductile design and detailing of RC structures","IS 456:2000 — RC design and detailing","IS 15988:2013 — seismic evaluation and strengthening of existing RC buildings"],
    ndt:["Rebound Hammer and UPV for concrete screening","Cover meter / GPR and selective reinforcement exposure","Half-cell potential where corrosion is suspected","Ambient vibration / modal testing where warranted","Foundation and geotechnical investigation as required"]
  }
};

export const samples = [
  {id:"corrosion", label:"Corroded column", image:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900&q=85"},
  {id:"flexural", label:"Beam cracking", image:"https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=85"},
  {id:"shear", label:"Diagonal shear", image:"https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=900&q=85"},
  {id:"masonry", label:"Masonry cracking", image:"https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?w=900&q=85"},
  {id:"softstorey", label:"Soft-storey frame", image:"https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900&q=85"}
];
