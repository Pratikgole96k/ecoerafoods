import onionImg from '../assets/product-onion.jpg';
import garlicImg from '../assets/product-garlic.jpg';
import moringaImg from '../assets/product-moringa.jpg';
import gingerImg from '../assets/product-ginger.jpg';
import tomatoImg from '../assets/product-tomato.jpg';
import cashewImg from '../assets/product-cashew.jpg';
import almondImg from '../assets/product-almond.jpg';
import mixedVegImg from '../assets/product-mixed-veg.jpg';
import seasonalFruitsImg from '../assets/product-seasonal-fruits.jpg';

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category:
    | 'Dehydrated Vegetables'
    | 'Leaf Powders'
    | 'Nut Powders'
    | 'Dehydrated Blends'
    | 'Seasonal Fruits';
  shortDescription: string;
  description: string;
  applications: string[];
  availabilityNote: string;
  image: string;
  imageAlt: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'onion',
    slug: 'dehydrated-onion-flakes-powder',
    name: 'Dehydrated Onion Flakes & Powder',
    category: 'Dehydrated Vegetables',
    shortDescription:
      'Dehydrated onion ingredients intended for food processing, seasoning, spice blending and commercial food applications.',
    description:
      'Prepared from locally sourced onions, our dehydrated onion flakes and powder offer a convenient, shelf-ready ingredient format for commercial kitchens, food manufacturers and seasoning blenders seeking dependable handling without fresh-produce prep overhead.',
    applications: [
      'Food processing and savoury manufacturing',
      'Seasoning mixes and spice blends',
      'Commercial culinary preparation',
      'Ready-to-cook food formulations',
    ],
    availabilityNote: 'Specifications, cut options and bulk packing details shared on enquiry.',
    image: onionImg,
    imageAlt:
      'Illustrative photo of golden dehydrated onion flakes and fine onion powder in ceramic bowls',
  },
  {
    id: 'garlic',
    slug: 'dehydrated-garlic-flakes',
    name: 'Dehydrated Garlic Flakes',
    category: 'Dehydrated Vegetables',
    shortDescription:
      'Dehydrated garlic ingredients suitable for food processing, seasoning and commercial culinary applications.',
    description:
      'Dehydrated garlic flakes designed to support consistent ingredient dosing, streamlined storage and practical prep across food processing units, spice manufacturers and hospitality kitchens.',
    applications: [
      'Food processing and savoury bases',
      'Seasonings, rubs and spice blends',
      'Commercial kitchens and catering',
      'Bulk ingredient distribution',
    ],
    availabilityNote: 'Specifications and bulk order terms confirmed directly upon enquiry.',
    image: garlicImg,
    imageAlt:
      'Illustrative photo of ivory dehydrated garlic flakes in a matte ceramic bowl with garlic cloves',
  },
  {
    id: 'moringa',
    slug: 'moringa-powder',
    name: 'Moringa Powder',
    category: 'Leaf Powders',
    shortDescription:
      'Processed moringa leaf powder intended for suitable food ingredient and bulk buyer applications.',
    description:
      'Finely processed moringa leaf powder produced with attention to clean sorting, careful dehydration and hygienic handling for domestic food businesses and bulk ingredient buyers.',
    applications: [
      'Suitable food ingredient formulations',
      'Dry blends and culinary mixes',
      'Wholesale and bulk ingredient trading',
      'Commercial buyer applications',
    ],
    availabilityNote: 'Product details and availability discussed directly based on buyer requirements.',
    image: moringaImg,
    imageAlt:
      'Illustrative photo of green moringa leaf powder in a ceramic bowl alongside fresh moringa leaves',
  },
  {
    id: 'ginger',
    slug: 'dehydrated-ginger',
    name: 'Dehydrated Ginger',
    category: 'Dehydrated Vegetables',
    shortDescription:
      'Dehydrated ginger ingredient suitable for spice blends, food processing and commercial culinary applications.',
    description:
      'Processed dehydrated ginger crafted as a practical dry ingredient for spice processors, beverage and seasoning blenders, and large-scale culinary operations requiring easy storage and handling.',
    applications: [
      'Spice blends and masala formulations',
      'Food processing applications',
      'Commercial culinary and catering kitchens',
      'Bulk food ingredient supply',
    ],
    availabilityNote: 'Form and quantity requirements confirmed directly on business enquiry.',
    image: gingerImg,
    imageAlt:
      'Illustrative photo of golden dehydrated ginger flakes and powder beside fresh ginger root',
  },
  {
    id: 'tomato-powder',
    slug: 'tomato-powder',
    name: 'Tomato Powder',
    category: 'Dehydrated Vegetables',
    shortDescription:
      'Dehydrated tomato powder suited for soups, sauces, seasoning blends, snacks and commercial food applications.',
    description:
      'Processed dehydrated tomato powder intended to provide a convenient, easy-to-store tomato ingredient format for food processors, spice blenders, ready-to-cook producers and commercial kitchens without fresh tomato prep and spoilage.',
    applications: [
      'Soups, gravies and instant food mixes',
      'Seasonings, spice blends and snack flavourings',
      'Sauces, marinades and food processing bases',
      'Ready-to-cook products and commercial kitchens',
    ],
    availabilityNote: 'Product details, packing options and supply availability confirmed on enquiry.',
    image: tomatoImg,
    imageAlt:
      'Illustrative photo of rich red dehydrated tomato powder in a matte ceramic bowl beside a fresh halved tomato',
  },
  {
    id: 'kaju-powder',
    slug: 'kaju-cashew-powder',
    name: 'Kaju Powder (Cashew Powder)',
    category: 'Nut Powders',
    shortDescription:
      'Finely milled cashew nut powder intended for sweets, gravies, bakery, confectionery and commercial culinary applications.',
    description:
      'Processed kaju (cashew) powder prepared as a convenient dry ingredient format for sweet makers, hotels, catering kitchens, food processors and bulk buyers seeking smooth texture and easy blending without in-house grinding.',
    applications: [
      'Traditional sweets, desserts and confectionery',
      'Rich gravies, sauces and commercial kitchen bases',
      'Bakery formulations, cookies and dry mixes',
      'Food processing and bulk ingredient supply',
    ],
    availabilityNote: 'Specifications, packing options and supply availability confirmed on enquiry.',
    image: cashewImg,
    imageAlt:
      'Illustrative photo of creamy ivory kaju (cashew) powder in a matte ceramic bowl beside whole cashew kernels',
  },
  {
    id: 'badam-powder',
    slug: 'badam-almond-powder',
    name: 'Badam Powder (Almond Powder)',
    category: 'Nut Powders',
    shortDescription:
      'Finely milled almond powder suited for sweets, bakery, dairy beverages, confectionery and commercial food applications.',
    description:
      'Processed badam (almond) powder prepared as a convenient dry ingredient format for sweet makers, bakeries, hotels, beverage blenders, food processors and bulk buyers seeking consistent texture and easy incorporation.',
    applications: [
      'Traditional sweets, desserts and confectionery',
      'Bakery items, cakes, cookies and dry mixes',
      'Milk beverages, shakes and culinary preparations',
      'Food processing and bulk ingredient supply',
    ],
    availabilityNote: 'Specifications, packing options and supply availability confirmed on enquiry.',
    image: almondImg,
    imageAlt:
      'Illustrative photo of finely milled badam (almond) powder in a matte ceramic bowl beside whole almonds',
  },
  {
    id: 'mixed-vegetables',
    slug: 'dehydrated-mixed-vegetables',
    name: 'Dehydrated Mixed Vegetables',
    category: 'Dehydrated Blends',
    shortDescription:
      'A convenient dehydrated vegetable ingredient option for food processing and ready-to-cook applications.',
    description:
      'A practical assortment of dehydrated vegetables intended to simplify preparation, reduce kitchen waste and support consistency in ready-to-cook products, food processing units and institutional catering.',
    applications: [
      'Ready-to-cook meals and instant mixes',
      'Soups, noodles and savoury food bases',
      'Institutional and commercial kitchens',
      'Food processing operations',
    ],
    availabilityNote: 'Vegetable mix composition and supply planning confirmed on enquiry.',
    image: mixedVegImg,
    imageAlt:
      'Illustrative photo of colourful dehydrated mixed vegetable flakes in a matte ceramic bowl',
  },
  {
    id: 'seasonal-fruits',
    slug: 'dehydrated-seasonal-fruits',
    name: 'Dehydrated Seasonal Fruits',
    category: 'Seasonal Fruits',
    shortDescription:
      'Seasonal fruit dehydration products depending on raw material availability and market demand.',
    description:
      'Fruit dehydration offerings planned around seasonal harvests in the Nashik agricultural belt and active buyer requirements, enabling improved utilisation of fresh produce across seasons.',
    applications: [
      'Food processing and confectionery ingredients',
      'Wholesale and specialty ingredient buyers',
      'Hospitality and culinary garnishes',
      'Custom seasonal production enquiries',
    ],
    availabilityNote: 'Offered seasonally based on raw material availability and buyer demand.',
    image: seasonalFruitsImg,
    imageAlt:
      'Illustrative photo of naturally dehydrated seasonal fruit slices arranged on a ceramic dish',
  },
];

export const PRODUCT_OPTIONS = [
  ...PRODUCTS.map((p) => p.name),
  'Multiple Products / Assorted Bulk Order',
  'Other Produce (Enquiry)',
];
