import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Sparkles } from 'lucide-react';
import HeroScene from './HeroScene';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* 3D Background */}
      <HeroScene />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-l from-background via-background/90 to-transparent" />
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className=" mr-auto animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">تشكيلة جديدة متاحة الآن</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 pb-2 leading-tight">
            اكتشف عالم
            <span className="block gold-text pb-3">الفخامة والأناقة</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg">
            تسوق من أفخم العلامات التجارية العالمية واستمتع بتجربة تسوق استثنائية مع توصيل سريع وآمن
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link to="/products">
              <Button size="lg" className="gold-gradient text-primary-foreground hover:opacity-90 glow-gold gap-2">
                تسوق الآن
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10">
                انضم إلينا
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-border/50">
            <div>
              <p className="text-3xl font-bold gold-text">+10K</p>
              <p className="text-sm text-muted-foreground">منتج متاح</p>
            </div>
            <div>
              <p className="text-3xl font-bold gold-text">+50K</p>
              <p className="text-sm text-muted-foreground">عميل سعيد</p>
            </div>
            <div>
              <p className="text-3xl font-bold gold-text">+100</p>
              <p className="text-sm text-muted-foreground">علامة تجارية</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
