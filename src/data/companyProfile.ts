export type ServiceClusterId =
  | 'all'
  | 'engineering'
  | 'access-lifting'
  | 'industrial-hseq'
  | 'logistics-commercial';

export interface ServiceSubSection {
  title: string;
  items: string[];
}

export type DivisionTrack = 'industrial' | 'commercial';

export interface ServiceDivision {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  cluster: Exclude<ServiceClusterId, 'all'>;
  track: DivisionTrack;
  summary: string;
  highlights: string[];
  subSections: ServiceSubSection[];
  complianceNote?: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface ExecutionStep {
  code: string;
  title: string;
  description: string;
}

export const COMPANY_INFO = {
  name: 'HETMAS COMPANY LIMITED',
  shortName: 'Hetmas',
  tagline:
    'Multidisciplinary Engineering, Construction, Industrial, Environmental, Logistics & General Support Services',
  positioning:
    'Your Trusted Partner in Engineering, Construction, Procurement, Industrial Support, Logistics and Integrated Business Solutions.',
  motto:
    'Engineering Solutions. Industrial Support. Environmental Responsibility. Reliable Service Delivery.',
  yearIncorporated: '2019',
  status: 'In Operation',
  headOffice: 'Atuabo, Ellembelle District, Western Region, Ghana',
  shortLocation: 'Atuabo, Ghana',
  phoneDisplay: '0244 207 992',
  phoneRaw: '0244207992',
  phoneHref: 'tel:+233244207992',
  whatsappE164: '233244207992',
  whatsappHref: 'https://wa.me/233244207992',
  email: 'info@hetmas.com',
  website: 'www.hetmas.com',
  vision:
    'To become a reputable and trusted multidisciplinary engineering, industrial, environmental and commercial services company in Ghana and across the West African region, recognised for quality, reliability, professionalism, innovation and operational excellence.',
  mission:
    'To deliver dependable, efficient and cost-effective engineering, construction, industrial, environmental, logistics and commercial solutions through technical competence, professional service delivery, effective resource management and an unwavering commitment to quality, health, safety and environmental protection.',
  overviewParagraphs: [
    'HETMAS COMPANY LIMITED is a multidisciplinary company incorporated in 2019 and operating from Atuabo, Ghana. The company provides a broad range of engineering, construction, industrial, environmental, logistics, procurement, facility management, manpower and general commercial services to clients across various sectors of the economy.',
    'Our technical operations span civil, mechanical and electrical engineering works, structural, mechanical, piping and platework (SMPP) services, welding and fabrication, industrial blasting and protective coating, plant shutdown and turnaround support, scaffolding, rope access, rigging and lifting, and tank cleaning for the oil and gas, mining, energy, construction and manufacturing industries.',
    'Through an integrated service portfolio—including HSEQ consultancy, portable gas detector testing and calibration coordination, waste management, haulage and equipment rentals, procurement, and facility management—we deliver cost-effective solutions tailored to the technical, operational and commercial requirements of our clients.',
  ],
};

export const CORE_VALUES: CoreValue[] = [
  {
    title: 'Integrity',
    description: 'Conducting business honestly, transparently and responsibly.',
  },
  {
    title: 'Professionalism',
    description: 'Maintaining high standards of conduct, competence and service delivery.',
  },
  {
    title: 'Quality',
    description: 'Striving to meet client expectations and applicable industry requirements.',
  },
  {
    title: 'Health and Safety',
    description: 'Promoting safe working practices and preventing workplace injuries and incidents.',
  },
  {
    title: 'Environmental Responsibility',
    description: 'Supporting sustainable practices and responsible environmental management.',
  },
  {
    title: 'Reliability',
    description: 'Delivering services with consistency, accountability and commitment.',
  },
  {
    title: 'Innovation',
    description: 'Embracing improved methods, technologies and solutions.',
  },
  {
    title: 'Customer Satisfaction',
    description: 'Understanding client requirements and delivering services that provide value.',
  },
  {
    title: 'Teamwork',
    description: 'Encouraging collaboration, accountability and effective coordination.',
  },
];

export const SERVICE_CLUSTERS: { id: ServiceClusterId; label: string }[] = [
  { id: 'all', label: 'All Divisions (18)' },
  { id: 'engineering', label: 'Engineering, SMPP & Shutdowns' },
  { id: 'access-lifting', label: 'Access, Lifting & Cleaning' },
  { id: 'industrial-hseq', label: 'Oil & Gas, Mining & HSEQ' },
  { id: 'logistics-commercial', label: 'Logistics, Facilities & Supply' },
];

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'engineering-construction',
    code: '5.1',
    title: 'Engineering, Construction, Maintenance and Technical Services',
    shortTitle: 'Engineering, Construction & Maintenance',
    cluster: 'engineering',
    track: 'industrial',
    summary:
      'Civil, mechanical, electrical, auto-electrical and plumbing works alongside PSV/PRV inspection, overhaul, calibration, welding, fabrication and protective coating.',
    highlights: [
      'Civil, Mechanical, Electrical & Plumbing Works',
      'PSV & PRV Inspection, Overhaul, Testing & Calibration',
      'Welding, Fabrication & Industrial Protective Coating',
    ],
    subSections: [
      {
        title: 'Civil Engineering Works',
        items: [
          'General civil engineering works',
          'Building and infrastructure construction',
          'Concrete works and structural repairs',
          'Masonry, plastering and related building works',
          'Drainage and other civil infrastructure works',
          'Site preparation and general construction support',
          'Civil maintenance and rehabilitation works',
        ],
      },
      {
        title: 'Mechanical Engineering Works',
        items: [
          'Mechanical installation and maintenance',
          'Industrial equipment installation and replacement',
          'Mechanical repairs and equipment servicing',
          'Plant and machinery maintenance support',
          'Piping and mechanical installation support',
          'Preventive and corrective maintenance',
          'Mechanical construction and fabrication support',
          'Equipment dismantling and reassembly support',
        ],
      },
      {
        title: 'Pressure Safety Valve (PSV) Inspection, Servicing, Overhaul, Testing & Calibration',
        items: [
          'PSV inspection, condition assessment, corrosion/leakage & serial verification',
          'Safe isolation, depressurisation, dismantling, cleaning & dimensional checks',
          'Routine servicing, overhaul, lapping of seating surfaces & reassembly',
          'Set-pressure testing, blowdown, seat leakage & calibrated as-found/as-left verification',
          'Pressure Relief Valve (PRV) & pilot-operated relief device maintenance',
          'Reinstallation, flange/gasket inspection & pre-commissioning leak checks',
          'Calibration certificates, traceable service records & turnaround PSV support',
        ],
      },
      {
        title: 'Electrical, Auto-Electrical & Plumbing Works',
        items: [
          'Industrial and commercial electrical installation, fault diagnosis & power distribution',
          'Vehicle electrical system diagnosis, wiring, battery, starter & alternator servicing',
          'Domestic, commercial & industrial plumbing, water supply & drainage installations',
        ],
      },
      {
        title: 'Welding, Fabrication & Industrial Protective Coating',
        items: [
          'General/industrial welding, structural steel & pipe fabrication support',
          'Industrial abrasive blasting, rust/mill-scale removal & surface profile preparation',
          'Protective coating systems (primers, intermediate & finishing coats) with DFT checks',
          'Blasting residue, spent abrasive and coating waste handling coordination',
        ],
      },
    ],
  },
  {
    id: 'smpp-services',
    code: '5.2',
    title: 'Structural, Mechanical, Piping and Platework (SMPP) Services',
    shortTitle: 'SMPP Services',
    cluster: 'engineering',
    track: 'industrial',
    summary:
      'Integrated structural steelwork, mechanical equipment installation, process piping and industrial platework including CIL tanks, vessels and suction piles.',
    highlights: [
      'Structural Steel, Pipe Racks & Access Platforms',
      'Process & Utility Piping and Pipe Spool Fabrication',
      'CIL Tanks, Suction Piles, Vessels & Hoppers',
    ],
    subSections: [
      {
        title: 'Structural Services',
        items: [
          'Structural steel fabrication, installation and erection support',
          'Fabrication and installation of pipe racks, platforms, walkways and access structures',
          'Structural supports, equipment foundations, repairs and modifications',
        ],
      },
      {
        title: 'Mechanical Services',
        items: [
          'Industrial mechanical equipment installation, alignment and positioning',
          'Installation and replacement of pumps, valves and static/rotating machinery',
          'Equipment dismantling, reassembly, maintenance and repair',
        ],
      },
      {
        title: 'Piping Services',
        items: [
          'Industrial pipe fabrication and pipe spool fabrication/installation',
          'Process and utility piping installation, pipe supports and associated steelwork',
          'Valve and flange installation, pipework repairs and welding support',
        ],
      },
      {
        title: 'Industrial Platework, Tank, Vessel & Cylindrical Structure Fabrication',
        items: [
          'Steel plate cutting, profiling, rolling, bending and cylindrical shell assembly',
          'Industrial tank, vessel, CIL tank and suction pile fabrication and assembly',
          'Fabrication of hoppers, chutes, launders, bins, stiffeners, rings and flanges',
        ],
      },
    ],
    complianceNote:
      'Undertaken per approved drawings, technical specifications and quality procedures, with specialist certification executed through qualified personnel.',
  },
  {
    id: 'plant-shutdown',
    code: '5.3',
    title: 'Plant Shutdown, Turnaround, and Maintenance Services',
    shortTitle: 'Plant Shutdown & Turnaround',
    cluster: 'engineering',
    track: 'industrial',
    summary:
      'End-to-end technical and operational support for planned plant shutdowns, turnaround programmes, equipment replacement and post-shutdown reinstatement.',
    highlights: [
      'Shutdown Planning, Work Packs & Mobilisation',
      'M&E, Piping, Flange Management & Site Support',
      'NDT Coordination, Punch-List Close-Out & Reinstatement',
    ],
    subSections: [
      {
        title: 'Planning, Mobilisation & Execution Support',
        items: [
          'Work scope identification, work pack preparation and manpower/equipment mobilisation',
          'Structural, mechanical & piping maintenance, flange management and bolting support',
          'Electrical & instrumentation maintenance, cable replacement and calibration coordination',
          'Tank cleaning, scaffolding, rope access, rigging, blasting/coating and waste removal',
        ],
      },
      {
        title: 'Inspection, Quality, HSEQ & Reinstatement',
        items: [
          'Inspection and test plan (ITP) support, pressure/leak testing and NDT coordination',
          'Technical manpower (welders, fabricators, riggers, scaffolders, M&E technicians, HSE)',
          'Permit-to-work, Job Safety Analysis (JSA), toolbox talks and emergency coordination',
          'Equipment reinstatement, mechanical completion, punch-list close-out & commissioning support',
        ],
      },
    ],
  },
  {
    id: 'scaffolding-access',
    code: '5.4',
    title: 'Scaffolding, and Industrial Access Services',
    shortTitle: 'Scaffolding & Industrial Access',
    cluster: 'access-lifting',
    track: 'industrial',
    summary:
      'Safe erection, dismantling, inspection coordination and access platform support for industrial construction, maintenance and shutdown operations.',
    highlights: [
      'Scaffolding Erection & Dismantling',
      'Access Platform Installation Support',
      'Inspection & Working-at-Height Compliance',
    ],
    subSections: [
      {
        title: 'Scaffolding Services',
        items: [
          'Scaffolding erection and dismantling',
          'Industrial and construction scaffolding support',
          'Access platform installation support',
          'Scaffolding inspection coordination',
          'Maintenance and shutdown access support',
          'Scaffolding manpower coordination',
        ],
      },
    ],
    complianceNote:
      'Subject to appropriate design and planning, competent personnel, inspected equipment and applicable working-at-height safety requirements.',
  },
  {
    id: 'rope-access',
    code: '5.5',
    title: 'Rope Access Services',
    shortTitle: 'Industrial Rope Access',
    cluster: 'access-lifting',
    track: 'industrial',
    summary:
      'Specialist industrial rope access solutions for elevated, restricted and difficult-to-reach onshore and offshore structures.',
    highlights: [
      'Elevated Structural Inspection & Maintenance',
      'Rope Access-Assisted Painting, Welding & Cleaning',
      'Onshore & Offshore Shutdown Support',
    ],
    subSections: [
      {
        title: 'Service Scope',
        items: [
          'Industrial rope access support and work-at-height access solutions',
          'Elevated structural, tank, vessel and facility inspection and maintenance',
          'Rope access-assisted painting, protective coating and industrial cleaning at height',
          'Offshore and onshore rope access support and rope access-assisted welding',
          'High-level building maintenance, shutdown support and certified technician coordination',
        ],
      },
    ],
    complianceNote:
      'All rope access activities are governed by task-specific risk assessments, rescue arrangements, inspected gear and statutory requirements.',
  },
  {
    id: 'rigging-lifting',
    code: '5.6',
    title: 'Rigging and Lifting Operations',
    shortTitle: 'Rigging & Lifting Operations',
    cluster: 'access-lifting',
    track: 'industrial',
    summary:
      'Safe movement, hoisting, positioning and installation of heavy industrial equipment, structural steel and project materials.',
    highlights: [
      'Crane Lifting, Heavy Machinery & Structural Steel',
      'Banksman, Rigger & Lifting Supervision',
      'Lifting Plans & Gear Certification Coordination',
    ],
    subSections: [
      {
        title: 'Service Scope',
        items: [
          'Industrial rigging, lifting, hoisting and crane lifting support',
          'Heavy equipment and machinery lifting, positioning, relocation, loading & offloading',
          'Structural steel lifting and erection support',
          'Rigging and lifting supervision, banksman and rigger services',
          'Lifting plans, task-specific risk assessments and lifting gear inspection coordination',
        ],
      },
    ],
  },
  {
    id: 'tank-cleaning',
    code: '5.7',
    title: 'Tank Cleaning and Industrial Cleaning Services',
    shortTitle: 'Tank & Industrial Cleaning',
    cluster: 'access-lifting',
    track: 'industrial',
    summary:
      'Specialist cleaning of storage tanks and industrial vessels, sludge and residue removal coordination, and confined-space work support.',
    highlights: [
      'Storage Tank & Associated Facility Cleaning',
      'Sludge & Residue Removal Coordination',
      'Confined-Space Permit & Safety Support',
    ],
    subSections: [
      {
        title: 'Tank Cleaning Scope',
        items: [
          'Industrial tank cleaning support and cleaning of storage tanks and facilities',
          'Tank sludge and residue removal coordination',
          'Preparation and housekeeping of tank work areas',
          'Confined-space work support under applicable controls and competent personnel',
          'Waste handling/disposal coordination and shutdown-related tank cleaning',
        ],
      },
    ],
  },
  {
    id: 'oil-and-gas',
    code: '5.8',
    title: 'Oil and Gas Industry Support Services',
    shortTitle: 'Oil & Gas Support Services',
    cluster: 'industrial-hseq',
    track: 'industrial',
    summary:
      'Technical, operational and general support across upstream, midstream and downstream oil and gas operations.',
    highlights: [
      'Upstream, Midstream & Downstream Support',
      'SMPP, Shutdowns, Tank Cleaning & Rope Access',
      'HSEQ, Gas Detection, Logistics & Manpower',
    ],
    subSections: [
      {
        title: 'Integrated Oil & Gas Capabilities',
        items: [
          'Oil and gas operational support, industrial maintenance and construction support',
          'Plant shutdown and turnaround support, SMPP works, welding and fabrication',
          'Tank cleaning, scaffolding, rope access, rigging/lifting and protective coating',
          'Equipment & vehicle rentals, industrial procurement, haulage and logistics',
          'HSEQ consultancy, portable gas detector calibration coordination and technical manpower',
        ],
      },
    ],
  },
  {
    id: 'mining-support',
    code: '5.9',
    title: 'Mining Support Services',
    shortTitle: 'Mining Support Services',
    cluster: 'industrial-hseq',
    track: 'industrial',
    summary:
      'General technical, industrial, fabrication, environmental and operational support tailored to mining and mineral processing facilities.',
    highlights: [
      'Civil, Mechanical, Electrical & SMPP Support',
      'Rigging, Scaffolding, Rope Access & Coating',
      'Haulage, Equipment Rentals & Waste Management',
    ],
    subSections: [
      {
        title: 'Service Scope',
        items: [
          'Mining support activities, civil, mechanical, electrical and SMPP maintenance',
          'Welding, fabrication, industrial painting/coating, rigging and lifting support',
          'Equipment and machinery rentals, haulage, logistics and general procurement',
          'Industrial cleaning, scaffolding, rope access, waste management, HSEQ and manpower',
        ],
      },
    ],
  },
  {
    id: 'hseq-consultancy',
    code: '5.10',
    title: 'Health, Safety, Environment and Quality (HSEQ) Consultancy',
    shortTitle: 'HSEQ Consultancy',
    cluster: 'industrial-hseq',
    track: 'industrial',
    summary:
      'Advisory services in occupational health and safety, environmental management and ISO-aligned quality systems.',
    highlights: [
      'JSA, Risk Assessments & Permit-to-Work Systems',
      'Environmental Plans, Pollution Control & Monitoring',
      'ISO 9001, ISO 14001 & ISO 45001 Consultancy',
    ],
    subSections: [
      {
        title: 'Health & Safety Management',
        items: [
          'Occupational health and safety consultancy, hazard identification & risk assessments',
          'Job Safety Analysis (JSA), safe systems of work, method statements & PTW advisory',
          'HSE inspections, audits, incident investigation, emergency response & safety training',
        ],
      },
      {
        title: 'Environmental & Quality Management',
        items: [
          'Environmental risk assessments, management plans, pollution control & waste planning',
          'QA/QC consultancy, quality audits, ITP support and corrective/preventive action advisory',
          'Consultancy on ISO 9001, ISO 14001 and ISO 45001 management system requirements',
        ],
      },
    ],
    complianceNote:
      'Consultancy services support management system alignment and do not constitute formal certification unless separately obtained from an accredited body.',
  },
  {
    id: 'gas-detector',
    code: '5.11',
    title: 'Portable Gas Detector Testing, Calibration and Maintenance Services',
    shortTitle: 'Gas Detector Calibration & Maintenance',
    cluster: 'industrial-hseq',
    track: 'industrial',
    summary:
      'Functional testing, bump testing, sensor coordination and traceable calibration management for O2, H2S, CO and flammable/toxic gas monitors.',
    highlights: [
      'Functional & Bump Testing Support',
      'ISO/IEC 17025 Accredited Lab Coordination',
      'Fleet Tracking, Sensor Replacement & Logistics',
    ],
    subSections: [
      {
        title: 'Service Scope',
        items: [
          'Functional testing, bump testing support, calibration verification & performance checks',
          'Calibration coordination, sensor replacement, servicing and maintenance support',
          'Tracking of instrument calibration status, certificate coordination & collection/delivery',
        ],
      },
    ],
    complianceNote:
      'Specialist calibration is executed by competent laboratories (including ISO/IEC 17025 accredited providers where required), with certificates issued directly by the performing laboratory.',
  },
  {
    id: 'waste-management',
    code: '5.12',
    title: 'Waste Management and Environmental Services',
    shortTitle: 'Waste Management & Environmental',
    cluster: 'industrial-hseq',
    track: 'industrial',
    summary:
      'Responsible solid and septic waste collection, segregation, recycling support, environmental sanitation and compliance coordination.',
    highlights: [
      'Commercial, Industrial & General Solid Waste',
      'Segregation, Recycling & Disposal Coordination',
      'Permitted Septic Waste & Site Sanitation',
    ],
    subSections: [
      {
        title: 'Service Scope',
        items: [
          'General, commercial and industrial solid waste collection, handling & transportation',
          'Waste segregation, classification, storage management, minimisation & recycling support',
          'Environmental sanitation, industrial housekeeping, site cleaning & compliance support',
          'Septic waste collection and transportation subject to applicable environmental permits',
        ],
      },
    ],
  },
  {
    id: 'haulage-rentals',
    code: '5.13',
    title: 'Haulage, Logistics, Transportation and Equipment Rentals',
    shortTitle: 'Haulage, Logistics & Rentals',
    cluster: 'logistics-commercial',
    track: 'industrial',
    summary:
      'Reliable freight haulage, project mobilisation logistics, and commercial, heavy-duty and construction vehicle and equipment rentals.',
    highlights: [
      'General Haulage & Project Mobilisation Logistics',
      'Commercial, Heavy-Duty & Construction Vehicles',
      'Industrial Machinery & Equipment Leasing',
    ],
    subSections: [
      {
        title: 'Haulage & Logistics',
        items: [
          'General haulage, transportation of goods, industrial/construction materials & machinery',
          'Logistics, distribution, materials handling, supply chain & shutdown mobilisation support',
        ],
      },
      {
        title: 'Vehicles & Equipment Rentals',
        items: [
          'Commercial, heavy-duty and construction vehicle rentals',
          'Industrial and construction equipment rentals, machinery leasing & mobilisation',
        ],
      },
    ],
  },
  {
    id: 'cleaning-facility',
    code: '5.14',
    title: 'Cleaning, Janitorial and Facility Management',
    shortTitle: 'Cleaning & Facility Management',
    cluster: 'logistics-commercial',
    track: 'industrial',
    summary:
      'Comprehensive janitorial, commercial/industrial deep cleaning, building maintenance coordination, landscaping and commercial laundry services.',
    highlights: [
      'Office, Warehouse & Industrial Deep Cleaning',
      'Building Maintenance & Grounds Upkeep',
      'Commercial & Industrial Workwear Laundry',
    ],
    subSections: [
      {
        title: 'Janitorial, Commercial & Industrial Cleaning',
        items: [
          'Daily office, washroom, common area cleaning & restocking of hygiene consumables',
          'Factory, warehouse, post-construction, machinery, external building & high-pressure washing',
        ],
      },
      {
        title: 'Facility Management, Landscaping & Laundry',
        items: [
          'Facility inspections, building maintenance coordination & minor repairs',
          'Landscaping, lawn maintenance, hedge trimming, garden and outdoor grounds upkeep',
          'Commercial/industrial laundry, uniform & workwear cleaning, linen care & delivery',
        ],
      },
    ],
  },
  {
    id: 'procurement-supply',
    code: '5.15',
    title: 'General Supplies, Procurement, Import and Export',
    shortTitle: 'Procurement, Supplies & Trade',
    cluster: 'logistics-commercial',
    track: 'industrial',
    summary:
      'Strategic sourcing, general merchant trading, PPE and industrial consumables supply, and import/export distribution.',
    highlights: [
      'Industrial Tools, PPE & HSE Equipment',
      'Engineering, Electrical & Mechanical Materials',
      'Import, Export & Supply Chain Distribution',
    ],
    subSections: [
      {
        title: 'Service Scope',
        items: [
          'Sourcing and supply of industrial tools, engineering, construction, M&E materials',
          'Personal protective equipment (PPE), HSE equipment, cleaning & office consumables',
          'General merchant activities, import/export of general goods & distribution logistics',
        ],
      },
    ],
  },
  {
    id: 'manpower-supply',
    code: '5.16',
    title: 'Manpower Supply and Labour Hiring Services',
    shortTitle: 'Manpower Supply & Labour',
    cluster: 'logistics-commercial',
    track: 'industrial',
    summary:
      'Project-based and ongoing deployment of skilled trades, certified technicians, shutdown crews and general operational personnel.',
    highlights: [
      'Welders, Fabricators, Riggers & Scaffolders',
      'Mechanical, Electrical & Facility Personnel',
      'Shutdown & Turnaround Workforce Mobilisation',
    ],
    subSections: [
      {
        title: 'Service Scope',
        items: [
          'Skilled, semi-skilled and general labour supply for industrial and construction sites',
          'Welders, fabricators, riggers, banksmen, scaffolders and M&E support technicians',
          'Cleaning, janitorial, facility management, drivers and logistics personnel',
          'Project-based, temporary and shutdown/turnaround workforce mobilisation',
        ],
      },
    ],
    complianceNote:
      'Deployment is aligned with client competency, training, medical fitness and statutory employment requirements.',
  },
  {
    id: 'mineral-water',
    code: '5.17',
    title: 'Mineral Water Production',
    shortTitle: 'Mineral Water Production',
    cluster: 'logistics-commercial',
    track: 'commercial',
    summary:
      'Hygienic water processing, treatment, bottling, packaging, labelling and distribution of packaged drinking water.',
    highlights: [
      'Water Processing & Treatment',
      'Bottled Water Production & Labelling',
      'Storage & Commercial Distribution',
    ],
    subSections: [
      {
        title: 'Service & Production Scope',
        items: [
          'Water processing and treatment',
          'Bottled water production, packaging and labelling',
          'Production operations, product storage and supply of packaged drinking water',
        ],
      },
    ],
    complianceNote:
      'Operated in compliance with applicable food safety, product registration and facility licensing requirements.',
  },
  {
    id: 'printing-press',
    code: '5.18',
    title: 'Printing Press and Commercial Printing Services',
    shortTitle: 'Printing & Commercial Press',
    cluster: 'logistics-commercial',
    track: 'commercial',
    summary:
      'Corporate, industrial and commercial printing including technical manuals, stationery, forms, registers, brochures and finishing.',
    highlights: [
      'Technical Manuals, Reports & Registers',
      'Corporate Stationery, Business Cards & Forms',
      'Brochures, Flyers, Posters & Finishing',
    ],
    subSections: [
      {
        title: 'Service Scope',
        items: [
          'General printing press operations, commercial printing and finishing services',
          'Corporate stationery, business cards, letterheads, forms, registers and office documents',
          'Reports, technical manuals, promotional materials, brochures, flyers and posters',
        ],
      },
    ],
  },
];

