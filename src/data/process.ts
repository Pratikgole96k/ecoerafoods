export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  detail: string;
  iconName:
    | 'sprout'
    | 'searchCheck'
    | 'droplets'
    | 'scissors'
    | 'flame'
    | 'cog'
    | 'shieldCheck'
    | 'packageCheck'
    | 'calendarClock'
    | 'truck';
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Raw Material Sourcing',
    summary: 'Procuring fresh fruits and vegetables with a focus on local agricultural networks.',
    detail:
      'Sourcing draws on regional agricultural produce from Dindori, Nashik and nearby farming belts based on seasonal availability and product demand.',
    iconName: 'sprout',
  },
  {
    step: '02',
    title: 'Inspection and Sorting',
    summary: 'Careful visual inspection and manual sorting to separate unsuitable produce.',
    detail:
      'Incoming produce is checked for freshness, visual condition and suitability before entering preparation stages, helping maintain ingredient consistency.',
    iconName: 'searchCheck',
  },
  {
    step: '03',
    title: 'Washing and Cleaning',
    summary: 'Thorough cleaning to remove surface dust, soil and field residues.',
    detail:
      'Sorted raw materials undergo hygienic washing and excess-water removal to prepare them cleanly for downstream cutting and dehydration.',
    iconName: 'droplets',
  },
  {
    step: '04',
    title: 'Peeling and Cutting, where applicable',
    summary: 'Uniform preparation tailored to the specific fruit or vegetable.',
    detail:
      'Depending on the ingredient, produce is peeled, trimmed, sliced or cut to support even drying behaviour and convenient end-use formatting.',
    iconName: 'scissors',
  },
  {
    step: '05',
    title: 'Dehydration',
    summary: 'Controlled moisture removal designed to preserve practical ingredient usability.',
    detail:
      'Prepared produce is arranged on drying trays for controlled dehydration aimed at reducing moisture content and extending shelf usability compared to fresh produce.',
    iconName: 'flame',
  },
  {
    step: '06',
    title: 'Grinding, where applicable',
    summary: 'Milling dried material into powder formats where product requirements call for it.',
    detail:
      'Selected dehydrated items such as onion, ginger or moringa leaves can be processed further into powder formats based on product specification.',
    iconName: 'cog',
  },
  {
    step: '07',
    title: 'Quality Inspection',
    summary: 'Final visual and handling checks before packing.',
    detail:
      'Finished dehydrated ingredients are inspected for visual uniformity, cleanliness, dryness consistency and alignment with buyer expectations.',
    iconName: 'shieldCheck',
  },
  {
    step: '08',
    title: 'Vacuum / Suitable Packaging',
    summary: 'Protective packing suited to ingredient stability and transport.',
    detail:
      'Processed ingredients are packed using vacuum or other suitable food-grade packaging formats to help guard against ambient moisture during storage.',
    iconName: 'packageCheck',
  },
  {
    step: '09',
    title: 'Date Coding',
    summary: 'Clear batch and date marking for traceability and inventory control.',
    detail:
      'Packed units are labelled with relevant date coding so wholesale and institutional buyers can manage stock rotation systematically.',
    iconName: 'calendarClock',
  },
  {
    step: '10',
    title: 'Dispatch',
    summary: 'Coordinated dispatch to food businesses, traders and bulk buyers.',
    detail:
      'Orders are organised and prepared for reliable dispatch from Bhopegaon, Dindori, Nashik in coordination with agreed buyer requirements.',
    iconName: 'truck',
  },
];

export const PROCESS_PREVIEW_STAGES = [
  { step: '01', title: 'Raw Material Sourcing', desc: 'Regional agricultural produce selection' },
  { step: '02', title: 'Inspection & Sorting', desc: 'Screening produce before processing' },
  { step: '03', title: 'Cleaning & Preparation', desc: 'Washing, peeling & uniform cutting' },
  { step: '04', title: 'Dehydration', desc: 'Controlled moisture-removal process' },
  { step: '05', title: 'Grinding / Processing', desc: 'Milling where applicable to product' },
  { step: '06', title: 'Packaging', desc: 'Vacuum or suitable protective packing' },
  { step: '07', title: 'Dispatch', desc: 'Coordinated B2B order fulfilment' },
] as const;

export interface EquipmentItem {
  name: string;
  role: string;
}

export const REPORT_EQUIPMENT: EquipmentItem[] = [
  {
    name: 'Stainless Steel Inspection Table',
    role: 'Designed for hygienic visual sorting and raw material inspection.',
  },
  {
    name: 'Date Coding Machine',
    role: 'Intended for batch and date marking on finished product packaging.',
  },
  {
    name: 'Vacuum Packing Machine',
    role: 'Supports moisture-protected packing suited for dehydrated ingredients.',
  },
  {
    name: 'Stainless Steel Hydro Dryer',
    role: 'Aids removal of surface water following washing and cleaning stages.',
  },
  {
    name: 'Grain Grinder Machine',
    role: 'Intended for milling selected dehydrated ingredients into powder form.',
  },
  {
    name: 'Potato / Ginger Peeling Machine',
    role: 'Supports efficient peeling preparation where applicable to produce type.',
  },
  {
    name: 'Stainless Steel Vegetable Cutter',
    role: 'Designed for consistent slicing and cutting prior to dehydration.',
  },
  {
    name: '80-Tray Stainless Steel Electric Dryer',
    role: 'Core drying unit identified for controlled tray-based dehydration.',
  },
];
