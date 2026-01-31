import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useAuth } from '@/hooks/useAuth';
import { ArrowLeft, Mail, Lock, User, Shield, Briefcase, Users, UserCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { UserRole } from '@/types/roles';
import { roleLabels, roleDescriptions } from '@/types/roles';
import { addUserToList } from '@/lib/localStorage';

const roleIcons: Record<UserRole, React.ElementType> = {
  admin: Shield,
  lawyer: Briefcase,
  paralegal: Users,
  client: UserCircle,
};

export default function Login() {
  const [searchParams] = useSearchParams();
  const isSignup = searchParams.get('signup') === 'true';
  
  const [isSignupMode, setIsSignupMode] = useState(isSignup);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('lawyer');
  const [error, setError] = useState('');
  
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all required fields');
      return;
    }

    if (isSignupMode && !name) {
      setError('Please enter your name');
      return;
    }

    const success = login(email, password, name, isSignupMode ? selectedRole : undefined);
    if (success) {
      // Add user to the team members list for lookup
      const newUser = {
        id: 'user_' + Date.now().toString(36),
        email,
        name: name || email.split('@')[0],
        role: isSignupMode ? selectedRole : 'lawyer' as UserRole,
      };
      addUserToList(newUser);
      navigate('/dashboard');
    } else {
      setError('Login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Back link */}
        <Link 
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft size={18} />
          Back to home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="border-0 shadow-xl">
            <CardHeader className="text-center pb-2">
              {/* Logo */}
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-gradient-emerald rounded-xl flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-2xl">L</span>
                </div>
              </div>
              <CardTitle className="font-outfit text-2xl">
                {isSignupMode ? 'Create your account' : 'Welcome back'}
              </CardTitle>
              <CardDescription>
                {isSignupMode 
                  ? 'Select your role and start your journey'
                  : 'Sign in to your LawFirm account'
                }
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {isSignupMode && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                        <Input
                          id="name"
                          type="text"
                          placeholder="John Smith"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    {/* Role Selection */}
                    <div className="space-y-3">
                      <Label>Select Your Role</Label>
                      <RadioGroup 
                        value={selectedRole} 
                        onValueChange={(v) => setSelectedRole(v as UserRole)}
                        className="grid grid-cols-2 gap-3"
                      >
                        {(Object.keys(roleLabels) as UserRole[]).map((role) => {
                          const IconComponent = roleIcons[role];
                          return (
                            <div key={role}>
                              <RadioGroupItem
                                value={role}
                                id={role}
                                className="peer sr-only"
                              />
                              <Label
                                htmlFor={role}
                                className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all"
                              >
                                <IconComponent className="mb-2 h-6 w-6" />
                                <span className="text-sm font-medium">{roleLabels[role]}</span>
                              </Label>
                            </div>
                          );
                        })}
                      </RadioGroup>
                      <p className="text-xs text-muted-foreground text-center mt-2">
                        {roleDescriptions[selectedRole]}
                      </p>
                    </div>
                  </>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@lawfirm.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-sm text-destructive">{error}</p>
                )}

                <Button type="submit" className="w-full bg-gradient-emerald hover:opacity-90" size="lg">
                  {isSignupMode ? 'Create Account' : 'Sign In'}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-muted-foreground">
                  {isSignupMode ? 'Already have an account?' : "Don't have an account?"}{' '}
                  <button
                    type="button"
                    onClick={() => setIsSignupMode(!isSignupMode)}
                    className="text-primary hover:underline font-medium"
                  >
                    {isSignupMode ? 'Sign in' : 'Sign up'}
                  </button>
                </p>
              </div>

              {/* Demo accounts */}
              {!isSignupMode && (
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground text-center mb-2">Quick Demo Login</p>
                  <div className="grid grid-cols-2 gap-2">
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        setEmail('admin@lawfirm.com');
                        setPassword('demo');
                      }}
                    >
                      <Shield size={14} className="mr-1" /> Admin
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        setEmail('lawyer@lawfirm.com');
                        setPassword('demo');
                      }}
                    >
                      <Briefcase size={14} className="mr-1" /> Lawyer
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        setEmail('paralegal@lawfirm.com');
                        setPassword('demo');
                      }}
                    >
                      <Users size={14} className="mr-1" /> Paralegal
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        setEmail('client@email.com');
                        setPassword('demo');
                      }}
                    >
                      <UserCircle size={14} className="mr-1" /> Client
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          By continuing, you agree to our{' '}
          <a href="#" className="text-primary hover:underline">Terms of Service</a>
          {' '}and{' '}
          <a href="#" className="text-primary hover:underline">Privacy Policy</a>
        </p>
      </div>
    </div>
  );
}
