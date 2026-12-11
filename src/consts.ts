export const site = {
  name: 'SSCCS',
  fullName: 'Scheme–Segment Composition Computing System',
  organization: 'SSCCS Initiative',
  tagline: 'Computation as the observation of deterministic structure',
  description:
    'SSCCS is a geometric computing model: a computation is an observation over a coordinate space, not a sequence of instructions. State is the result of projection, and time is one coordinate among many.',
  docs: 'https://docs.ssccs.org',
  whitepaper: 'https://docs.ssccs.org/whitepaper/whitepaper.pdf',
  whitepaperHtml: 'https://docs.ssccs.org/whitepaper/whitepaper',
  projects: 'https://docs.ssccs.org/projects/',
  works: 'https://docs.ssccs.org/works/',
  axioms: 'https://docs.ssccs.org/axioms/',
  axiomsSsccs: 'https://docs.ssccs.org/axioms/ssccs.html',
  philosophy: 'https://docs.ssccs.org/philosophy/',
  direction: 'https://docs.ssccs.org/direction',
  github: 'https://github.com/ssccsorg',
  poc: 'https://docs.ssccs.org/poc/',
  sponsors: 'https://github.com/sponsors/ssccsorg',
  contact: 'contact@ssccs.org',
  // Key published on the organisation's navigation line.
  contactKey: 'https://keys.openpgp.org/search?q=0xF812D4374FEE96A1',
  contactKeyId: '0xF812D4374FEE96A1',
  // Key that signs commits in the official repository.
  commitKey: 'https://keys.openpgp.org/search?q=BCCB196BADF50C99',
  commitKeyId: 'BCCB196BADF50C99',
  whitepaperDoi: 'https://doi.org/10.5281/zenodo.18759106',
  whitepaperDoiId: '10.5281/zenodo.18759106',
  charter: 'https://ssccs.org/legal',
  provenance: 'https://ssccs.org/wpc2pa',
  isoTeams: 'https://www.iso.org/committee/6794475.html',
} as const;

// Destinations an outside reader arrives for. The document's own sections are
// reached from its contents list rather than from the masthead.
export const elsewhere = [
  { label: 'Documentation', href: site.docs },
  { label: 'Whitepaper', href: site.whitepaper },
  { label: 'Projects', href: site.projects },
  { label: 'PoC', href: site.poc },
  { label: 'Code', href: site.github },
] as const;

// Order the page reads in: the reader's questions first, the depth below them.
export const nav = [
  { id: 'work', label: 'Current work' },
  { id: 'projects', label: 'Projects' },
  { id: 'domains', label: 'Application domains' },
  { id: 'engagements', label: 'Engagements' },
  { id: 'sponsorship', label: 'Sponsorship' },
  { id: 'model', label: 'The model' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'principles', label: 'Design principles' },
] as const;

// Primitives of the ontology, in the order the monument builds them.
export const primitives = [
  {
    name: 'Segment S = (c, id)',
    body: 'Immutable. Sits on the coordinate space, and carries an identity derived from its coordinates: a hash of them in general, and the coordinate itself wherever the coordinate structure is self-validating.',
  },
  {
    name: 'Scheme Σ = (A, R, L, O)',
    body: 'Static structure that binds Segments into a layout. It is compiled, and it is not interpreted at run time.',
  },
  {
    name: 'Field F = (C, T)',
    body: 'Raises a constraint potential over the coordinate space. The admissible set A(Σ, F) is the region where C holds.',
  },
  {
    name: 'Observation Ω',
    body: 'Applies the Field to the Scheme and produces one projection per admissible Segment. No data is moved: the layout already places each Segment at its address.',
  },
  {
    name: 'Projection P = Ω(Σ, F)',
    body: 'Computed per observation, and not stored. A projection is defined by the Scheme, the Field, and the Field version it resolved against.',
  },
  {
    name: 'Data D = I(P)',
    body: 'What a projection yields where it is recorded. A system state is the Data its observations have written.',
  },
] as const;

// Properties the model is designed around, stated as claims the implementation is
// expected to bear out.
export const principles = [
  {
    name: 'Energy and data movement',
    body: 'Data movement dominates the energy cost of modern computing, and most of it exists to carry operands to a fixed execution point. The model keeps the structure stationary and moves no data during observation, so computation is not paid for twice, once in arithmetic and once in transport.',
  },
  {
    name: 'Parallelism',
    body: 'Parallelism is inherent to the structure rather than added to it. Independent sub-graphs within a Scheme are observed concurrently, and no locks or synchronisation are needed because there is no shared mutable state for them to guard.',
  },
  {
    name: 'Compilation',
    body: 'Structural descriptions are compiled into the hardware substrate at build time. There is no runtime interpretation: the structural document is embedded into execution itself, and the artefact and the specification remain the same object.',
  },
  {
    name: 'Security and auditability',
    body: 'Security and auditability follow from the structure rather than from added features. Immutable Segments carry cryptographic identity by design, independent sub-graphs share no mutable state and are observed without synchronisation, and every observation is deterministic and traceable from blueprint to result.',
  },
  {
    name: 'Digital sovereignty',
    body: 'Digital sovereignty is a design property. Policy sandboxes are enforced at the binary level, so an organisation or an individual keeps control of its computational environment, free of proprietary lock-in.',
  },
] as const;