export const TARGET_INDUSTRIES: string[] = [
  'Oil and Gas',
  'Mining and Mineral Resources',
  'Energy and Power Generation',
  'Construction and Infrastructure',
  'Manufacturing and Industrial Processing',
  'Engineering and Technical Services',
  'Government and Public Institutions',
  'Commercial and Corporate Organisations',
  'Real Estate and Property Management',
  'Hospitality and Institutional Facilities',
  'Transport and Logistics',
  'Environmental and Waste Management',
  'Retail, Distribution and General Trading',
];

export const EXECUTION_STEPS: ExecutionStep[] = [
  {
    code: 'a',
    title: 'Client Requirement Assessment',
    description:
      'Understanding client objectives, technical specifications, scope of work and expected deliverables.',
  },
  {
    code: 'b',
    title: 'Planning and Mobilisation',
    description:
      'Developing the work plan, identifying resources, assigning responsibilities and arranging mobilisation.',
  },
  {
    code: 'c',
    title: 'Risk Assessment and HSE Planning',
    description:
      'Identifying hazards, assessing operational risks and establishing appropriate safety and environmental controls.',
  },
  {
    code: 'd',
    title: 'Resource and Personnel Management',
    description:
      'Providing or coordinating competent personnel, tools, equipment, materials and specialist support.',
  },
  {
    code: 'e',
    title: 'Execution of Work',
    description:
      'Carrying out agreed activities in accordance with approved procedures, specifications and standards.',
  },
  {
    code: 'f',
    title: 'Inspection and Quality Control',
    description:
      'Monitoring work progress, verifying deliverables and addressing any identified deficiencies.',
  },
  {
    code: 'g',
    title: 'Documentation and Reporting',
    description:
      'Maintaining inspection reports, calibration records, service reports and completion documentation.',
  },
  {
    code: 'h',
    title: 'Client Review and Continuous Improvement',
    description:
      'Obtaining client feedback and identifying opportunities to improve future service delivery.',
  },
];

