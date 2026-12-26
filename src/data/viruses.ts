export type VirusVisualId =
  | 'bacteriophage-t4'
  | 'influenza'
  | 'coronavirus'
  | 'adenovirus'
  | 'hiv'
  | 'ebola'
  | 'rabies'
  | 'zika'
  | 'tmv';

export type GenomeCategory = 'DNA' | 'RNA' | 'Retrovirus';

export type TraitId =
  | 'target-cells'
  | 'host-range'
  | 'replication'
  | 'infection'
  | 'transmission'
  | 'evasion';

export type SpecimenFormatId = 'digital-atlas' | 'acrylic-model' | 'classroom-pack';

export interface SpecimenFormat {
  id: SpecimenFormatId;
  label: string;
  description: string;
  priceMultiplier: number;
}

export interface VirusSpecimen {
  id: VirusVisualId;
  name: string;
  displayName: string;
  subtitle: string;
  tagLabel: string;
  tagTone: 'teal' | 'amber' | 'crimson' | 'blue' | 'violet' | 'emerald' | 'slate' | 'cyan' | 'lime';
  summary: string;
  overview: string;
  featured: boolean;
  genomeCategory: GenomeCategory;
  genomeDetail: string;
  enveloped: boolean;
  sizeNm: number;
  sizeRange: string;
  shape: string;
  family: string;
  host: string;
  targetCells: string;
  transmissionRoute: string;
  biosafetyLevel: string;
  discoveredYear: number;
  basePrice: number;
  traits: TraitId[];
  keyFeatures: string[];
  accentHex: string;
  bgGradient: string;
}

export interface InsightItem {
  id: TraitId;
  group: 'specializations' | 'abilities';
  title: string;
  shortDescription: string;
  fullDescription: string;
  mechanismPoints: string[];
}

export interface EvolutionStage {
  id: string;
  label: string;
  eraLabel: string;
  summary: string;
  mechanism: string;
  exampleIds: VirusVisualId[];
}

export const SPECIMEN_FORMATS: SpecimenFormat[] = [
  {
    id: 'digital-atlas',
    label: 'Digital 3D Atlas',
    description: 'High-resolution interactive layer file with annotated study guide.',
    priceMultiplier: 1,
  },
  {
    id: 'acrylic-model',
    label: 'Acrylic Lab Model',
    description: 'Precision laser-etched desktop specimen block on anodized stand.',
    priceMultiplier: 2.8,
  },
  {
    id: 'classroom-pack',
    label: 'Classroom Print Pack',
    description: 'Set of 5 archival A2 structural posters with instructor slides.',
    priceMultiplier: 1.9,
  },
];

