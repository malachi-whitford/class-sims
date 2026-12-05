/* =====================================================================
   CATALOG — the only file you need to edit to add, remove, or move items.
   =====================================================================

   TOPICS become the tabs on the home page, in the order listed here.
     id       : short code used in the page address (e.g. .../#soils)
     label    : the text shown on the tab
     blurb    : one line shown under the tabs when that topic is open
     sections : headings inside the tab: { id, label, blurb (optional) }

   ITEMS are the cards. Each item needs:
     title  : card title
     where  : list of "topic/section" places the card appears, e.g.
              ["ecology/populations"], or two places to show it in two tabs:
              ["ecology/populations"]
              (cards appear in the order they are listed in this file)
     type   : "sim"  = an HTML simulation stored in this repo (sims/<folder>/index.html)
              "app"  = a web app hosted somewhere else (Google Apps Script, etc.)
              "link" = any other outside resource (a Google Doc, video, website)
     url    : for "sim", the folder path, e.g. "sims/osmosis/"
              for "app" or "link", the full https:// address
     desc   : one or two sentences describing what students do
     tags   : (optional) short keywords that show on the card and help search

   To add a new simulation:
     1. Create a folder in /sims, e.g. sims/soil-texture/
     2. Put the HTML in that folder and name it index.html
     3. Copy one of the items below, paste it in, and change the details.
   ===================================================================== */

const TOPICS = [
  { id: "soils", label: "Soil",
    blurb: "One or two simulations for each lecture week of PLS 2: Soils, in course order.",
    sections: [
      { id: "w1",  label: "Week 1: Importance of Soil" },
      { id: "w2",  label: "Week 2: Scientific Method and Chemistry" },
      { id: "w3",  label: "Week 3: Soil Formation" },
      { id: "w4",  label: "Week 4: Soil Taxonomy" },
      { id: "w5",  label: "Week 5: Physical Properties of Soil" },
      { id: "w7",  label: "Week 7: Soil Chemistry" },
      { id: "w8",  label: "Week 8: Soil Biology" },
      { id: "w9",  label: "Week 9: Plant Nutrients" },
      { id: "w10", label: "Week 10: Nutrient Management and Impacts" },
      { id: "w11", label: "Week 11: Soil and Water" },
      { id: "w13", label: "Week 13: Saline, Serpentine, and Other Notable Soils" },
      { id: "w14", label: "Week 14: Tillage Practices and Sustainable Farming Systems" },
      { id: "w15", label: "Week 15: Soil Surveys" },
      { id: "w16", label: "Week 16: Erosion" },
      { id: "w17", label: "Week 17: Environmental Integrity" } ] },
  { id: "plants", label: "Plant Science",
    blurb: "One simulation for each week of PLS 1, in course order.",
    sections: [
      { id: "w1", label: "Week 1: What Makes a Plant a Plant?" },
      { id: "w2", label: "Week 2: Life's Building Blocks" },
      { id: "w3", label: "Week 3: Plant Cells" },
      { id: "w4", label: "Week 4: Plant Genetics" },
      { id: "w5", label: "Week 5: Tissues and Growth" },
      { id: "w6", label: "Week 6: Plant Diversity: Seedless Plants" },
      { id: "w7", label: "Week 7: Plant Diversity: Seed Plants" },
      { id: "w8", label: "Week 8: Stems and Leaves" },
      { id: "w9", label: "Week 9: Plant Metabolism" },
      { id: "w10", label: "Week 10: Roots and Soils" },
      { id: "w11", label: "Week 11: Water and Nutrient Transport" },
      { id: "w12", label: "Week 12: Environmental Responses" },
      { id: "w13", label: "Week 13: Nutrients and Hormones" },
      { id: "w14", label: "Week 14: Plant Ecology" },
      { id: "w15", label: "Week 15: Agriculture and Food Insecurity" },
      { id: "w16", label: "Week 16: Plant Pests" },
      { id: "w17", label: "Week 17: Plants in a Changing Climate" } ] },
  { id: "ecology", label: "Ecology & Environmental Science",
    blurb: "From single populations to whole ecosystems, the atmosphere and climate, and how science informs conservation.",
    sections: [
      { id: "populations",  label: "Populations",                blurb: "How populations grow, and how we count and project them." },
      { id: "interactions", label: "Species interactions",       blurb: "Predators, prey, competitors, and contests." },
      { id: "ecosystems",   label: "Communities and ecosystems", blurb: "Diversity, energy flow, and change over time." },
      { id: "conservation", label: "Conservation and environmental policy", blurb: "Laws, shared resources, and managing land." },
      { id: "climate",      label: "Greenhouse effect and climate" },
      { id: "ozone",        label: "The ozone layer" },
      { id: "air",          label: "Air quality" },
      { id: "circulation",  label: "Global winds and climate zones" } ] },
  { id: "evolution", label: "Evolution",
    blurb: "How species are related, and how scientists draw, read, and name the tree of life.",
    sections: [
      { id: "phylogeny", label: "Reading phylogenies" } ] },
  { id: "other", label: "Other Sims",
    blurb: "Water treatment and field biology review.",
    sections: [
      { id: "coag",    label: "Water treatment: coagulation, flocculation, and settling", blurb: "How drinking water is made clean and safe." },
      { id: "species", label: "Field biology: species identification", blurb: "Species ID practice for BIOL 7 field trips." } ] }
];

