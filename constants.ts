import { Product, Service, NavItem } from './types';

export const COMPANY_INFO = {
  name: "EcoPrint Paper Bags Pvt Ltd",
  phone: "+91 98765 43210",
  email: "sales@ecoprintbags.com",
  address: "123 Industrial Area, Phase 2, New Delhi, India 110020",
  whatsapp: "919876543210"
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Services', path: '/services' },
  { label: 'Contact Us', path: '/contact' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Kraft Paper Bags',
    description: 'Eco-friendly brown kraft paper bags, high durability for grocery and retail.',
    image: 'https://picsum.photos/seed/kraft/600/600',
    category: 'Retail'
  },
  {
    id: '2',
    name: 'Luxury Shopping Bags',
    description: 'Premium laminated glossy finish bags with rope handles for fashion brands.',
    image: 'https://picsum.photos/seed/luxury/600/600',
    category: 'Premium'
  },
  {
    id: '3',
    name: 'Takeaway Food Bags',
    description: 'Grease-resistant SOS bags perfect for restaurants and food delivery.',
    image: 'https://picsum.photos/seed/food/600/600',
    category: 'Food'
  },
  {
    id: '4',
    name: 'Custom Printed Bags',
    description: 'Fully customizable branding with multi-color offset printing.',
    image: 'https://picsum.photos/seed/custom/600/600',
    category: 'Custom'
  },
  {
    id: '5',
    name: 'White Paper Bags',
    description: 'Bleached white kraft paper, clean look for pharma and bakery.',
    image: 'https://picsum.photos/seed/white/600/600',
    category: 'Retail'
  },
  {
    id: '6',
    name: 'Paper Pouches',
    description: 'Flat paper pouches for small items, stationery, and confectionery.',
    image: 'https://picsum.photos/seed/pouch/600/600',
    category: 'Packaging'
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Custom Designing',
    description: 'Our expert design team creates unique layouts for your brand identity.',
    icon: 'PenTool'
  },
  {
    id: '2',
    title: 'Offset Printing',
    description: 'High-quality 4-color printing ensuring vibrant and sharp logos.',
    icon: 'Printer'
  },
  {
    id: '3',
    title: 'Bulk Manufacturing',
    description: 'Capacity to produce 100,000+ bags daily for large scale requirements.',
    icon: 'Factory'
  }
];