export const VIRUS_SPECIMENS: VirusSpecimen[] = [
  {
    id: 'bacteriophage-t4',
    name: 'Bacteriophage T4',
    displayName: 'BACTERIOPHAGE T4',
    subtitle: 'Complex structure',
    tagLabel: 'Complex structure',
    tagTone: 'teal',
    summary:
      'Complex icosahedral head, contractile tail sheath, and fibers engineered to inject DNA into bacteria.',
    overview:
      'Bacteriophage T4 is a canonical double-stranded DNA virus belonging to the Myoviridae morphology. It infects Escherichia coli using six long tail fibers to recognize host lipopolysaccharide receptors, then contracts its tail sheath like a microscopic syringe to inject its genome across the bacterial envelope.',
    featured: true,
    genomeCategory: 'DNA',
    genomeDetail: 'Linear dsDNA (~169 kbp)',
    enveloped: false,
    sizeNm: 200,
    sizeRange: '90 × 200 nm',
    shape: 'Complex (icosahedral head + tail)',
    family: 'Straboviridae',
    host: 'Escherichia coli',
    targetCells: 'Gram-negative bacterial outer membrane',
    transmissionRoute: 'Direct aqueous contact & lysis release',
    biosafetyLevel: 'BSL-1',
    discoveredYear: 1945,
    basePrice: 24,
    traits: ['target-cells', 'replication', 'infection'],
    keyFeatures: [
      'Elongated icosahedral capsid protects densely packed dsDNA under high internal pressure.',
      'Contractile helical sheath drives a rigid inner tail tube into the host cytoplasm.',
      'Six articulated tail fibers scan and lock onto OmpC and LPS surface markers.',
    ],
    accentHex: '#28c7b7',
    bgGradient: 'from-[#06182c] via-[#0a2540] to-[#081c30]',
  },
  {
    id: 'influenza',
    name: 'Influenza Virus',
    displayName: 'INFLUENZA VIRUS',
    subtitle: 'Influenza A virus',
    tagLabel: 'Enveloped RNA',
    tagTone: 'amber',
    summary:
      'Enveloped RNA virion studded with hemagglutinin and neuraminidase spikes around eight genome segments.',
    overview:
      'Influenza A is a spherical or pleomorphic enveloped virus containing eight negative-sense single-stranded RNA segments. Its segmented genome enables genetic reassortment when two strains coinfect a single host cell, driving seasonal epidemics and occasional antigenic shifts.',
    featured: true,
    genomeCategory: 'RNA',
    genomeDetail: 'Segmented (−)ssRNA (8 segments)',
    enveloped: true,
    sizeNm: 110,
    sizeRange: '80–120 nm',
    shape: 'Spherical / pleomorphic',
    family: 'Orthomyxoviridae',
    host: 'Humans, birds, swine',
    targetCells: 'Respiratory ciliated epithelial cells',
    transmissionRoute: 'Airborne respiratory droplets & aerosols',
    biosafetyLevel: 'BSL-2',
    discoveredYear: 1933,
    basePrice: 22,
    traits: ['host-range', 'transmission', 'evasion'],
    keyFeatures: [
      'Hemagglutinin (HA) trimers bind sialic acid receptors to mediate membrane fusion.',
      'Neuraminidase (NA) cleaves sialic acid to release newly budded viral progeny.',
      'Segmented RNA enables both rapid antigenic drift and rare reassortment shifts.',
    ],
    accentHex: '#e3b341',
    bgGradient: 'from-[#0d1f26] via-[#173035] to-[#0a181e]',
  },
  {
    id: 'coronavirus',
    name: 'Coronavirus',
    displayName: 'CORONAVIRUS',
    subtitle: 'Spike proteins',
    tagLabel: 'Spike proteins',
    tagTone: 'crimson',
    summary:
      'Crown-like club-shaped spike glycoproteins surrounding a large positive-sense single-stranded RNA genome.',
    overview:
      'Coronaviruses are named for the distinctive halo of club-shaped trimeric spike proteins visible under electron microscopy. They carry one of the largest RNA genomes among known viruses, stabilized by an encoded proofreading exoribonuclease complex.',
    featured: true,
    genomeCategory: 'RNA',
    genomeDetail: 'Linear (+)ssRNA (~29.9 kb)',
    enveloped: true,
    sizeNm: 120,
    sizeRange: '100–140 nm',
    shape: 'Spherical with crown spikes',
    family: 'Coronaviridae',
    host: 'Mammals and birds',
    targetCells: 'Upper & lower airway epithelium, ACE2+ cells',
    transmissionRoute: 'Respiratory aerosols, droplets, close contact',
    biosafetyLevel: 'BSL-2 / BSL-3',
    discoveredYear: 1965,
    basePrice: 26,
    traits: ['target-cells', 'transmission', 'evasion'],
    keyFeatures: [
      'Trimeric S (spike) glycoproteins recognize specific host cell surface receptors.',
      'Phospholipid bilayer envelope integrates M (membrane) and E (envelope) structural proteins.',
      'Internal helically coiled nucleocapsid shields the unusually long RNA genome.',
    ],
    accentHex: '#e05252',
    bgGradient: 'from-[#280b10] via-[#3c1218] to-[#1e080c]',
  },
  {
    id: 'adenovirus',
    name: 'Adenovirus',
    displayName: 'ADENOVIRUS',
    subtitle: 'Icosahedral capsid',
    tagLabel: 'Icosahedral capsid',
    tagTone: 'blue',
    summary:
      'Non-enveloped DNA virus distinguished by its sharp 20-faced icosahedral capsid and vertex fiber proteins.',
    overview:
      'Adenoviruses are remarkably resilient non-enveloped double-stranded DNA viruses. Their geometric capsid is constructed from 240 hexon trimers forming flat triangular faces and 12 penton bases capped with protruding antenna-like fibers that latch onto host CAR receptors.',
    featured: true,
    genomeCategory: 'DNA',
    genomeDetail: 'Linear dsDNA (~36 kbp)',
    enveloped: false,
    sizeNm: 90,
    sizeRange: '80–100 nm',
    shape: 'Icosahedral with fibers',
    family: 'Adenoviridae',
    host: 'Humans and vertebrates',
    targetCells: 'Respiratory, ocular, and intestinal epithelium',
    transmissionRoute: 'Droplets, fomites, and waterborne contact',
    biosafetyLevel: 'BSL-2',
    discoveredYear: 1953,
    basePrice: 20,
    traits: ['replication', 'infection', 'transmission'],
    keyFeatures: [
      'Symmetrical 20-face protein shell confers high environmental stability without a lipid coat.',
      'Knobbed penton fibers initiate high-affinity attachment and integrin-triggered entry.',
      'Widely studied as a precision viral vector framework for gene delivery research.',
    ],
    accentHex: '#3b82f6',
    bgGradient: 'from-[#061529] via-[#0c2b52] to-[#071930]',
  },
  {
    id: 'hiv',
    name: 'HIV',
    displayName: 'HIV',
    subtitle: 'Retrovirus',
    tagLabel: 'Retrovirus',
    tagTone: 'violet',
    summary:
      'Enveloped retrovirus carrying reverse transcriptase to integrate RNA-derived DNA into host immune cells.',
    overview:
      'Human Immunodeficiency Virus packages two copies of positive-sense single-stranded RNA inside a distinctive conical capsid core. Upon entering CD4+ immune cells, its reverse transcriptase enzyme synthesizes complementary DNA, which integrase inserts stably into host chromatin.',
    featured: true,
    genomeCategory: 'Retrovirus',
    genomeDetail: 'Diploid (+)ssRNA (~9.2 kb × 2)',
    enveloped: true,
    sizeNm: 120,
    sizeRange: '100–130 nm',
    shape: 'Spherical with conical core',
    family: 'Retroviridae',
    host: 'Humans',
    targetCells: 'CD4+ helper T cells and macrophages',
    transmissionRoute: 'Bloodborne and direct mucosal fluid exchange',
    biosafetyLevel: 'BSL-2+ / BSL-3',
    discoveredYear: 1983,
    basePrice: 28,
    traits: ['target-cells', 'replication', 'evasion'],
    keyFeatures: [
      'Gp120/gp41 envelope spikes bind CD4 together with CCR5 or CXCR4 coreceptors.',
      'Characteristic cone-shaped capsid houses two RNA strands plus viral enzymes.',
      'Error-prone reverse transcriptase fuels rapid intra-host genetic diversification.',
    ],
    accentHex: '#b84cd9',
    bgGradient: 'from-[#1e082b] via-[#340f47] to-[#170621]',
  },
  {
    id: 'ebola',
    name: 'Ebola Virus',
    displayName: 'EBOLA VIRUS',
    subtitle: 'Filamentous shape',
    tagLabel: 'Filamentous shape',
    tagTone: 'emerald',
    summary:
      'Filovirus known for its elongated twisting filamentous form housing negative-sense RNA inside a helix.',
    overview:
      'Ebola virus exhibits dramatic pleomorphic filamentous particles that often curl into U-shapes, loops, or shepherd’s crooks reaching over 900 nanometers in length. Its slender lipid envelope surrounds a tightly wound tubular helical nucleocapsid.',
    featured: true,
    genomeCategory: 'RNA',
    genomeDetail: 'Linear (−)ssRNA (~19 kb)',
    enveloped: true,
    sizeNm: 970,
    sizeRange: '80 × 800–1,100 nm',
    shape: 'Filamentous / coiled',
    family: 'Filoviridae',
    host: 'Fruit bats (suspected), primates, humans',
    targetCells: 'Macrophages, dendritic & endothelial cells',
    transmissionRoute: 'Direct contact with infected bodily fluids',
    biosafetyLevel: 'BSL-4',
    discoveredYear: 1976,
    basePrice: 26,
    traits: ['host-range', 'infection', 'evasion'],
    keyFeatures: [
      'Thread-like filamentous morphology maximizes membrane surface area during budding.',
      'Surface glycoproteins trigger macropinocytosis into host immune and vascular cells.',
      'Matrix protein VP40 drives assembly of long tubular viral filaments.',
    ],
    accentHex: '#35b84b',
    bgGradient: 'from-[#072110] via-[#0d3519] to-[#05180b]',
  },
  {
    id: 'rabies',
    name: 'Rabies Virus',
    displayName: 'RABIES VIRUS',
    subtitle: 'Bullet-shaped RNA',
    tagLabel: 'Helical bullet',
    tagTone: 'slate',
    summary:
      'Neurotropic bullet-shaped lyssavirus traveling along peripheral axons toward the central nervous system.',
    overview:
      'Rabies virus displays an unmistakable flat-ended bullet geometry roughly 180 nm long. Its helical ribonucleoprotein coils neatly inside a lipoprotein envelope densely coated with trimeric G glycoproteins that target acetylcholine receptors at neuromuscular junctions.',
    featured: false,
    genomeCategory: 'RNA',
    genomeDetail: 'Linear (−)ssRNA (~12 kb)',
    enveloped: true,
    sizeNm: 180,
    sizeRange: '75 × 180 nm',
    shape: 'Bullet-shaped helical',
    family: 'Rhabdoviridae',
    host: 'Broad mammalian host range',
    targetCells: 'Motor neurons and CNS neural pathways',
    transmissionRoute: 'Saliva exposure via animal bites',
    biosafetyLevel: 'BSL-2 / BSL-3',
    discoveredYear: 1885,
    basePrice: 21,
    traits: ['host-range', 'target-cells', 'infection'],
    keyFeatures: [
      'Flat base and rounded dome create a signature bullet silhouette in micrographs.',
      'Retrograde axonal transport carries viral particles silently toward the brain.',
      'Matrix protein M condenses the RNA coil tightly for stable packaging.',
    ],
    accentHex: '#64748b',
    bgGradient: 'from-[#0f172a] via-[#1e293b] to-[#0b1120]',
  },
  {
    id: 'zika',
    name: 'Zika Virus',
    displayName: 'ZIKA VIRUS',
    subtitle: 'Flavivirus shell',
    tagLabel: 'Vector-borne RNA',
    tagTone: 'cyan',
    summary:
      'Smooth icosahedral-symmetry enveloped flavivirus transmitted primarily by Aedes mosquitoes.',
    overview:
      'Zika virus arranges 180 interlocking envelope (E) protein dimers into a remarkably smooth herringbone lattice over its lipid bilayer. Unlike spiky coronaviruses, its flush outer architecture protects delicate fusion loops until acidic endosomes trigger structural rearrangement.',
    featured: false,
    genomeCategory: 'RNA',
    genomeDetail: 'Linear (+)ssRNA (~10.8 kb)',
    enveloped: true,
    sizeNm: 50,
    sizeRange: '45–55 nm',
    shape: 'Spherical herringbone',
    family: 'Flaviviridae',
    host: 'Humans, primates, Aedes mosquitoes',
    targetCells: 'Dermal dendritic cells & neural progenitors',
    transmissionRoute: 'Mosquito vector & vertical transmission',
    biosafetyLevel: 'BSL-2',
    discoveredYear: 1947,
    basePrice: 19,
    traits: ['host-range', 'transmission', 'replication'],
    keyFeatures: [
      'Compact 50 nm particle with tightly tiled E-protein dimers forming a smooth shell.',
      'Dual-host lifecycle requires replication efficiency inside both insect and mammal cells.',
      'Translates a single continuous polyprotein cleaved by viral and host proteases.',
    ],
    accentHex: '#06b6d4',
    bgGradient: 'from-[#052029] via-[#0b3847] to-[#04171e]',
  },
  {
    id: 'tmv',
    name: 'Tobacco Mosaic Virus',
    displayName: 'TOBACCO MOSAIC VIRUS',
    subtitle: 'Rigid helical rod',
    tagLabel: 'Plant helix',
    tagTone: 'lime',
    summary:
      'Historic hollow helical rod of 2,130 identical coat proteins spiraling around a single RNA strand.',
    overview:
      'Discovered in 1892, Tobacco Mosaic Virus (TMV) was the very first virus ever identified and crystallized. Its elegant self-assembling helical rod demonstrates minimalist biological engineering: over two thousand identical protein subunits lock precisely around a coiled RNA core.',
    featured: false,
    genomeCategory: 'RNA',
    genomeDetail: 'Linear (+)ssRNA (~6.4 kb)',
    enveloped: false,
    sizeNm: 300,
    sizeRange: '18 × 300 nm',
    shape: 'Rigid helical cylinder',
    family: 'Virgaviridae',
    host: 'Tobacco and solanaceous plants',
    targetCells: 'Plant mesophyll and phloem cells',
    transmissionRoute: 'Mechanical leaf contact & agricultural tools',
    biosafetyLevel: 'BSL-1',
    discoveredYear: 1892,
    basePrice: 18,
    traits: ['replication', 'host-range', 'transmission'],
    keyFeatures: [
      'Exact 16.3 protein subunits per helical turn wrap around a hollow 4 nm central channel.',
      'Self-assembles spontaneously in vitro from purified RNA and coat protein.',
      'Heat- and desiccation-resistant capsid remains viable on dry surfaces for years.',
    ],
    accentHex: '#65a30d',
    bgGradient: 'from-[#111e08] via-[#1f3410] to-[#0c1606]',
  },
];

