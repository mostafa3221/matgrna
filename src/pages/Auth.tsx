import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, Eye, EyeOff, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useStore } from '@/store/useStore';
import { toast } from 'sonner';
import Layout from '@/components/layout/Layout';

const Auth = () => {
  const navigate = useNavigate();
  const { setUser } = useStore();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register state
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPhone, setRegisterPhone] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerRole, setRegisterRole] = useState<'user' | 'merchant'>('user');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate login
    setTimeout(() => {
      // Demo accounts
      if (loginEmail === 'admin@demo.com' && loginPassword === 'admin123') {
        setUser({
          id: 'admin1',
          name: 'مدير النظام',
          email: loginEmail,
          role: 'admin',
        });
        toast.success('مرحباً بك في لوحة الإدارة');
        navigate('/admin');
      } else if (loginEmail === 'merchant@demo.com' && loginPassword === 'merchant123') {
        setUser({
          id: 'merchant1',
          name: 'تاجر متجر الفخامة',
          email: loginEmail,
          role: 'merchant',
        });
        toast.success('مرحباً بك في لوحة التاجر');
        navigate('/merchant');
      } else {
        setUser({
          id: 'user1',
          name: loginEmail.split('@')[0],
          email: loginEmail,
          role: 'user',
        });
        toast.success('تم تسجيل الدخول بنجاح');
        navigate('/');
      }
      setLoading(false);
    }, 1000);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setUser({
        id: `user_${Date.now()}`,
        name: registerName,
        email: registerEmail,
        phone: registerPhone,
        role: registerRole,
      });
      toast.success('تم إنشاء الحساب بنجاح');
      navigate(registerRole === 'merchant' ? '/merchant' : '/');
      setLoading(false);
    }, 1000);
  };

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="glass-card p-8 animate-slide-up">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto rounded-2xl gold-gradient flex items-center justify-center mb-4">
                <span className="text-primary-foreground font-bold text-2xl">م</span>
              </div>
              <h1 className="text-2xl font-bold">مرحباً بك في متجرنا</h1>
              <p className="text-muted-foreground mt-2">سجل دخولك أو أنشئ حساباً جديداً</p>
            </div>

            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login">تسجيل الدخول</TabsTrigger>
                <TabsTrigger value="register">حساب جديد</TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">البريد الإلكتروني</Label>
                    <div className="relative">
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="example@email.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        className="pr-10 input-gold"
                        required
                      />
                      <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="login-password">كلمة المرور</Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="pr-10 pl-10 input-gold"
                        required
                      />
                      <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full gold-gradient text-primary-foreground hover:opacity-90"
                    disabled={loading}
                  >
                    {loading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
                  </Button>
                </form>

                <div className="mt-6 p-4 rounded-lg bg-muted/50 text-sm">
                  <p className="font-semibold mb-2">حسابات تجريبية:</p>
                  <p className="text-muted-foreground">مدير: admin@demo.com / admin123</p>
                  <p className="text-muted-foreground">تاجر: merchant@demo.com / merchant123</p>
                </div>
              </TabsContent>

              <TabsContent value="register">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-name">الاسم الكامل</Label>
                    <div className="relative">
                      <Input
                        id="register-name"
                        type="text"
                        placeholder="أحمد محمد"
                        value={registerName}
                        onChange={(e) => setRegisterName(e.target.value)}
                        className="pr-10 input-gold"
                        required
                      />
                      <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-email">البريد الإلكتروني</Label>
                    <div className="relative">
                      <Input
                        id="register-email"
                        type="email"
                        placeholder="example@email.com"
                        value={registerEmail}
                        onChange={(e) => setRegisterEmail(e.target.value)}
                        className="pr-10 input-gold"
                        required
                      />
                      <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-phone">رقم الهاتف</Label>
                    <div className="relative">
                      <Input
                        id="register-phone"
                        type="tel"
                        placeholder="+201146403111"
                        value={registerPhone}
                        onChange={(e) => setRegisterPhone(e.target.value)}
                        className="pr-10 input-gold"
                        dir="ltr"
                      />
                      <Phone className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-password">كلمة المرور</Label>
                    <div className="relative">
                      <Input
                        id="register-password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        className="pr-10 pl-10 input-gold"
                        required
                      />
                      <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>نوع الحساب</Label>
                    <RadioGroup
                      value={registerRole}
                      onValueChange={(value: 'user' | 'merchant') => setRegisterRole(value)}
                      className="flex gap-4"
                    >
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <RadioGroupItem value="user" id="user" />
                        <Label htmlFor="user" className="flex items-center gap-2 cursor-pointer">
                          <User className="w-4 h-4" />
                          مشتري
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <RadioGroupItem value="merchant" id="merchant" />
                        <Label htmlFor="merchant" className="flex items-center gap-2 cursor-pointer">
                          <Store className="w-4 h-4" />
                          تاجر
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <Button
                    type="submit"
                    className="w-full gold-gradient text-primary-foreground hover:opacity-90"
                    disabled={loading}
                  >
                    {loading ? 'جاري إنشاء الحساب...' : 'إنشاء حساب'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Auth;
