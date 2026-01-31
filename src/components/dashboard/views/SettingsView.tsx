import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { 
  User, 
  Bell, 
  Palette, 
  Lock,
  Save,
} from 'lucide-react';
import type { SecondarySelection } from '@/pages/Dashboard';
import type { User as UserType } from '@/lib/localStorage';

interface SettingsViewProps {
  selection: SecondarySelection;
  user: UserType;
}

export function SettingsView({ selection, user }: SettingsViewProps) {
  const [profile, setProfile] = useState({
    name: user.name,
    email: user.email,
    role: user.role,
  });

  const [notifications, setNotifications] = useState({
    email: true,
    desktop: true,
    mentions: true,
    updates: false,
  });

  const renderContent = () => {
    switch (selection.item) {
      case 'profile':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User size={20} />
                Profile Settings
              </CardTitle>
              <CardDescription>
                Manage your personal information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold">
                  {profile.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </div>
                <Button variant="outline">Change Avatar</Button>
              </div>
              <div className="grid gap-4 max-w-md">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Input
                    id="role"
                    value={profile.role}
                    disabled
                    className="bg-muted"
                  />
                  <p className="text-xs text-muted-foreground">Role cannot be changed here</p>
                </div>
                <Button className="w-fit">
                  <Save size={16} className="mr-2" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      case 'notifications':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell size={20} />
                Notification Preferences
              </CardTitle>
              <CardDescription>
                Control how you receive notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                  </div>
                  <Switch
                    checked={notifications.email}
                    onCheckedChange={(v) => setNotifications({ ...notifications, email: v })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Desktop Notifications</p>
                    <p className="text-sm text-muted-foreground">Show desktop push notifications</p>
                  </div>
                  <Switch
                    checked={notifications.desktop}
                    onCheckedChange={(v) => setNotifications({ ...notifications, desktop: v })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Mentions Only</p>
                    <p className="text-sm text-muted-foreground">Only notify when you're mentioned</p>
                  </div>
                  <Switch
                    checked={notifications.mentions}
                    onCheckedChange={(v) => setNotifications({ ...notifications, mentions: v })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Product Updates</p>
                    <p className="text-sm text-muted-foreground">Receive news about new features</p>
                  </div>
                  <Switch
                    checked={notifications.updates}
                    onCheckedChange={(v) => setNotifications({ ...notifications, updates: v })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 'appearance':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette size={20} />
                Appearance
              </CardTitle>
              <CardDescription>
                Customize the look and feel of the application
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <p className="font-medium mb-3">Theme</p>
                  <div className="flex gap-4">
                    <button className="flex flex-col items-center gap-2 p-4 border rounded-lg hover:border-primary transition-colors">
                      <div className="w-16 h-12 bg-white border rounded flex items-center justify-center">
                        <span className="text-xs">Aa</span>
                      </div>
                      <span className="text-sm">Light</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 p-4 border rounded-lg hover:border-primary transition-colors">
                      <div className="w-16 h-12 bg-gray-900 rounded flex items-center justify-center">
                        <span className="text-xs text-white">Aa</span>
                      </div>
                      <span className="text-sm">Dark</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 p-4 border rounded-lg border-primary bg-primary/5">
                      <div className="w-16 h-12 bg-gradient-to-r from-white to-gray-900 rounded flex items-center justify-center">
                        <span className="text-xs">Aa</span>
                      </div>
                      <span className="text-sm">System</span>
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 'security':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock size={20} />
                Security
              </CardTitle>
              <CardDescription>
                Manage your account security settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4 max-w-md">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input id="current-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input id="confirm-password" type="password" />
                </div>
                <Button>Update Password</Button>
              </div>

              <div className="border-t pt-6">
                <h3 className="font-medium mb-4">Two-Factor Authentication</h3>
                <Button variant="outline">Enable 2FA</Button>
              </div>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account and preferences
        </p>
      </div>

      {renderContent()}
    </div>
  );
}
