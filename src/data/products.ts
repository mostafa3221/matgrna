import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'ساعة ذهبية فاخرة',
    description: 'ساعة يد فاخرة مصنوعة من الذهب عيار 18 مع حركة سويسرية أوتوماتيكية',
    price: 2500,
    originalPrice: 3200,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    category: 'ساعات',
    rating: 4.8,
    reviews: 156,
    inStock: true,
    sellerId: 'seller1',
    sellerName: 'متجر الفخامة'
  },
  {
    id: '2',
    name: 'حقيبة جلد طبيعي',
    description: 'حقيبة يد نسائية من الجلد الطبيعي الإيطالي بتصميم أنيق',
    price: 850,
    originalPrice: 1100,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500',
    category: 'حقائب',
    rating: 4.6,
    reviews: 89,
    inStock: true,
    sellerId: 'seller2',
    sellerName: 'أناقة للحقائب'
  },
  {
    id: '3',
    name: 'نظارة شمسية راقية',
    description: 'نظارة شمسية بإطار ذهبي وعدسات بولارايزد للحماية من الأشعة فوق البنفسجية',
    price: 450,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500',
    category: 'إكسسوارات',
    rating: 4.5,
    reviews: 234,
    inStock: true,
    sellerId: 'seller1',
    sellerName: 'متجر الفخامة'
  },
  {
    id: '4',
    name: 'سماعات لاسلكية',
    description: 'سماعات بلوتوث عالية الجودة مع خاصية إلغاء الضوضاء',
    price: 320,
    originalPrice: 400,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    category: 'إلكترونيات',
    rating: 4.7,
    reviews: 512,
    inStock: true,
    sellerId: 'seller3',
    sellerName: 'تقنية المستقبل'
  },
  {
    id: '5',
    name: 'عطر عربي أصيل',
    description: 'عطر عود فاخر بمزيج من العنبر والمسك الطبيعي',
    price: 680,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500',
    category: 'عطور',
    rating: 4.9,
    reviews: 178,
    inStock: true,
    sellerId: 'seller4',
    sellerName: 'دار العطور'
  },
  {
    id: '6',
    name: 'حذاء رياضي أنيق',
    description: 'حذاء رياضي مريح بتصميم عصري مناسب للاستخدام اليومي',
    price: 280,
    originalPrice: 350,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    category: 'أحذية',
    rating: 4.4,
    reviews: 321,
    inStock: true,
    sellerId: 'seller5',
    sellerName: 'خطوة للأحذية'
  },
  {
    id: '7',
    name: 'قميص كتان فاخر',
    description: 'قميص من الكتان الطبيعي بقصة عصرية ومريحة',
    price: 180,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500',
    category: 'ملابس',
    rating: 4.3,
    reviews: 145,
    inStock: true,
    sellerId: 'seller6',
    sellerName: 'أزياء الموضة'
  },
  {
    id: '8',
    name: 'خاتم ألماس',
    description: 'خاتم ذهب أبيض مرصع بالألماس الطبيعي عالي الجودة',
    price: 5200,
    originalPrice: 6500,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500',
    category: 'مجوهرات',
    rating: 4.9,
    reviews: 67,
    inStock: true,
    sellerId: 'seller1',
    sellerName: 'متجر الفخامة'
  }
];

export const categories = [
  'الكل',
  'ساعات',
  'حقائب',
  'إكسسوارات',
  'إلكترونيات',
  'عطور',
  'أحذية',
  'ملابس',
  'مجوهرات'
];
