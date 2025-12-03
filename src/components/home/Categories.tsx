import { Link } from 'react-router-dom';
import { Watch, Briefcase, Glasses, Headphones, Sparkles, Footprints, Shirt, Gem } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  'ساعات': <Watch className="w-8 h-8" />,
  'حقائب': <Briefcase className="w-8 h-8" />,
  'إكسسوارات': <Glasses className="w-8 h-8" />,
  'إلكترونيات': <Headphones className="w-8 h-8" />,
  'عطور': <Sparkles className="w-8 h-8" />,
  'أحذية': <Footprints className="w-8 h-8" />,
  'ملابس': <Shirt className="w-8 h-8" />,
  'مجوهرات': <Gem className="w-8 h-8" />,
};

const categories = [
  { name: 'ساعات', count: 45 },
  { name: 'حقائب', count: 32 },
  { name: 'إكسسوارات', count: 78 },
  { name: 'إلكترونيات', count: 56 },
  { name: 'عطور', count: 28 },
  { name: 'أحذية', count: 41 },
  { name: 'ملابس', count: 92 },
  { name: 'مجوهرات', count: 23 },
];

const Categories = () => {
  return (
    <section className="py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">تصفح الأقسام</h2>
          <p className="text-muted-foreground">اختر من بين مجموعة واسعة من التصنيفات</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/products?category=${encodeURIComponent(category.name)}`}
              className="group"
            >
              <div className="glass-card p-6 text-center hover-lift">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {categoryIcons[category.name]}
                </div>
                <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-muted-foreground">{category.count} منتج</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
