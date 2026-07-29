/**
 * Maps a stored condition string ("Like New") to its translation key.
 * Conditions are stored in display case, but the dictionary keys are
 * camelCase — without this, "Like New" looks up a missing "likenew" key
 * and renders as the raw identifier.
 */
export const conditionKey = (condition) => {
  const normalized = String(condition || '').toLowerCase().replace(/\s+/g, '');
  return normalized === 'likenew' ? 'likeNew' : normalized;
};

export const locations = [
  { id: 'phnom_penh', nameEn: 'Phnom Penh', nameKh: 'ភ្នំពេញ' },
  { id: 'siem_reap', nameEn: 'Siem Reap', nameKh: 'សៀមរាប' },
  { id: 'preah_sihanouk', nameEn: 'Preah Sihanouk', nameKh: 'ព្រះសីហនុ' },
  { id: 'battambang', nameEn: 'Battambang', nameKh: 'បាត់ដំបង' },
  { id: 'kampot', nameEn: 'Kampot', nameKh: 'កំពត' },
  { id: 'kandal', nameEn: 'Kandal', nameKh: 'កណ្ដាល' },
  { id: 'banteay_meanchey', nameEn: 'Banteay Meanchey', nameKh: 'បន្ទាយមានជ័យ' },
  { id: 'kampong_cham', nameEn: 'Kampong Cham', nameKh: 'កំពង់ចាម' },
  { id: 'kampong_chhnang', nameEn: 'Kampong Chhnang', nameKh: 'កំពង់ឆ្នាំង' },
  { id: 'kampong_speu', nameEn: 'Kampong Speu', nameKh: 'កំពង់ស្ពឺ' },
  { id: 'kampong_thom', nameEn: 'Kampong Thom', nameKh: 'កំពង់ធំ' },
  { id: 'kep', nameEn: 'Kep', nameKh: 'កែប' },
  { id: 'koh_kong', nameEn: 'Koh Kong', nameKh: 'កោះកុង' },
  { id: 'kratie', nameEn: 'Kratie', nameKh: 'ក្រចេះ' },
  { id: 'mondulkiri', nameEn: 'Mondulkiri', nameKh: 'មណ្ឌលគិរី' },
  { id: 'oddar_meanchey', nameEn: 'Oddar Meanchey', nameKh: 'ឧត្ដរមានជ័យ' },
  { id: 'pailin', nameEn: 'Pailin', nameKh: 'ប៉ៃលិន' },
  { id: 'preah_vihear', nameEn: 'Preah Vihear', nameKh: 'ព្រះវិហារ' },
  { id: 'prey_veng', nameEn: 'Prey Veng', nameKh: 'ព្រៃវែង' },
  { id: 'pursat', nameEn: 'Pursat', nameKh: 'ពោធិ៍សាត់' },
  { id: 'ratanakiri', nameEn: 'Ratanakiri', nameKh: 'រតនគិរី' },
  { id: 'stung_treng', nameEn: 'Stung Treng', nameKh: 'ស្ទឹងត្រែង' },
  { id: 'svay_rieng', nameEn: 'Svay Rieng', nameKh: 'ស្វាយរៀង' },
  { id: 'takeo', nameEn: 'Takeo', nameKh: 'តាកែវ' },
  { id: 'tboung_khmum', nameEn: 'Tboung Khmum', nameKh: 'ត្បូងឃ្មុំ' }
];

export const categories = [
  { id: 'laptop', nameEn: 'Laptop', nameKh: 'កុំព្យូទ័រយួរដៃ', icon: 'Laptop' },
  { id: 'desktop', nameEn: 'Desktop', nameKh: 'កុំព្យូទ័រលើតុ', icon: 'Monitor' },
  { id: 'monitor', nameEn: 'Monitor', nameKh: 'អេក្រង់កុំព្យូទ័រ', icon: 'Tv' },
  { id: 'phone_tablet', nameEn: 'Phones & Tablets', nameKh: 'ទូរស័ព្ទ និងថេប្លេត', icon: 'Smartphone' },
  { id: 'car', nameEn: 'Cars', nameKh: 'ឡាន/រថយន្ត', icon: 'Car' },
  { id: 'motorcycle', nameEn: 'Motorcycles', nameKh: 'ម៉ូតូ/កង់', icon: 'Bike' },
  { id: 'real_estate', nameEn: 'Properties', nameKh: 'ផ្ទះ/អចលនទ្រព្យ', icon: 'Home' },
  { id: 'furniture', nameEn: 'Furniture', nameKh: 'គ្រឿងសង្ហារឹម', icon: 'Armchair' },
  { id: 'fashion', nameEn: 'Fashion', nameKh: 'សម្លៀកបំពាក់ និងម៉ូត', icon: 'Shirt' },
  { id: 'accessories', nameEn: 'Accessories', nameKh: 'គ្រឿងបន្លាស់/ឧបករណ៍ជំនួយ', icon: 'Keyboard' }
];