export const HSE_HIGH_RISK_AREAS: string[] = [
  'Confined-space entry',
  'Working at height',
  'Rope access operations',
  'Rigging & lifting operations',
  'Hot work & welding',
  'Industrial & tank cleaning',
  'Electrical installation & fault work',
  'Plant shutdown & turnaround activities',
];

export const MANAGEMENT_ROLES: string[] = [
  'Managing Director',
  'Operations Manager',
  'Engineering and Construction Manager',
  'HSEQ Manager / Coordinator',
  'Shutdown and Maintenance Coordinator',
  'Waste Management and Environmental Services Coordinator',
  'Logistics and Procurement Manager',
  'Facility Management and Cleaning Supervisor',
  'Technical and Maintenance Supervisors',
  'Project Supervisors and Site Coordinators',
  'Administrative and Finance Personnel',
  'Technical and Operational Personnel',
];

export const REGULATORY_COMPLIANCE_ITEMS: string[] = [
  'Office of the Registrar of Companies (ORC) incorporation & active statutory filings',
  'Ghana Revenue Authority (GRA) tax registration & current clearance standing',
  'Social Security and National Insurance Trust (SSNIT) registration and obligations',
  'Environmental and waste management permits and regulatory approvals',
  'Applicable oil and gas industry contractor registration and approvals',
  'Minerals Commission requirements for mining-related activities',
  'Engineering, electrical, transport and haulage authorisations',
  'Certification & inspection of lifting gear, rigging, scaffolding & rope access personnel',
  'ISO/IEC 17025 accredited laboratory coordination for calibration services',
  'Food safety, facility licensing and product registration for mineral water production',
];

export const INDUSTRIAL_DIVISIONS: ServiceDivision[] = SERVICE_DIVISIONS.filter(
  (division) => division.track === 'industrial'
);

export const COMMERCIAL_VENTURES: ServiceDivision[] = SERVICE_DIVISIONS.filter(
  (division) => division.track === 'commercial'
);

export const QUALITY_ASSURANCE_ITEMS: string[] = [
  'Pre-execution planning, ITP alignment and qualified personnel deployment',
  'Inspection & quality control procedures with non-conformity corrective actions',
  'Traceable calibration & test records (ISO/IEC 17025 accredited lab partners)',
  'ISO 9001, ISO 14001 & ISO 45001 management system consultancy alignment',
  'Structured handover, completion documentation & client feedback loops',
];

export function getDivisionBySlug(slug: string): ServiceDivision | undefined {
  const normalized = slug.trim().toLowerCase();
  return SERVICE_DIVISIONS.find((division) => division.id === normalized);
}