export const SPECIALIZATIONS: InsightItem[] = [
  {
    id: 'target-cells',
    group: 'specializations',
    title: 'Target Cells',
    shortDescription: 'Surface receptors dictate which host tissues and cell types a virus can bind.',
    fullDescription:
      'Viral tropism describes the precise lock-and-key pairing between viral attachment proteins and host cell surface receptors. This molecular specificity determines whether a virus infects bacteria, respiratory airways, immune CD4+ lymphocytes, or neural tissue.',
    mechanismPoints: [
      'Primary receptor binding anchors the virion firmly to the plasma membrane.',
      'Coreceptors and proteases often act as secondary checkpoints before entry.',
      'Receptor distribution across organs explains characteristic tissue symptoms.',
    ],
  },
  {
    id: 'host-range',
    group: 'specializations',
    title: 'Host Range',
    shortDescription: 'Defines the span of species a virus can productively infect and replicate inside.',
    fullDescription:
      'Some viruses are strictly confined to a single bacterial strain, whereas others cross between insects, birds, bats, and humans. Host range depends on both receptor compatibility and the intracellular machinery available to support replication.',
    mechanismPoints: [
      'Specialist phages recognize exact outer-membrane molecules on single bacterial species.',
      'Vector-borne viruses alternate smoothly between invertebrate and vertebrate hosts.',
      'Cross-species spillover requires compatible entry, replication, and immune tolerance.',
    ],
  },
  {
    id: 'replication',
    group: 'specializations',
    title: 'Replication',
    shortDescription: 'Strategies for redirecting host polymerases and ribosomes to assemble virions.',
    fullDescription:
      'Lacking independent ribosomes or metabolic energy pathways, viruses act as genetic programmers. Depending on whether they carry DNA, RNA, or retroviral genomes, they transcribe mRNA, copy their nucleic acids, and orchestrate self-assembly inside the host.',
    mechanismPoints: [
      'DNA viruses often replicate inside the host nucleus using host or viral polymerases.',
      'RNA viruses encode dedicated RNA-dependent RNA polymerases for cytoplasmic copying.',
      'Retroviruses reverse-transcribe RNA into DNA and integrate permanently into host chromosomes.',
    ],
  },
];

