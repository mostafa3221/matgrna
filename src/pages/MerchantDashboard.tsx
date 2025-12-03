import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, DollarSign, ShoppingBag, TrendingUp, Plus, Pencil, Trash2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Layout from '@/components/layout/Layout';
import { useStore } from '@/store/useStore';
import { products as allProducts } from '@/data/products';
import { toast } from 'sonner';

const salesData = [
  { month: 'يناير', sales: 4000 },
  { month: 'فبراير', sales: 3000 },
  { month: 'مارس', sales: 5000 },
  { month: 'أبريل', sales: 4500 },
  { month: 'مايو', sales: 6000 },
  { month: 'يونيو', sales: 5500 },
];

const MerchantDashboard = () => {
  const navigate = useNavigate();
  const { user, orders } = useStore();
  const [productDialogOpen, setProductDialogOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    image: '',
  });

  if (!user || user.role !== 'merchant') {
    navigate('/auth');
    return null;
  }

  const merchantProducts = allProducts.filter((p) => p.sellerId === 'seller1');
  const merchantOrders = orders.filter((o) =>
    o.items.some((item) => merchantProducts.some((p) => p.id === item.id))
  );

  const stats = [
    {
      title: 'إجمالي المبيعات',
      value: '24,500 ج.م',
      icon: DollarSign,
      change: '+12%',
    },
    {
      title: 'الطلبات',
      value: merchantOrders.length.toString(),
      icon: ShoppingBag,
      change: '+5%',
    },
    {
      title: 'المنتجات',
      value: merchantProducts.length.toString(),
      icon: Package,
      change: '+2',
    },
    {
      title: 'معدل النمو',
      value: '18%',
      icon: TrendingUp,
      change: '+3%',
    },
  ];

  const handleAddProduct = () => {
    toast.success('تمت إضافة المنتج بنجاح');
    setProductDialogOpen(false);
    setNewProduct({ name: '', price: '', description: '', category: '', image: '' });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">لوحة التاجر</h1>
            <p className="text-muted-foreground">مرحباً، {user.name}</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={chatOpen} onOpenChange={setChatOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <MessageCircle className="w-4 h-4" />
                  الرسائل
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>الرسائل</DialogTitle>
                </DialogHeader>
                <div className="py-8 text-center text-muted-foreground">
                  لا توجد رسائل جديدة
                </div>
              </DialogContent>
            </Dialog>
            <Dialog open={productDialogOpen} onOpenChange={setProductDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gold-gradient text-primary-foreground gap-2">
                  <Plus className="w-4 h-4" />
                  إضافة منتج
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>إضافة منتج جديد</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>اسم المنتج</Label>
                    <Input
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                      className="input-gold"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>السعر</Label>
                    <Input
                      type="number"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                      className="input-gold"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>التصنيف</Label>
                    <Input
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                      className="input-gold"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>رابط الصورة</Label>
                    <Input
                      value={newProduct.image}
                      onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                      className="input-gold"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>الوصف</Label>
                    <Textarea
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                      className="input-gold"
                    />
                  </div>
                  <Button onClick={handleAddProduct} className="w-full gold-gradient text-primary-foreground">
                    إضافة المنتج
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.title} className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant="secondary" className="text-green-500">
                    {stat.change}
                  </Badge>
                </div>
                <p className="text-2xl font-bold mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            );
          })}
        </div>

        {/* Chart */}
        <div className="glass-card p-6 mb-8">
          <h2 className="text-xl font-bold mb-6">المبيعات الشهرية</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary) / 0.2)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Products Table */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-6">منتجاتي</h2>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>المنتج</TableHead>
                  <TableHead>السعر</TableHead>
                  <TableHead>التصنيف</TableHead>
                  <TableHead>التقييم</TableHead>
                  <TableHead>إجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {merchantProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <span className="font-medium">{product.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{product.price} ج.م</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>{product.rating}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon">
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MerchantDashboard;