// Old page addresses (e.g. .../#population, .../#atmosphere) still open the matching new tab.
const TOPIC_ALIASES = { cells: "plants", atmosphere: "ecology", water: "other", fieldbio: "other",
  population: "ecology", community: "ecology", ecosystems: "ecology", behavior: "ecology", environment: "ecology", field: "ecology" };

const ITEMS = [


  {
    title: "Doing Plant Science: Hypotheses and Experiments",
    where: ["plants/w1", "soils/w2"],
    type: "sim",
    url: "sims/experimental-design/",
    desc: "Sort questions, hypotheses, and predictions, basic and applied science, and theories and laws. Then design a fertilizer experiment, run it, and repeat it 100 times to see how controls, randomizing, and replicates change the answer.",
    tags: ["scientific method", "experimental design", "variables", "replicates"]
  },
  {
    title: "Life on Land: Adaptations and Alternation of Generations",
    where: ["plants/w2"],
    type: "sim",
    url: "sims/alternation-generations/",
    desc: "Move an alga from a pond to a dry hillside and add land adaptations (cuticle, stomata, roots, vascular tissue, apical meristems, sporangia, gametangia) to solve each challenge. Then step through the alternation of generations in mosses, ferns, and flowering plants.",
    tags: ["land adaptations", "alternation of generations", "bryophytes", "ferns"]
  },
  {
    title: "Plant Cells: Organelles, Cell Types, and Mitosis",
    where: ["plants/w3"],
    type: "sim",
    url: "sims/mitosis-root-tip/",
    desc: "Click through all 17 structures of a plant cell, identify tissues on a real stained stem cross section, see each phase of mitosis in real onion cells, then classify every cell in a real root tip photo and estimate how long each phase lasts.",
    tags: ["organelles", "plant cell types", "mitosis", "PMAT"]
  },
  {
    title: "Mendel's Peas: Genetic Crosses",
    where: ["plants/w4"],
    type: "sim",
    url: "sims/mendel-genetics/",
    desc: "Pick parent genotypes for one or two traits, build the Punnett square, and grow 20, 100, or 1,000 offspring to compare observed and expected ratios.",
    tags: ["Punnett square", "dihybrid", "Mendel"]
  },
  {
    title: "Meristems and Growth",
    where: ["plants/w5"],
    type: "sim",
    url: "sims/meristems-growth/",
    desc: "Grow a bean and a grass week by week. Pinch the bean's shoot tip or mow both to see apical dominance, axillary buds, intercalary meristems, and growth in width.",
    tags: ["meristems", "apical dominance", "primary growth", "secondary growth"]
  },
  {
    title: "Evolution of Land Plants",
    where: ["plants/w6"],
    type: "sim",
    url: "sims/land-plant-evolution/",
    desc: "Build the land plant family tree one innovation at a time (cuticle, stomata, vascular tissue, seeds, flowers) and see how each one solved a problem of life on land.",
    tags: ["cladogram", "bryophytes", "vascular plants", "seeds"]
  },
  {
    title: "Flower to Fruit",
    where: ["plants/w7"],
    type: "sim",
    url: "sims/flower-to-fruit/",
    desc: "Label the flower, then follow pollination, pollen tubes, and double fertilization. Change how much pollen arrives and see how many seeds form and how the fruit develops.",
    tags: ["pollination", "double fertilization", "fruit", "seed"]
  },
  {
    title: "Woody Stem Builder",
    where: ["plants/w8"],
    type: "sim",
    url: "sims/woody-stem/",
    desc: "Grow a trunk year by year with different rainfall histories and label every layer from pith to cork. Then age a mystery log and find its drought years.",
    tags: ["secondary growth", "tree rings", "vascular cambium", "bark"]
  },
  {
    title: "Photosynthesis: C₃, C₄, CAM & Photorespiration",
    where: ["plants/w9"],
    type: "sim",
    url: "sims/photosynthesis-pathways/",
    desc: "Adjust light, CO₂, and temperature to see what limits photosynthesis, watch Rubisco choose between CO₂ and O₂, and compare C₃, C₄, and CAM plants across habitats.",
    tags: ["photosynthesis", "Rubisco", "C4", "CAM", "quiz"]
  },
  {
    title: "Root Uptake Pathways",
    where: ["plants/w10"],
    type: "sim",
    url: "sims/root-uptake/",
    desc: "Follow water, K⁺, Na⁺, and phosphate through the apoplast and symplast to the xylem. Turn the Casparian strip off, raise the soil salt, and add mycorrhizal fungi.",
    tags: ["apoplast", "symplast", "Casparian strip", "mycorrhizae"]
  },
  {
    title: "Soil Water",
    where: ["soils/w11"],
    type: "sim",
    url: "sims/soil-water/",
    desc: "Explore soil water potential, soil water content, infiltration and permeability, and what happens to redox chemistry when soils flood.",
    tags: ["soil water", "infiltration", "redox", "water potential"]
  },
  {
    title: "Water Potential in Plants",
    where: ["plants/w11", "soils/w11"],
    type: "sim",
    url: "sims/plant-water-potential/",
    desc: "Follow water from the soil into the root, up the xylem, and out through transpiration, using the water potential equation at each step.",
    tags: ["water potential", "xylem", "transpiration"]
  },  {
    title: "Osmolarity & Tonicity: Plant Cells",
    where: ["plants/w11"],
    type: "sim",
    url: "sims/plant-cell-tonicity/",
    desc: "Compare three plant cells in hypotonic, isotonic, and hypertonic solutions. See turgor pressure, plasmolysis, and water potential (Ψ = Ψs + Ψp).",
    tags: ["tonicity", "plasmolysis", "turgor", "water potential"]
  },  {
    title: "Osmosis",
    where: ["plants/w11"],
    type: "sim",
    url: "sims/osmosis/",
    desc: "Two chambers separated by a membrane that lets water through but not solutes. Change the solute on each side and watch the water level shift.",
    tags: ["osmosis", "tonicity", "membranes"]
  },
  {
    title: "What's in a Soil?",
    where: ["soils/w1"],
    type: "sim",
    url: "sims/soil-composition/",
    desc: "Zoom into five soils, from ideal loam to compacted soil and peat, and add water to watch air and water share the pore space. Then explore the six jobs soil does in a landscape.",
    tags: ["soil composition", "pore space", "soil functions"]
  },
  {
    title: "Grow a Soil Profile",
    where: ["soils/w3"],
    type: "sim",
    url: "sims/soil-formation/",
    desc: "Set parent material, climate, vegetation, and slope, then run time forward up to 500,000 years. Watch additions, losses, translocations, and transformations build horizons and see which soil order forms.",
    tags: ["CLORPT", "horizons", "soil-forming processes"]
  },
  {
    title: "Key Out a Soil Order",
    where: ["soils/w4"],
    type: "sim",
    url: "sims/soil-orders/",
    desc: "Classify 12 real soil profiles, from Delta peat to the San Joaquin series, by answering the Soil Taxonomy key questions in order. Then review all 12 orders and their root words.",
    tags: ["soil taxonomy", "soil orders", "diagnostic horizons"]
  },
  {
    title: "Soil Texture, Density, and Porosity",
    where: ["soils/w5"],
    type: "sim",
    url: "sims/soil-texture/",
    desc: "Find any mix of sand, silt, and clay on the USDA texture triangle and in a mason jar. Then compact a soil with a tractor and watch bulk density rise and large pores disappear.",
    tags: ["texture triangle", "bulk density", "porosity", "compaction"]
  },
  {
    title: "Decomposition and the C:N Ratio",
    where: ["soils/w8"],
    type: "sim",
    url: "sims/decomposition-cn/",
    desc: "Mix alfalfa, compost, corn stalks, straw, or sawdust into soil and follow the nitrogen a crop could use for 120 days. See when microbes tie up nitrogen and when they release it.",
    tags: ["decomposition", "C:N ratio", "immobilization", "mineralization"]
  },
  {
    title: "Salty, Sodic, and Serpentine Soils",
    where: ["soils/w13"],
    type: "sim",
    url: "sims/salt-serpentine/",
    desc: "Raise salinity and sodium to see crop yields drop and clay disperse, then fix the soil with leaching and gypsum. Lower the calcium-to-magnesium ratio to see why serpentine soils have their own plants.",
    tags: ["saline", "sodic", "gypsum", "serpentine"]
  },
  {
    title: "Tillage and Soil Health Over the Decades",
    where: ["soils/w14"],
    type: "sim",
    url: "sims/tillage-decades/",
    desc: "Farm a Central Valley field for 30 years with plowing, reduced tillage, or no-till, with or without residue and cover crops. Compare fast changes (structure, erosion) with slow ones (organic matter).",
    tags: ["tillage", "no-till", "cover crops", "soil organic matter"]
  },
  {
    title: "Be the Soil Surveyor",
    where: ["soils/w15"],
    type: "sim",
    url: "sims/soil-survey/",
    desc: "Use landscape clues and 18 auger holes to map six real soil series from the valley floor into the Sierra foothills near Fresno. Check your map and find the inclusions.",
    tags: ["soil survey", "map units", "inclusions", "soil series"]
  },
  {
    title: "Erosion: The Universal Soil Loss Equation",
    where: ["soils/w16"],
    type: "sim",
    url: "sims/erosion-rusle/",
    desc: "Change rainfall, soil, slope, cover, and practices to see sheet, rill, and gully erosion. Find a combination that keeps soil loss under the tolerable 5 tons per acre per year.",
    tags: ["USLE", "erosion", "conservation practices"]
  },
  {
    title: "Soil Carbon and Climate",
    where: ["soils/w17"],
    type: "sim",
    url: "sims/soil-carbon/",
    desc: "Treat soil carbon like a bank account: add deposits with residue, cover crops, and compost, and watch withdrawals rise with plowing and warming. Then thaw permafrost and see the feedback loop.",
    tags: ["soil carbon", "climate change", "permafrost", "feedback"]
  },
  {
    title: "Soil Cation Exchange Lab",
    where: ["soils/w7"],
    type: "sim",
    url: "sims/soil-cation-exchange/",
    desc: "See why some cations are held more tightly than others, build soils with different CEC and base saturation, and watch roots trade H⁺ for nutrients.",
    tags: ["CEC", "base saturation", "cations", "roots"]
  },
  {
    title: "Soil pH: Hydrogen Adsorption & Desorption",
    where: ["soils/w2", "soils/w7"],
    type: "sim",
    url: "sims/soil-ph/",
    desc: "Compare two soils side by side as pH changes. Add acid or lime and see how H⁺ and Al³⁺ displace base cations and how buffering differs between sandy and clay soils.",
    tags: ["pH", "buffering", "lime", "CEC"]
  },
  {
    title: "Tropisms and Auxin",
    where: ["plants/w12"],
    type: "sim",
    url: "sims/tropisms-auxin/",
    desc: "Aim the light and watch auxin move to the shaded side, repeat the Darwin and Boysen-Jensen coleoptile experiments, and turn a seedling on its side to compare shoots and roots.",
    tags: ["phototropism", "gravitropism", "auxin", "experiments"]
  },
  {
    title: "Plant Nutrient Deficiencies",
    where: ["plants/w13", "soils/w9"],
    type: "sim",
    url: "sims/nutrient-deficiency/",
    desc: "Starve a plant of any of the 14 essential mineral nutrients and watch the signs develop. See what each nutrient does, whether the plant can move it from old leaves to new growth, and where to look first. Then practice on real photos: mark the signs, pick the nutrient, and get feedback.",
    tags: ["macronutrients", "micronutrients", "mobility", "chlorosis", "diagnosis"]
  },
  {
    title: "California Rain Shadow",
    where: ["plants/w14"],
    type: "sim",
    url: "sims/rain-shadow/",
    desc: "Send moist Pacific air over the Coast Ranges and the Sierra Nevada. See how cooling, rain, and sinking warm air shape plant communities from the coast to the Owens Valley.",
    tags: ["rain shadow", "Sierra Nevada", "biomes", "California"]
  },
  {
    title: "Farm Manager: 10 Years on the Farm",
    where: ["plants/w15", "soils/w10"],
    type: "sim",
    url: "sims/farm-manager/",
    desc: "Choose tillage, nitrogen rate, rotation, and pest control for a Central Valley corn field. Track yield, profit, soil organic matter, nitrate leaching, and pest resistance through droughts and outbreaks.",
    tags: ["sustainable agriculture", "fertilizer", "IPM", "soil health"]
  },
  {
    title: "Invasion! Managing Yellow Starthistle",
    where: ["plants/w16"],
    type: "sim",
    url: "sims/invasion-spread/",
    desc: "Manage a foothill ranch on a yearly budget. Hand pull, spray, mow, or release biocontrol to stop yellow starthistle as it spreads along roads and returns from the seed bank.",
    tags: ["invasive species", "weed management", "biocontrol", "California"]
  },
  {
    title: "Plants on the Move: Sierra Range Shifts",
    where: ["plants/w17"],
    type: "sim",
    url: "sims/plants-on-the-move/",
    desc: "Warm the Sierra Nevada under two emissions scenarios and watch plant zones climb uphill, shrink, and run out of mountain, with and without migration lag.",
    tags: ["climate change", "range shift", "elevation", "alpine"]
  },
  {
    title: "Population Growth: Exponential, Logistic & Chaos",
    where: ["ecology/populations"],
    type: "sim",
    url: "sims/population-growth/",
    desc: "Release rabbits on an island and compare exponential (r), geometric (λ), and logistic (K) growth, then push a population into cycles and chaos with a cobweb plot and bifurcation diagram.",
    tags: ["N", "r", "λ", "K", "logistic", "chaos"]
  },
  {
    title: "Mark–Recapture",
    where: ["ecology/populations"],
    type: "sim",
    url: "sims/mark-recapture/",
    desc: "Net, tag, and release fish in a murky pond, then recapture and estimate the population with Lincoln–Petersen and Chapman. Break the method's assumptions and see how estimates go wrong.",
    tags: ["Lincoln–Petersen", "Chapman", "population estimate", "field methods"]
  },
  {
    title: "Which Life Stage Matters Most? (Sea Turtles)",
    where: ["ecology/populations"],
    type: "sim",
    url: "sims/stage-sensitivity/",
    desc: "Protect different life stages of loggerhead sea turtles and see which raises the population growth rate most, with a stage-based matrix model, projections, and elasticity analysis.",
    tags: ["stage matrix", "sensitivity", "elasticity", "λ", "Crouse"]
  },
  {
    title: "Lotka–Volterra: Predators, Prey & Competitors",
    where: ["ecology/interactions"],
    type: "sim",
    url: "sims/lotka-volterra/",
    desc: "Watch hares and lynx cycle and trace their path on a phase plot, then pit two Paramecium species against each other and use isoclines to predict exclusion or coexistence.",
    tags: ["Lotka–Volterra", "predator–prey", "competition", "isoclines", "phase plot"]
  },
  {
    title: "Trophic Cascade: Spiders, Grasshoppers & Grass",
    where: ["ecology/interactions"],
    type: "sim",
    url: "sims/trophic-cascade/",
    desc: "Three identical cages of grass, goldenrod, and grasshoppers: no spiders, hunting spiders, and glued spiders that can only scare. Watch grasshoppers switch to goldenrod for cover, and separate eating (consumptive) from fear (non-consumptive) effects.",
    tags: ["trophic cascade", "non-consumptive effects", "predation risk", "Schmitz", "indirect effects"]
  },
  {
    title: "Hawks and Doves: Game Theory",
    where: ["ecology/interactions"],
    type: "sim",
    url: "sims/hawk-dove/",
    desc: "Birds that always fight (hawks) or only display (doves) compete over food. Change the value of food and the cost of fighting and watch the population evolve to an evolutionarily stable mix.",
    tags: ["game theory", "ESS", "hawk–dove", "evolution"]
  },
  {
    title: "Species Diversity Calculator",
    where: ["ecology/ecosystems"],
    type: "sim",
    url: "sims/species-diversity/",
    desc: "Enter species counts from several sites (or use an example data set) to calculate richness, Simpson's and Shannon's indices, and alpha, beta, and gamma diversity, with charts, step-by-step math, and a check-your-work tool.",
    tags: ["biodiversity", "Simpson", "Shannon", "beta diversity", "Jaccard"]
  },
  {
    title: "The Energy Pyramid",
    where: ["ecology/ecosystems"],
    type: "sim",
    url: "sims/energy-flow/",
    desc: "A live energy pyramid from grass to hawks: each level is drawn as wide as its energy, with glowing energy dots, losses to heat and decomposers, and why eating lower on the food chain feeds more people.",
    tags: ["trophic levels", "10% rule", "energy pyramid", "food chain"]
  },
  {
    title: "Succession and Fire in the Sierra Nevada",
    where: ["ecology/ecosystems"],
    type: "sim",
    url: "sims/succession/",
    desc: "Watch bare granite and an abandoned pasture grow into Sierra forest, with soil and sunlight meters that show why species replace each other. Then see how fire suppression builds fuel and sets up megafires.",
    tags: ["succession", "Sierra Nevada", "fire suppression", "megafire", "ponderosa pine"]
  },
  {
    title: "Field Biology Species Review",
    where: ["other/species"],
    type: "sim",
    url: "sims/field_bio_review/",
    desc: "Flashcard study tools for the species from each semester's BIOL 7 field trips. Pick your semester and practice your IDs.",
    tags: ["BIOL 7", "species ID", "flashcards"]
  },
  {
    title: "Environmental Laws in the Field",
    where: ["ecology/conservation"],
    type: "sim",
    url: "sims/environmental-laws/",
    desc: "Learn environmental laws from the perspective of a consulting or agency biologist: what triggers each law, what you survey for, and what goes in your report.",
    tags: ["CEQA", "NEPA", "ESA", "CESA", "Clean Water Act", "quiz"]
  },
  {
    title: "Tragedy of the Commons",
    where: ["ecology/conservation"],
    type: "sim",
    url: "sims/tragedy-commons/",
    desc: "Run a herd on a shared pasture with four other herders. See why everyone adding cows ruins the grass, then try community limits and private plots.",
    tags: ["commons", "sustainability", "Hardin", "Ostrom", "overgrazing"]
  },
  {
    title: "Species Distribution Models: A MaxEnt Analysis",
    where: ["plants/w17", "ecology/conservation"],
    type: "sim",
    url: "sims/species-distribution/",
    desc: "Run a full species distribution model for blue oak with real data (GBIF records and WorldClim climate) in seven steps: clean a messy download, screen correlated climate variables, set the background, split training and testing data, fit MaxEnt, evaluate with AUC and thresholds, and project to a warmer future.",
    tags: ["SDM", "MaxEnt", "GBIF", "WorldClim", "multicollinearity", "blue oak"]
  },
  {
    title: "Fresno County Waste: Build Your Own Graphs",
    where: ["ecology/conservation"],
    type: "sim",
    url: "sims/waste-pathways/",
    desc: "Use real CalRecycle data on Fresno County's trash (every city plus the unincorporated county, 1998–2026) to build two graphs from a blank canvas: totals by type, and a relationship over time. Choose the chart type, axes, color, shape, size, trend lines and labels, then check whether your graph communicates clearly.",
    tags: ["solid waste", "landfills", "graphing", "data literacy", "Fresno County", "Clovis"]
  },
  {
    title: "What Makes a Greenhouse Gas? Light Meets the Air",
    where: ["ecology/climate"],
    type: "sim",
    url: "sims/molecules-light/",
    desc: "See why CO₂ and H₂O trap heat but N₂ and O₂ don't: watch light's electric field push on each molecule's partial charges, and compare the vibrations that make a molecule's charge lopsided. Microwave, visible, and UV light spin, excite, or split some molecules too. Then add CO₂ and water vapor to an atmosphere and see infrared get sent back down and the ground warm.",
    tags: ["greenhouse effect", "infrared", "CO₂", "climate", "light"]
  },
  {
    title: "A Planet's Energy Balance: How the Greenhouse Effect Sets Temperature",
    where: ["ecology/climate"],
    type: "sim",
    url: "sims/greenhouse-effect/",
    desc: "Watch sunlight arrive, reflect, and leave Earth as infrared. Change CO₂ and Earth's reflectivity from the last ice age to 2100, then compare Mercury, Venus, Earth, and Mars to see why Venus is the hottest planet.",
    tags: ["greenhouse effect", "energy balance", "CO₂", "albedo", "Venus"]
  },
  {
    title: "The Chapman Cycle: How the Ozone Layer Works",
    where: ["ecology/ozone"],
    type: "sim",
    url: "sims/chapman-cycle/",
    desc: "Watch UV light split O₂ and the pieces build ozone, molecule by molecule, until making and breaking reach a balance. Then add chlorine from CFCs and see ozone drop and more UV-B reach the ground.",
    tags: ["ozone", "Chapman cycle", "UV", "CFCs", "stratosphere"]
  },
  {
    title: "Inversion Layers: Why the Central Valley Traps Air Pollution",
    where: ["ecology/air"],
    type: "sim",
    url: "sims/valley-inversion/",
    desc: "See how inversions form: run a day–night cycle where the ground chills the air on long, calm winter nights (with tule fog and cold air draining off the foothills), and watch air sinking in the Pacific High warm by compression into a summer lid. Then see how the lid traps pollution from farms, Hwy 99, and Fresno–Clovis and drives up the Air Quality Index.",
    tags: ["temperature inversion", "air quality", "AQI", "PM2.5", "Central Valley", "tule fog"]
  },
  {
    title: "Global Air Circulation: Three Cells, Deserts, and Spinning Winds",
    where: ["plants/w14", "ecology/circulation"],
    type: "sim",
    url: "sims/global-circulation/",
    desc: "Follow air around the Hadley, Ferrel, and polar cells to see how pressure, volume, temperature, and water-holding capacity explain rain belts and deserts. Then spin the Earth to see the Coriolis effect bend the trade winds and westerlies, and compare how fast the ground moves at each latitude.",
    tags: ["air pressure", "Hadley cell", "deserts", "Coriolis effect", "trade winds", "climate zones"]
  },
  {
    title: "Reading Phylogenies: California Frogs, Kangaroo Rats, and Squirrels",
    where: ["evolution/phylogeny"],
    type: "sim",
    url: "sims/phylogenies/",
    desc: "Explore evolutionary trees of California frogs, kangaroo rats, and squirrels, including introduced species: switch between bracket, angled, and circular trees, point them any direction, rotate nodes, grow the tree through time, and map shared traits. Answer relatedness questions by tapping the tree, step through study by study how Pacific chorus frogs were lumped and split, compare endangered species and subspecies of kangaroo rats, and see why the ground squirrel genus Spermophilus was broken up.",
    tags: ["phylogeny", "cladogram", "common ancestor", "clade", "lumping vs splitting", "endangered species", "paraphyly"]
  },
  {
    title: "The Jar Test: Finding the Right Coagulant Dose",
    where: ["other/coag"],
    type: "sim",
    url: "sims/jar-test/",
    desc: "Run a six-jar test on average river water, storm runoff, or cold snowmelt: dose alum, rapid mix, slow mix, and settle, then find the best dose and scale it up to pounds per day. A close-up shows how canceling the particles' charge makes them stick, and how too much coagulant makes them repel again.",
    tags: ["jar test", "coagulation", "flocculation", "alum", "turbidity", "alkalinity", "lb/day"]
  }

  // ---------- Example web app (delete the two slashes at the start of each line to use) ----------
  // ,{
  //   title: "Trail Camera Reviewer",
  //   where: ["other/species"],
  //   type: "app",
  //   url: "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec",
  //   desc: "Review trail camera images and record species detections. Sign in with your college Google account.",
  //   tags: ["camera traps", "data"]
  // }
];