export const ABILITIES: InsightItem[] = [
  {
    id: 'infection',
    group: 'abilities',
    title: 'Infection',
    shortDescription: 'Attachment, membrane fusion or DNA injection, and genome uncoating inside hosts.',
    fullDescription:
      'Productive infection proceeds through coordinated physical steps: docking onto target receptors, traversing the plasma membrane via fusion, endocytosis, or mechanical injection, and releasing intact genetic payload to initiate viral gene expression.',
    mechanismPoints: [
      'Non-enveloped phages inject naked DNA directly while leaving the capsid outside.',
      'Enveloped viruses fuse lipid bilayers at the cell surface or inside acidic endosomes.',
      'Uncoating exposes the genome to transcription enzymes while minimizing innate alarms.',
    ],
  },
  {
    id: 'transmission',
    group: 'abilities',
    title: 'Transmission',
    shortDescription: 'Pathways of spread via airborne droplets, surface contact, fluids, or vectors.',
    fullDescription:
      'A virus’s physical structure directly shapes how it travels between hosts. Rugged non-enveloped capsids endure water and dry surfaces, whereas fragile enveloped virions rely on intimate fluid exchange, respiratory aerosols, or arthropod vectors.',
    mechanismPoints: [
      'Respiratory viruses travel efficiently in exhaled droplets and suspended aerosols.',
      'Vector-borne flaviviruses hitchhike inside mosquito salivary glands.',
      'Capable environmental stability extends indirect contact transmission windows.',
    ],
  },
  {
    id: 'evasion',
    group: 'abilities',
    title: 'Evasion',
    shortDescription: 'Antigenic drift, glycan shielding, and latency mechanisms that evade immunity.',
    fullDescription:
      'Surviving host immune defenses requires continual adaptation. Viruses obscure vulnerable protein epitopes beneath host-derived sugar chains, mutate rapidly to slip past neutralizing antibodies, or downregulate cellular warning signals to persist longer.',
    mechanismPoints: [
      'Heavy glycosylation forms a sugar cloak across spike and envelope surfaces.',
      'High polymerase error rates constantly sample antibody-escaping amino acid changes.',
      'Latency and immunomodulatory proteins delay interferon and T-cell clearance.',
    ],
  },
];