// Domains where the constraint the model addresses is the binding one.
export const domains: ReadonlyArray<{ name: string; href?: string; body: string }> = [
  {
    name: 'Space systems',
    href: 'https://docs.ssccs.org/research/riscv_space.html',
    body: 'Radiation tolerance follows from structural reproducibility. After an upset, the system re-observes the same immutable Scheme and returns to the same configuration, without redundant hardware.',
  },
  {
    name: 'Embedded and edge systems',
    body: 'A no-allocator coordinate space fits OS-less microcontrollers and radiation-tolerant hardware, and replaces hash units with combinational decoders.',
  },
  {
    name: 'AI inference',
    body: 'Model weights stay in place and computation moves to them, which addresses the memory-bandwidth bottleneck behind inference latency and energy cost.',
  },
  {
    name: 'Swarm robotics',
    body: 'Agents observe a shared Scheme locally, so a fleet holds one configuration without runtime coordination traffic.',
  },
  {
    name: 'Climate and scientific computing',
    body: 'Dependency grids become adjacency relations compiled into memory, so each timestep is a parallel observation rather than a data movement.',
  },
  {
    name: 'Scientific data infrastructure',
    href: 'https://docs.ssccs.org/works/cern/root-ttree/',
    body: 'Coordinate indexing replaces hash lookup in large datasets, collapsing read-request bottlenecks from hours to seconds.',
  },
];

export const projects = [
  {
    name: 'neXus',
    href: 'https://docs.ssccs.org/projects/nexus',
    body: 'content-addressed state fabric for heterogeneous systems.',
  },
  {
    name: 'synTagma',
    href: 'https://docs.ssccs.org/projects/syntagma',
    body: 'spatial coordinate space computing system based on Tagma primitive.',
  },
  {
    name: 'Chton',
    href: 'https://docs.ssccs.org/projects/chton',
    body: 'materialisation IO fabric for coordinate spaces over physical media.',
  },
  {
    name: 'Skene',
    href: 'https://docs.ssccs.org/projects/skene',
    body: 'modular control surface for universal projects based on FIH state chain.',
  },
  {
    name: 'ExaVerif',
    href: 'https://docs.ssccs.org/projects/ev',
    body: 'exhaustive verification for RISC-V custom instructions, replacing random testing.',
  },
  {
    name: 'actus',
    href: 'https://docs.ssccs.org/projects/actus',
    body: 'spatial execution runtime for agents and system actions at scale.',
  },
  {
    name: 'telos',
    href: 'https://docs.ssccs.org/projects/telos',
    body: 'general agent runs as a fleet of peers with coordinate teleport.',
  },
  {
    name: 'kineTics',
    href: 'https://docs.ssccs.org/projects/kinetics',
    body: 'supervises every executor type under one coordinate-based contract.',
  },
  {
    name: 'SDBS',
    href: 'https://docs.ssccs.org/projects/sdbs',
    body: 'single-path artifact compiler for a reproducible, auditable knowledge base.',
  },
] as const;

export const engagements = [
  {
    name: 'AI infrastructure ecosystem',
    href: 'https://docs.ssccs.org/works/llms/',
    body: 'contributing to the industry-standard inference engines through the structural computing stack:',
    items: [
      { label: 'vLLM', href: 'https://docs.ssccs.org/works/llms/vllm/' },
      { label: 'llama.cpp', href: 'https://docs.ssccs.org/works/llms/llamacpp/' },
    ],
  },
  {
    name: 'CERN science software ecosystem',
    href: 'https://docs.ssccs.org/works/cern/',
    body: 'supporting extreme computational challenges in high-energy physics through the software stack:',
    items: [{ label: 'ROOT TTree', href: 'https://docs.ssccs.org/works/cern/root-ttree/' }],
  },
  {
    name: 'Databases',
    href: 'https://docs.ssccs.org/works/duckdb/',
    body: 'the multi-dimensional query bottleneck, addressed by subspace rather than by a scan:',
    items: [{ label: 'DuckDB coordinate lattice', href: 'https://docs.ssccs.org/works/duckdb/lattice/' }],
  },
  {
    name: 'Eclipse Foundation CORE-V ecosystem',
    href: 'https://docs.ssccs.org/works/openhw_integration',
    body: 'advancing open-source RISC-V verification and validation through the exhaustive verification primitives.',
    items: [],
  },
  {
    name: 'osless',
    href: 'https://osless.net/',
    body: 'an affiliated community programme for bare-metal experiments: a free-participation lab, a shared shelf of copy-and-cite tools, one image with the compilers and CAD tools, and a lab space over the records.',
    items: [
      { label: 'Lab Space', href: 'https://space.osless.net/' },
      { label: 'Repository', href: 'https://github.com/ssccsorg/osless' },
    ],
  },
] as const;
