import { Link } from 'react-router-dom';
import { Package, Clock, Truck, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Layout from '@/components/layout/Layout';
import { useStore } from '@/store/useStore';

const statusConfig = {
  pending: { label: 'قيد الانتظار', icon: Clock, color: 'bg-yellow-500/20 text-yellow-500' },
  processing: { label: 'جاري التجهيز', icon: Package, color: 'bg-blue-500/20 text-blue-500' },
  shipped: { label: 'تم الشحن', icon: Truck, color: 'bg-purple-500/20 text-purple-500' },
  delivered: { label: 'تم التوصيل', icon: CheckCircle, color: 'bg-green-500/20 text-green-500' },
  cancelled: { label: 'ملغي', icon: XCircle, color: 'bg-red-500/20 text-red-500' },
};

const Orders = () => {
  const { orders, user } = useStore();

  const userOrders = orders.filter((order) => order.userId === user?.id);

  if (!user) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">يجب تسجيل الدخول</h1>
          <Link to="/auth">
            <Button className="gold-gradient text-primary-foreground">تسجيل الدخول</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  if (userOrders.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20">
          <div className="text-center max-w-md mx-auto">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <Package className="w-12 h-12 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold mb-2">لا توجد طلبات</h1>
            <p className="text-muted-foreground mb-6">لم تقم بأي طلبات بعد</p>
            <Link to="/products">
              <Button className="gold-gradient text-primary-foreground gap-2">
                تصفح المنتجات
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">طلباتي</h1>

        <div className="space-y-6">
          {userOrders.map((order) => {
            const status = statusConfig[order.status];
            const StatusIcon = status.icon;

            return (
              <div key={order.id} className="glass-card p-6">
                {/* Order Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">رقم الطلب</p>
                    <p className="font-mono font-semibold">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">تاريخ الطلب</p>
                    <p className="font-semibold">
                      {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                    </p>
                  </div>
                  <Badge className={`${status.color} gap-2`}>
                    <StatusIcon className="w-4 h-4" />
                    {status.label}
                  </Badge>
                </div>

                {/* Order Items */}
                <div className="space-y-4 mb-6">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold line-clamp-1">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          الكمية: {item.quantity}
                        </p>
                      </div>
                      <p className="font-semibold">{item.price * item.quantity} ج.م</p>
                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <p className="text-muted-foreground">
                    عنوان الشحن: {order.shippingAddress}
                  </p>
                  <p className="text-lg font-bold">
                    الإجمالي: <span className="gold-text">{order.total} ج.م</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default Orders;
