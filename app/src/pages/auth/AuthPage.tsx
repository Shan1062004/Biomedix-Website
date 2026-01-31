import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Shield, 
  Mail, 
  Lock, 
  Building2, 
  Phone,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { cn, isBiomedixEmail, validateEmail, validatePassword } from '@/lib/utils';

type AuthMode = 'login' | 'register';
type UserType = 'admin' | 'customer';

export default function AuthPage() {
  const navigate = useNavigate();
  const { login, register, isLoading, error, clearError } = useAuth();
  
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [userType, setUserType] = useState<UserType>('customer');
  const [showVerification, setShowVerification] = useState(false);
  
  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    clearError();

    // Validation
    if (!validateEmail(email)) {
      setFormError('Please enter a valid email address');
      return;
    }

    const passwordValidation = validatePassword(password);
    if (authMode === 'register' && !passwordValidation.isValid) {
      setFormError(passwordValidation.errors[0]);
      return;
    }

    if (authMode === 'register' && password !== confirmPassword) {
      setFormError('Passwords do not match');
      return;
    }

    if (authMode === 'register' && !name.trim()) {
      setFormError('Please enter your name');
      return;
    }

    if (userType === 'admin' && !isBiomedixEmail(email)) {
      setFormError('Admin registration requires @biomedix.com email address');
      return;
    }

    try {
      if (authMode === 'login') {
        const response = await login({ email, password, role: userType });
        
        // Redirect based on role
        if (response.user.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/customer/dashboard');
        }
      } else {
        await register({
          email,
          password,
          name,
          role: userType,
          company,
          phone
        });
        
        setShowVerification(true);
      }
    } catch (err: any) {
      setFormError(err.message);
    }
  };

  const switchMode = (mode: AuthMode) => {
    setAuthMode(mode);
    setFormError(null);
    clearError();
    setShowVerification(false);
  };

  const switchUserType = (type: UserType) => {
    setUserType(type);
    setFormError(null);
    clearError();
    // Clear email when switching to prevent confusion
    setEmail('');
  };

  if (showVerification) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Verification Email Sent
          </h2>
          <p className="text-slate-600 mb-6">
            We've sent a verification email to <strong>{email}</strong>. Please check your inbox and click the verification link to complete your registration.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setShowVerification(false);
              setAuthMode('login');
            }}
            className="w-full"
          >
            Back to Login
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side - Logo */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-50 to-blue-50 items-center justify-center p-12"
      >
        <div className="text-center">
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              duration: 1,
              delay: 0.3,
              type: 'spring',
              stiffness: 100
            }}
            className="mb-8"
          >
            <img 
              src="/logo.jpg" 
              alt="Biomedix Healthcare" 
              className="w-48 h-auto mx-auto"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-8 flex justify-center gap-4"
          >
            <span className="px-4 py-2 bg-white rounded-full text-sm text-slate-600 shadow-sm">
              ISO 13485 Certified
            </span>
            <span className="px-4 py-2 bg-white rounded-full text-sm text-slate-600 shadow-sm">
              CE Marked Products
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <img 
              src="/logo.jpg" 
              alt="Biomedix Healthcare" 
              className="h-20 w-auto mx-auto mb-4"
            />
          </div>

          {/* User Type Selection */}
          <div className="mb-8">
            <div className="flex p-1 bg-slate-100 rounded-xl">
              <button
                onClick={() => switchUserType('customer')}
                className={cn(
                  'flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300',
                  userType === 'customer'
                    ? 'bg-white text-green-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                )}
              >
                <User className="w-4 h-4" />
                Customer
              </button>
              <button
                onClick={() => switchUserType('admin')}
                className={cn(
                  'flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300',
                  userType === 'admin'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                )}
              >
                <Shield className="w-4 h-4" />
                Admin
              </button>
            </div>
          </div>

          {/* Auth Tabs */}
          <Tabs value={authMode} onValueChange={(v) => switchMode(v as AuthMode)}>
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <TabsContent value="login" className="mt-0">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">
                      Welcome Back
                    </h2>
                    <p className="text-slate-500 mt-1">
                      Login as {userType === 'admin' ? 'Administrator' : 'Customer'}
                    </p>
                    {userType === 'admin' && (
                      <p className="text-xs text-blue-600 mt-2">
                        @biomedix.com email required
                      </p>
                    )}
                  </div>

                  {(formError || error) && (
                    <Alert variant="destructive" className="mb-4">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{formError || error}</AlertDescription>
                    </Alert>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder={userType === 'admin' ? 'admin@biomedix.com' : 'your@email.com'}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <Input
                          id="password"
                          type="password"
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className={cn(
                        'w-full',
                        userType === 'admin' 
                          ? 'bg-blue-600 hover:bg-blue-700' 
                          : 'bg-green-600 hover:bg-green-700'
                      )}
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <span className="flex items-center gap-2">
                          <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                          Logging in...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Login
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      )}
                    </Button>
                  </form>

                  <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <p className="text-sm font-medium text-slate-700 mb-2">Demo Credentials (click to fill):</p>
                    {userType === 'admin' ? (
                      <div className="space-y-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEmail('admin@biomedix.com');
                            setPassword('admin123');
                          }}
                          className="block w-full text-left px-3 py-2 text-sm bg-white border border-slate-200 rounded-md hover:border-green-400 hover:bg-green-50 transition-colors"
                        >
                          <span className="font-medium">Admin:</span> admin@biomedix.com / admin123
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEmail('sales@biomedix.com');
                            setPassword('admin123');
                          }}
                          className="block w-full text-left px-3 py-2 text-sm bg-white border border-slate-200 rounded-md hover:border-green-400 hover:bg-green-50 transition-colors"
                        >
                          <span className="font-medium">Sales:</span> sales@biomedix.com / admin123
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEmail('dr.sharma@cityhospital.com');
                            setPassword('customer123');
                          }}
                          className="block w-full text-left px-3 py-2 text-sm bg-white border border-slate-200 rounded-md hover:border-green-400 hover:bg-green-50 transition-colors"
                        >
                          <span className="font-medium">Dr. Sharma:</span> dr.sharma@cityhospital.com / customer123
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEmail('admin@metromedical.com');
                            setPassword('customer123');
                          }}
                          className="block w-full text-left px-3 py-2 text-sm bg-white border border-slate-200 rounded-md hover:border-green-400 hover:bg-green-50 transition-colors"
                        >
                          <span className="font-medium">Priya Patel:</span> admin@metromedical.com / customer123
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="register" className="mt-0">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">
                      Create Account
                    </h2>
                    <p className="text-slate-500 mt-1">
                      Register as {userType === 'admin' ? 'Administrator' : 'Customer'}
                    </p>
                    {userType === 'admin' && (
                      <p className="text-xs text-blue-600 mt-2">
                        Only @biomedix.com emails allowed
                      </p>
                    )}
                  </div>

                  {(formError || error) && (
                    <Alert variant="destructive" className="mb-4">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{formError || error}</AlertDescription>
                    </Alert>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="reg-name">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <Input
                          id="reg-name"
                          type="text"
                          placeholder="Enter your full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <Input
                          id="reg-email"
                          type="email"
                          placeholder={userType === 'admin' ? 'name@biomedix.com' : 'your@email.com'}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    {userType === 'customer' && (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="reg-company">Company Name</Label>
                          <div className="relative">
                            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <Input
                              id="reg-company"
                              type="text"
                              placeholder="Enter your company name"
                              value={company}
                              onChange={(e) => setCompany(e.target.value)}
                              className="pl-10"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="reg-phone">Phone Number</Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <Input
                              id="reg-phone"
                              type="tel"
                              placeholder="+91 98765 43210"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="pl-10"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="reg-password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <Input
                          id="reg-password"
                          type="password"
                          placeholder="Create a password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                      <p className="text-xs text-slate-500">
                        Min 8 chars, 1 uppercase, 1 number, 1 special char
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-confirm">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <Input
                          id="reg-confirm"
                          type="password"
                          placeholder="Confirm your password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className={cn(
                        'w-full',
                        userType === 'admin' 
                          ? 'bg-blue-600 hover:bg-blue-700' 
                          : 'bg-green-600 hover:bg-green-700'
                      )}
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <span className="flex items-center gap-2">
                          <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                          Creating account...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Create Account
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      )}
                    </Button>
                  </form>
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>

          {/* Back to Home */}
          <div className="mt-8 text-center">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
