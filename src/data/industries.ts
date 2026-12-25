export interface IndustryItem {
  id: string;
  title: string;
  shortDesc: string;
  applications: string;
  iconName:
    | 'factory'
    | 'store'
    | 'utensilsCrossed'
    | 'chefHat'
    | 'building2'
    | 'sparkles'
    | 'soup'
    | 'boxes';
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'food-processing',
    title: 'Food Processing Companies',
    shortDesc:
      'Consistent dehydrated vegetable and spice ingredients for commercial production lines and savoury food formulations.',
    applications: 'Used in dry mixes, processed snacks, sauces, savoury bases and prepared foods.',
    iconName: 'factory',
  },
  {
    id: 'wholesalers',
    title: 'Wholesalers & Traders',
    shortDesc:
      'Practical bulk dehydrated produce designed for regional distribution and domestic B2B ingredient markets.',
    applications: 'Easy-to-store dry ingredient inventory with reduced fresh-produce spoilage.',
    iconName: 'store',
  },
  {
    id: 'hotels-restaurants',
    title: 'Hotels & Restaurants',
    shortDesc:
      'Convenient kitchen-ready formats that help hospitality teams streamline daily preparation and reduce peeling waste.',
    applications: 'Suited for gravies, soups, marinades, seasonings and garnish preparation.',
    iconName: 'utensilsCrossed',
  },
  {
    id: 'catering',
    title: 'Catering Businesses',
    shortDesc:
      'Dependable dry ingredients that simplify large-batch meal planning, transport and consistent seasoning.',
    applications: 'Practical for event catering, outdoor service and multi-dish commercial menus.',
    iconName: 'chefHat',
  },
  {
    id: 'institutional-kitchens',
    title: 'Institutional Kitchens',
    shortDesc:
      'Shelf-ready ingredients suited for high-volume kitchens focused on hygiene, storage efficiency and predictable prep.',
    applications: 'Ideal for canteens, hostels, hospitals and central food-service kitchens.',
    iconName: 'building2',
  },
  {
    id: 'spice-manufacturers',
    title: 'Spice Manufacturers',
    shortDesc:
      'Dehydrated onion, garlic and ginger ingredients tailored for dry spice blending and seasoning formulations.',
    applications: 'Blended into masalas, curry powders, rubs and compound seasoning mixes.',
    iconName: 'sparkles',
  },
  {
    id: 'ready-to-cook',
    title: 'Ready-to-Cook Food Producers',
    shortDesc:
      'Dehydrated mixed vegetables and aromatic flakes suited for instant mixes, dry soups and meal-kit solutions.',
    applications: 'Supports quick rehydration, convenient packing and longer ambient storage.',
    iconName: 'soup',
  },
  {
    id: 'bulk-buyers',
    title: 'Bulk Food Ingredient Buyers',
    shortDesc:
      'Responsive B2B supply discussions aligned with buyer product needs, seasonal planning and order volumes.',
    applications: 'Flexible enquiries for single-item or assorted dehydrated ingredient requirements.',
    iconName: 'boxes',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    title: 'Local Agricultural Sourcing',
    description:
      'Located in Dindori, Nashik—an active agricultural belt—supporting direct connections with regional fruit and vegetable availability.',
    iconName: 'sprout',
  },
  {
    title: 'Quality-Focused Processing',
    description:
      'Structured attention to raw material sorting, hygienic handling, controlled dehydration and suitable protective packaging.',
    iconName: 'shieldCheck',
  },
  {
    title: 'Flexible Production Planning',
    description:
      'Adaptable processing approach aligned with seasonal produce cycles and specific domestic buyer requirements.',
    iconName: 'calendarRange',
  },
  {
    title: 'Cost-Efficient Operations',
    description:
      'Streamlined proprietorship operations aimed at delivering practical value-added ingredients without unnecessary overhead.',
    iconName: 'trendingUp',
  },
  {
    title: 'B2B Supply Focus',
    description:
      'Dedicated to serving food processors, spice manufacturers, wholesalers, hospitality teams and bulk ingredient buyers.',
    iconName: 'handshake',
  },
  {
    title: 'Customer-Oriented Service',
    description:
      'Clear communication, honest commitments and dependable responsiveness throughout enquiry, planning and dispatch.',
    iconName: 'messageSquareHeart',
  },
] as const;
