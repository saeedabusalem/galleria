export type Product = {
  id: string;
  sku: string;
  titleAr: string;
  titleEn: string;
  price: number;
  oldPrice?: number;
  image: string;
  tags: string[];
  category: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    sku: 'IBRIK-001',
    titleAr: 'إبريق شاي أصفر',
    titleEn: 'Yellow Teapot',
    price: 60,
    oldPrice: 80,
    image: '/images/ibrik-yellow.jpg',
    tags: ['teapot','yellow','مطبخ'],
    category: 'مطبخ'
  },
  {
    id: 'p2',
    sku: 'BIN-001',
    titleAr: 'سلة نفايات بيج بغطاء قدم',
    titleEn: 'Beige Pedal Trash Bin',
    price: 320,
    oldPrice: 400,
    image: '/images/trash-bin.jpg',
    tags: ['bin','trash','منزلية'],
    category: 'منزلية'
  },
  {
    id: 'p3',
    sku: 'TEA-SET-001',
    titleAr: 'طقم شاي أنيق',
    titleEn: 'Elegant Tea Set',
    price: 90,
    image: '/images/tea-set.jpg',
    tags: ['tea','set','ضيافة'],
    category: 'ضيافة'
  },
  {
    id: 'p4',
    sku: 'SEATING-001',
    titleAr: 'قعدة (طاولة + كرسيين)',
    titleEn: 'Seating Set',
    price: 950,
    image: '/images/seating-set.jpg',
    tags: ['seating','garden','outdoor'],
    category: 'حديقة'
  },
  {
    id: 'p5',
    sku: 'FRAME-001',
    titleAr: 'برواز جدارية إسلامي',
    titleEn: 'Islamic Wall Frame',
    price: 250,
    image: '/images/frame.jpg',
    tags: ['frame','wall','decor'],
    category: 'ديكور'
  }
];