export const defaultUsers = [
  {
    id: 'user_admin',
    email: 'admin@khmerstore.com',
    password: 'admin123',
    role: 'admin',
    name: 'KhmerStore Admin',
    phone: '012 345 678',
    location: 'phnom_penh',
    avatar: '/images/admin_avatar.jpg',
    status: 'active',
    registeredAt: '2026-01-10'
  },
  {
    id: 'user_dara',
    email: 'dara@gmail.com',
    password: 'dara123',
    role: 'user',
    name: 'Chan Dara',
    phone: '099 888 777',
    location: 'siem_reap',
    avatar: '/images/user_avatar_1.jpg',
    status: 'active',
    registeredAt: '2026-05-12'
  },
  {
    id: 'user_sokha',
    email: 'sokha@gmail.com',
    password: 'sokha123',
    role: 'user',
    name: 'Keo Sokha',
    phone: '088 777 666',
    location: 'phnom_penh',
    avatar: '/images/user_avatar_2.jpg',
    status: 'active',
    registeredAt: '2026-06-20'
  },
  {
    id: 'user_bophar',
    email: 'bophar@gmail.com',
    password: 'bophar123',
    role: 'user',
    name: 'Rith Bophar',
    phone: '015 222 333',
    location: 'battambang',
    avatar: '/images/user_avatar_3.jpg',
    status: 'blocked',
    registeredAt: '2026-07-01'
  }
];

