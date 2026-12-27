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

// Order the page reads in: the reader's questions first.
export const nav = [
  { id: 'work', label: 'Current work' },
  { id: 'projects', label: 'Projects' },
  { id: 'domains', label: 'Application domains' },
  { id: 'engagements', label: 'Engagements' },
  { id: 'sponsorship', label: 'Sponsorship' },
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
    items: [],
  },
] as const;
