import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, User, Menu, X, Search, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStore } from '@/store/useStore';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { user, setUser, getCartCount, favorites } = useStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 glass-card border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">م</span>
            </div>
            <span className="text-xl font-bold gold-text hidden sm:block">متجرنا</span>
          </Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Input
                type="text"
                placeholder="ابحث عن منتجات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-10 input-gold"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
          </form>

          {/* Nav Links - Desktop */}
          <div className="hidden md:flex items-center gap-2">
            <Link to="/products">
              <Button variant="ghost" className="nav-link">المنتجات</Button>
            </Link>
            
            <Link to="/favorites" className="relative">
              <Button variant="ghost" size="icon">
                <Heart className="w-5 h-5" />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full gold-gradient text-xs flex items-center justify-center text-primary-foreground">
                    {favorites.length}
                  </span>
                )}
              </Button>
            </Link>

            <Link to="/cart" className="relative">
              <Button variant="ghost" size="icon">
                <ShoppingCart className="w-5 h-5" />
                {getCartCount() > 0 && (
                  <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full gold-gradient text-xs flex items-center justify-center text-primary-foreground">
                    {getCartCount()}
                  </span>
                )}
              </Button>
            </Link>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="w-5 h-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link to="/account" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      حسابي
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/orders" className="flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4" />
                      طلباتي
                    </Link>
                  </DropdownMenuItem>
                  {user.role === 'merchant' && (
                    <DropdownMenuItem asChild>
                      <Link to="/merchant" className="flex items-center gap-2">
                        <LayoutDashboard className="w-4 h-4" />
                        لوحة التاجر
                      </Link>
                    </DropdownMenuItem>
                  )}
                  {user.role === 'admin' && (
                    <DropdownMenuItem asChild>
                      <Link to="/admin" className="flex items-center gap-2">
                        <LayoutDashboard className="w-4 h-4" />
                        لوحة الإدارة
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                    <LogOut className="w-4 h-4 ml-2" />
                    تسجيل الخروج
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/auth">
                <Button className="gold-gradient text-primary-foreground hover:opacity-90">
                  تسجيل الدخول
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50 animate-slide-up">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="ابحث عن منتجات..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pr-10 input-gold"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              </div>
            </form>
            
            <div className="flex flex-col gap-2">
              <Link to="/products" onClick={() => setIsOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">المنتجات</Button>
              </Link>
              <Link to="/favorites" onClick={() => setIsOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">
                  المفضلة ({favorites.length})
                </Button>
              </Link>
              <Link to="/cart" onClick={() => setIsOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">
                  السلة ({getCartCount()})
                </Button>
              </Link>
              {user ? (
                <>
                  <Link to="/account" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">حسابي</Button>
                  </Link>
                  <Link to="/orders" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">طلباتي</Button>
                  </Link>
                  {user.role === 'merchant' && (
                    <Link to="/merchant" onClick={() => setIsOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start">لوحة التاجر</Button>
                    </Link>
                  )}
                  {user.role === 'admin' && (
                    <Link to="/admin" onClick={() => setIsOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start">لوحة الإدارة</Button>
                    </Link>
                  )}
                  <Button variant="ghost" className="w-full justify-start text-destructive" onClick={handleLogout}>
                    تسجيل الخروج
                  </Button>
                </>
              ) : (
                <Link to="/auth" onClick={() => setIsOpen(false)}>
                  <Button className="w-full gold-gradient text-primary-foreground">تسجيل الدخول</Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