export const defaultListings = [
  {
    id: 'listing_1',
    title: 'MacBook Pro 16-inch M3 Max (2025/2026)',
    category: 'laptop',
    price: 3199,
    condition: 'Like New',
    description: 'Selling my personal MacBook Pro 16". Very low battery cycle count (only 12 cycles). Keyboard protector, body wrap, and original screen protector since day 1. Box, 140W charger, and black MagSafe cable included. Very powerful for rendering, video editing, and software development.',
    specs: {
      'Chip': 'Apple M3 Max (14-core CPU, 30-core GPU)',
      'Memory': '36GB Unified RAM',
      'Storage': '1TB SSD Super-fast',
      'Display': '16.2-inch Liquid Retina XDR',
      'Battery': '100% Health, 12 Cycles'
    },
    location: 'phnom_penh',
    phone: '099 888 777',
    telegram: 'chandara_m3',
    userId: 'user_dara',
    images: ['/images/laptop_1.png'],
    views: 450,
    featured: true,
    createdAt: '2026-07-25T08:30:00.000Z'
  },
  {
    id: 'listing_2',
    title: 'Custom Gaming PC - Ryzen 7 7800X3D + RTX 4080 Super',
    category: 'desktop',
    price: 2450,
    condition: 'New',
    description: 'Brand new custom gaming rig built last week. All parts come with 3 years local warranty from tech store. Liquid cooler with LCD display, full Lian Li RGB setup. Can run any game at 4K resolution ultra settings.',
    specs: {
      'CPU': 'AMD Ryzen 7 7800X3D (Liquid Cooled 360mm)',
      'GPU': 'ASUS ROG Strix RTX 4080 Super 16GB VRAM',
      'RAM': '32GB DDR5 Corsair Vengeance 6000MHz RGB',
      'Motherboard': 'MSI MAG B650 Tomahawk WiFi',
      'Storage': '2TB NVMe M.2 SSD Samsung 990 Pro',
      'PSU': 'Corsair RM850x 80+ Gold Fully Modular'
    },
    location: 'phnom_penh',
    phone: '088 777 666',
    telegram: 'sokha_gaming',
    userId: 'user_sokha',
    images: ['/images/desktop_1.png'],
    views: 312,
    featured: true,
    createdAt: '2026-07-26T14:15:00.000Z'
  },
  {
    id: 'listing_3',
    title: 'Dell UltraSharp U2724D 27" QHD Monitor',
    category: 'monitor',
    price: 360,
    condition: 'Like New',
    description: 'Dell UltraSharp 27-inch monitor with extremely accurate color representation. Perfect for photo/video editing and office work. IPS Black panel with 120Hz refresh rate. Includes USB-C hubs. 2 years warranty remaining.',
    specs: {
      'Size': '27 inches',
      'Resolution': '2560 x 1440 (QHD) IPS Black',
      'Refresh Rate': '120Hz',
      'Color Gamut': '100% sRGB, 98% Display P3',
      'Connectivity': 'DisplayPort, HDMI, USB-C (90W PD)'
    },
    location: 'siem_reap',
    phone: '099 888 777',
    telegram: 'chandara_m3',
    userId: 'user_dara',
    images: ['/images/monitor_1.png'],
    views: 189,
    featured: false,
    createdAt: '2026-07-27T03:45:00.000Z'
  },
  {
    id: 'listing_4',
    title: 'Keychron Q1 Max Wireless Custom Mechanical Keyboard',
    category: 'accessories',
    price: 195,
    condition: 'Like New',
    description: 'Selling my Keychron Q1 Max full metal mechanical keyboard. Tri-mode connectivity (2.4GHz, Bluetooth, Wired). Lubed Gateron Jupiter Banana switches (tactile). Sound absorbing foam installed. Very premium heavy typing feel.',
    specs: {
      'Layout': '75% Layout, Full CNC Aluminum Body',
      'Switches': 'Gateron Jupiter Banana (Lubed Tactile)',
      'Connectivity': 'Bluetooth 5.1 / 2.4GHz Wireless / USB-C',
      'Battery': '4000mAh Lithium Polymer',
      'Compatibility': 'macOS / Windows / Linux'
    },
    location: 'battambang',
    phone: '015 222 333',
    telegram: 'bophar_keeb',
    userId: 'user_bophar',
    images: ['/images/keyboard_1.png'],
    views: 95,
    featured: false,
    createdAt: '2026-07-28T09:00:00.000Z'
  },
  {
    id: 'listing_5',
    title: 'ASUS ROG Zephyrus G14 OLED (2025)',
    category: 'laptop',
    price: 1650,
    condition: 'Used',
    description: 'Thin and light gaming laptop. OLED display is gorgeous. 120Hz refresh rate. I used it for university work and occasional gaming. Battery lasts around 6-7 hours of general office use. Clean body, no scratches.',
    specs: {
      'CPU': 'AMD Ryzen 9 8945HS',
      'GPU': 'NVIDIA RTX 4060 Laptop GPU 8GB',
      'RAM': '16GB LPDDR5X Dual Channel',
      'Storage': '1TB NVMe PCIe 4.0 SSD',
      'Display': '14" 3K (2880 x 1800) OLED 120Hz'
    },
    location: 'phnom_penh',
    phone: '088 777 666',
    telegram: 'sokha_gaming',
    userId: 'user_sokha',
    images: ['/images/laptop_2.png'],
    views: 234,
    featured: false,
    createdAt: '2026-07-24T11:20:00.000Z'
  },
  {
    id: 'listing_6',
    title: 'Logitech MX Master 3S Wireless Mouse',
    category: 'accessories',
    price: 85,
    condition: 'Like New',
    description: 'Super ergonomic mouse for designers and programmers. Silent clicks, MagSpeed magnetic scrolling wheel. Works on glass surface. Original box and USB receiver included.',
    specs: {
      'Sensor': 'Darkfield 8000 DPI high precision',
      'Buttons': '7 buttons (customizable with Options+)',
      'Connectivity': 'Logi Bolt USB / Bluetooth LE',
      'Charging': 'USB-C fast charge (up to 70 days)'
    },
    location: 'phnom_penh',
    phone: '012 345 678',
    telegram: 'admin_khmerstore',
    userId: 'user_admin',
    images: ['/images/mouse_1.png'],
    views: 142,
    featured: false,
    createdAt: '2026-07-25T16:00:00.000Z'
  },
  {
    id: 'listing_7',
    title: 'iPhone 15 Pro Max 256GB Natural Titanium',
    category: 'phone_tablet',
    price: 950,
    condition: 'Like New',
    description: 'Selling my iPhone 15 Pro Max. Excellent condition, no scratches, battery health is 95%. Comes with full box and original Apple USB-C cable. Factory unlocked, active warranty until end of year.',
    specs: {
      'Storage': '256GB NVMe',
      'RAM': '8GB RAM',
      'Chipset': 'Apple A17 Pro (3nm)',
      'Battery Health': '95%'
    },
    location: 'phnom_penh',
    phone: '099 888 777',
    telegram: 'chan_dara',
    userId: 'user_dara',
    images: ['/images/phone_tablet_1.png'],
    views: 310,
    featured: true,
    createdAt: '2026-07-28T12:00:00.000Z'
  },
  {
    id: 'listing_8',
    title: 'Lexus RX 350 F-Sport (2020) Full Options',
    category: 'car',
    price: 64500,
    condition: 'Used',
    description: 'Very clean Lexus RX350 F-Sport 2020 model for sale. Cherry red interior, panoramic roof, HUD display, 360-degree cameras, pre-collision safety system. All original paint, tax paper ready.',
    specs: {
      'Engine': '3.5L V6 295hp',
      'Transmission': '8-speed Automatic',
      'Drive': 'All-Wheel Drive (AWD)',
      'Color': 'Silver exterior, Red interior'
    },
    location: 'phnom_penh',
    phone: '012 345 678',
    telegram: 'admin_khmerstore',
    userId: 'user_admin',
    images: ['/images/car_1.png'],
    views: 520,
    featured: true,
    createdAt: '2026-07-27T08:00:00.000Z'
  },
  {
    id: 'listing_9',
    title: 'Honda Dream 125cc (2024) New Black Color',
    category: 'motorcycle',
    price: 2450,
    condition: 'New',
    description: 'Brand new Honda Dream 2024 NCX model. Golden luxury design stripes. Powerful 125cc fuel-injection engine, quiet exhaust, comfortable seating. Buy from official dealer, full warranty.',
    specs: {
      'Engine': '125cc 4-Stroke, FI',
      'Cooling': 'Air Cooled',
      'Weight': '101 kg',
      'Color': 'Luxury Black with Gold stripes'
    },
    location: 'preah_sihanouk',
    phone: '015 222 333',
    telegram: 'bophar_keeb',
    userId: 'user_bophar',
    images: ['/images/motorcycle_1.png'],
    views: 180,
    featured: false,
    createdAt: '2026-07-26T14:30:00.000Z'
  },
  {
    id: 'listing_10',
    title: 'Modern Borey Villa for Sale - 3 Bedrooms',
    category: 'real_estate',
    price: 138000,
    condition: 'New',
    description: 'Beautiful new villa located in a premium gated community (Borey). 3 bedrooms, 4 bathrooms, spacious living room, modern kitchen, and parking space for 2 cars. Very secure, 24/7 security guards.',
    specs: {
      'House Size': '6m x 12m',
      'Land Size': '8m x 20m',
      'Bedrooms': '3 Bedrooms',
      'Bathrooms': '4 Bathrooms'
    },
    location: 'kandal',
    phone: '088 777 666',
    telegram: 'sokha_gaming',
    userId: 'user_sokha',
    images: ['/images/real_estate_1.png'],
    views: 450,
    featured: true,
    createdAt: '2026-07-28T05:10:00.000Z'
  },
  {
    id: 'listing_11',
    title: 'Scandinavian Style Fabric Sofa & Lounge Chair',
    category: 'furniture',
    price: 320,
    condition: 'Like New',
    description: 'Nordic minimalist sofa set in premium light gray fabric. Includes a 3-seater sofa and matching cozy lounge armchair. Solid oak legs, highly density foam cushions, very comfortable and clean.',
    specs: {
      'Material': 'Premium Linen & Solid Oak',
      'Sofa Size': '210cm x 85cm',
      'Seat Capacity': '3-4 Persons',
      'Color': 'Light Gray / Natural Wood'
    },
    location: 'siem_reap',
    phone: '099 888 777',
    telegram: 'chan_dara',
    userId: 'user_dara',
    images: ['/images/furniture_1.png'],
    views: 95,
    featured: false,
    createdAt: '2026-07-28T10:00:00.000Z'
  },
  {
    id: 'listing_12',
    title: 'Vintage Genuine Brown Leather Jacket',
    category: 'fashion',
    price: 120,
    condition: 'Used',
    description: '100% genuine vintage brown cowhide leather jacket. Very durable, soft inner lining, zipper pockets, retro biker style. Fits size M/L. Natural leather patina makes it look awesome.',
    specs: {
      'Material': '100% Cowhide Leather',
      'Size': 'US Men M / EU 48-50',
      'Color': 'Vintage Dark Brown',
      'Condition': 'Well-preserved vintage'
    },
    location: 'battambang',
    phone: '015 222 333',
    telegram: 'bophar_keeb',
    userId: 'user_bophar',
    images: ['/images/fashion_1.png'],
    views: 112,
    featured: false,
    createdAt: '2026-07-27T17:45:00.000Z'
  }
];

export const defaultSettings = {
  platformName: 'KhmerStore',
  featuredAdPrice: 5, // USD to feature an ad
  allowGuestViewing: true,
  announcementEn: 'Welcome to KhmerStore! The modern electronic hub of Cambodia in 2026.',
  announcementKh: 'សូមស្វាគមន៍មកកាន់ KhmerStore! មជ្ឈមណ្ឌលលក់ឧបករណ៍អេឡិចត្រូនិចឈានមុខគេក្នុងឆ្នាំ២០២៦។',
  contactAddressEn: 'Phnom Penh, Cambodia',
  contactAddressKh: 'ភ្នំពេញ, កម្ពុជា',
  contactPhone: '+855 (0) 12 345 678',
  contactEmail: 'support@khmerstore.com',
  contactTelegram: 'khmerstore_official'
};