export const EVOLUTION_STAGES: EvolutionStage[] = [
  {
    id: 'viral-origins',
    label: 'Viral Origins',
    eraLabel: 'Ancient deep time',
    summary:
      'Multiple evolutionary origins likely gave rise to viruses: ancient self-replicating nucleic acids, escaped cellular plasmids, and reduced intracellular parasites.',
    mechanism:
      'Hallmark capsid fold motifs shared across distant lineages indicate viruses co-evolved alongside the earliest cellular life on Earth.',
    exampleIds: ['bacteriophage-t4', 'tmv'],
  },
  {
    id: 'zoonosis',
    label: 'Zoonosis',
    eraLabel: 'Cross-species spillover',
    summary:
      'When wildlife reservoirs intersect closely with humans or livestock, surface-protein compatibility can permit occasional host jumps into new populations.',
    mechanism:
      'Ecological shifts, dense agriculture, and habitat overlap create repeated opportunities for spillover transmission.',
    exampleIds: ['influenza', 'coronavirus', 'ebola'],
  },
  {
    id: 'genetic-drift',
    label: 'Genetic Drift',
    eraLabel: 'Ongoing mutation',
    summary:
      'Accumulated point mutations and genome segment reassortments continuously reshape surface antigens across circulating viral lineages.',
    mechanism:
      'RNA polymerases and reverse transcriptases lack strict proofreading, generating diverse mutant swarms on which selection acts.',
    exampleIds: ['influenza', 'hiv'],
  },
  {
    id: 'adaptation',
    label: 'Adaptation',
    eraLabel: 'Host optimization',
    summary:
      'Natural selection favors variants with sharper receptor binding, improved replication balance, stable shedding, and refined immune evasion.',
    mechanism:
      'Over repeated transmission chains, newly emerged viruses gradually optimize transmissibility and persistence in their host species.',
    exampleIds: ['coronavirus', 'zika', 'adenovirus'],
  },
];

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(0)}`;
}

export function getSpecimenPrice(specimen: VirusSpecimen, formatId: SpecimenFormatId): number {
  const format = SPECIMEN_FORMATS.find((f) => f.id === formatId) ?? SPECIMEN_FORMATS[0];
  return Math.round(specimen.basePrice * format.priceMultiplier);
}

export function getTagStyle(tone: VirusSpecimen['tagTone']): string {
  switch (tone) {
    case 'teal':
      return 'bg-[#1f9e95] text-white';
    case 'amber':
      return 'bg-[#d4a017] text-[#0f172a]';
    case 'crimson':
      return 'bg-[#b93238] text-white';
    case 'blue':
      return 'bg-[#2a6db5] text-white';
    case 'violet':
      return 'bg-[#9333a8] text-white';
    case 'emerald':
      return 'bg-[#2d8c3c] text-white';
    case 'cyan':
      return 'bg-[#0e7490] text-white';
    case 'lime':
      return 'bg-[#4d7c0f] text-white';
    case 'slate':
    default:
      return 'bg-[#334155] text-white';
  }
}
