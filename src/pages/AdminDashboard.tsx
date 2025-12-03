import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Store,
  AlertCircle,
  CheckCircle,
  Clock,
  Trash2,
  Ban,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import Layout from '@/components/layout/Layout';
import { useStore } from '@/store/useStore';
import { products } from '@/data/products';
import { toast } from 'sonner';

const monthlyData = [
  { month: 'يناير', orders: 120, revenue: 45000 },
  { month: 'فبراير', orders: 98, revenue: 38000 },
  { month: 'مارس', orders: 145, revenue: 52000 },
  { month: 'أبريل', orders: 132, revenue: 48000 },
  { month: 'مايو', orders: 178, revenue: 65000 },
  { month: 'يونيو', orders: 156, revenue: 58000 },
];

const categoryData = [
  { name: 'ساعات', value: 25, color: '#d4a04e' },
  { name: 'حقائب', value: 20, color: '#4a9eff' },
  { name: 'إلكترونيات', value: 30, color: '#50c878' },
  { name: 'عطور', value: 15, color: '#ff6b6b' },
  { name: 'أخرى', value: 10, color: '#9b59b6' },
];

const mockUsers = [
  { id: '1', name: 'أحمد محمد', email: 'ahmed@email.com', role: 'user', status: 'active' },
  { id: '2', name: 'سارة علي', email: 'sara@email.com', role: 'merchant', status: 'active' },
  { id: '3', name: 'محمد خالد', email: 'mohammed@email.com', role: 'user', status: 'suspended' },
];

const mockMerchants = [
  { id: '1', name: 'متجر الفخامة', owner: 'سارة علي', products: 45, sales: 125000, status: 'verified' },
  { id: '2', name: 'أناقة للحقائب', owner: 'فاطمة أحمد', products: 32, sales: 89000, status: 'pending' },
  { id: '3', name: 'تقنية المستقبل', owner: 'خالد عمر', products: 67, sales: 234000, status: 'verified' },
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, orders } = useStore();

  if (!user || user.role !== 'admin') {
    navigate('/auth');
    return null;
  }

  const stats = [
    { title: 'إجمالي الإيرادات', value: '306,500 ج.م', icon: DollarSign, change: '+15%' },
    { title: 'الطلبات', value: '829', icon: ShoppingBag, change: '+8%' },
    { title: 'المستخدمين', value: '2,451', icon: Users, change: '+12%' },
    { title: 'التجار', value: '156', icon: Store, change: '+5%' },
    { title: 'المنتجات', value: products.length.toString(), icon: Package, change: '+3' },
    { title: 'معدل النمو', value: '24%', icon: TrendingUp, change: '+6%' },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">لوحة الإدارة</h1>
          <p className="text-muted-foreground">مرحباً، {user.name}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.title} className="glass-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <Badge variant="secondary" className="text-green-500 text-xs">
                    {stat.change}
                  </Badge>
                </div>
                <p className="text-xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.title}</p>
              </div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="glass-card p-6">
            <h2 className="text-xl font-bold mb-6">الطلبات والإيرادات</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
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
                  <Bar dataKey="orders" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-xl font-bold mb-6">المبيعات حسب التصنيف</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, value }) => `${name} ${value}%`}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList>
            <TabsTrigger value="orders">الطلبات</TabsTrigger>
            <TabsTrigger value="users">المستخدمين</TabsTrigger>
            <TabsTrigger value="merchants">التجار</TabsTrigger>
            <TabsTrigger value="products">المنتجات</TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-6">آخر الطلبات</h2>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>رقم الطلب</TableHead>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>المنتجات</TableHead>
                      <TableHead>الإجمالي</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>إجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.length > 0 ? (
                      orders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-mono">{order.id}</TableCell>
                          <TableCell>{new Date(order.createdAt).toLocaleDateString('ar-SA')}</TableCell>
                          <TableCell>{order.items.length}</TableCell>
                          <TableCell>{order.total} ج.م</TableCell>
                          <TableCell>
                            <Badge
                              className={
                                order.status === 'delivered'
                                  ? 'bg-green-500/20 text-green-500'
                                  : order.status === 'pending'
                                  ? 'bg-yellow-500/20 text-yellow-500'
                                  : 'bg-blue-500/20 text-blue-500'
                              }
                            >
                              {order.status === 'pending'
                                ? 'قيد الانتظار'
                                : order.status === 'delivered'
                                ? 'تم التوصيل'
                                : 'جاري التجهيز'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm">
                              عرض
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                          لا توجد طلبات
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="users">
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-6">إدارة المستخدمين</h2>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>الاسم</TableHead>
                      <TableHead>البريد</TableHead>
                      <TableHead>النوع</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>إجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">
                            {user.role === 'merchant' ? 'تاجر' : 'مستخدم'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              user.status === 'active'
                                ? 'bg-green-500/20 text-green-500'
                                : 'bg-red-500/20 text-red-500'
                            }
                          >
                            {user.status === 'active' ? 'نشط' : 'موقوف'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => toast.success('تم تحديث حالة المستخدم')}
                            >
                              <Ban className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive"
                              onClick={() => toast.success('تم حذف المستخدم')}
                            >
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
          </TabsContent>

          <TabsContent value="merchants">
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-6">إدارة التجار</h2>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>المتجر</TableHead>
                      <TableHead>المالك</TableHead>
                      <TableHead>المنتجات</TableHead>
                      <TableHead>المبيعات</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>إجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockMerchants.map((merchant) => (
                      <TableRow key={merchant.id}>
                        <TableCell className="font-medium">{merchant.name}</TableCell>
                        <TableCell>{merchant.owner}</TableCell>
                        <TableCell>{merchant.products}</TableCell>
                        <TableCell>{merchant.sales.toLocaleString()} ج.م</TableCell>
                        <TableCell>
                          <Badge
                            className={
                              merchant.status === 'verified'
                                ? 'bg-green-500/20 text-green-500'
                                : 'bg-yellow-500/20 text-yellow-500'
                            }
                          >
                            {merchant.status === 'verified' ? (
                              <span className="flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" />
                                موثق
                              </span>
                            ) : (
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                قيد المراجعة
                              </span>
                            )}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {merchant.status === 'pending' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-green-500"
                                onClick={() => toast.success('تم توثيق التاجر')}
                              >
                                <CheckCircle className="w-4 h-4 ml-1" />
                                توثيق
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive"
                            >
                              <Ban className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="products">
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-6">إدارة المنتجات</h2>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>المنتج</TableHead>
                      <TableHead>البائع</TableHead>
                      <TableHead>السعر</TableHead>
                      <TableHead>التصنيف</TableHead>
                      <TableHead>التقييم</TableHead>
                      <TableHead>إجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-10 h-10 rounded object-cover"
                            />
                            <span className="font-medium line-clamp-1">{product.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>{product.sellerName}</TableCell>
                        <TableCell>{product.price} ج.م</TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell>{product.rating}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive"
                              onClick={() => toast.success('تم حذف المنتج')}
                            >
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
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
