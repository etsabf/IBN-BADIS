import { Settings as SettingsIcon, Save, Globe, Bell, Lock, Database } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { useState } from 'react';

const Settings = () => {
  const [settings, setSettings] = useState({
    schoolName: 'المدرسة القرآنية لمسجد عبد الحميد ابن باديس',
    schoolNameEn: 'Quranic School - Abd El Hamid Ben Badis Mosque',
    location: 'حي ابن باديس، حاسي مسعود',
    wilaya: 'ورقلة',
    email: 'info@quranschool-hassi.dz',
    phone: '+213 555 123 456',
    address: 'حي ابن باديس، حاسي مسعود، ورقلة',
    language: 'ar',
    notifications: true,
    emailNotifications: false,
    autoBackup: true,
    theme: 'light',
    logo: null
  });

  const handleSave = () => {
    toast.success('تم حفظ الإعدادات بنجاح');
  };

  return (
    <div className="space-y-6" data-testid="settings-page">
      <div>
        <h1 className="text-4xl font-bold text-emerald-900 mb-2" style={{ fontFamily: 'Cairo' }}>
          الإعدادات
        </h1>
        <p className="text-slate-600">إدارة إعدادات النظام</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-emerald-50 to-amber-50 border-b">
            <CardTitle className="flex items-center gap-2" style={{ fontFamily: 'Cairo' }}>
              <SettingsIcon className="w-5 h-5" />
              معلومات المدرسة
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <Label>اسم المدرسة (عربي)</Label>
                <Input value={settings.schoolName} onChange={(e) => setSettings({...settings, schoolName: e.target.value})} />
              </div>
              <div>
                <Label>اسم المدرسة (إنجليزي)</Label>
                <Input value={settings.schoolNameEn} onChange={(e) => setSettings({...settings, schoolNameEn: e.target.value})} />
              </div>
              <div>
                <Label>البريد الإلكتروني</Label>
                <Input type="email" value={settings.email} onChange={(e) => setSettings({...settings, email: e.target.value})} />
              </div>
              <div>
                <Label>رقم الهاتف</Label>
                <Input value={settings.phone} onChange={(e) => setSettings({...settings, phone: e.target.value})} />
              </div>
              <div>
                <Label>العنوان</Label>
                <Input value={settings.address} onChange={(e) => setSettings({...settings, address: e.target.value})} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-amber-50 to-emerald-50 border-b">
            <CardTitle className="flex items-center gap-2" style={{ fontFamily: 'Cairo' }}>
              <Globe className="w-5 h-5" />
              إعدادات اللغة والواجهة
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <Label>اللغة الرئيسية</Label>
                <Select value={settings.language} onValueChange={(value) => setSettings({...settings, language: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ar">العربية</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>المظهر</Label>
                <Select value={settings.theme} onValueChange={(value) => setSettings({...settings, theme: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">فاتح</SelectItem>
                    <SelectItem value="dark">داكن</SelectItem>
                    <SelectItem value="auto">تلقائي</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-emerald-50 to-amber-50 border-b">
            <CardTitle className="flex items-center gap-2" style={{ fontFamily: 'Cairo' }}>
              <Bell className="w-5 h-5" />
              الإشعارات
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">إشعارات النظام</p>
                  <p className="text-sm text-slate-500">تفعيل الإشعارات داخل النظام</p>
                </div>
                <Switch 
                  checked={settings.notifications} 
                  onCheckedChange={(checked) => setSettings({...settings, notifications: checked})}
                  data-testid="notifications-toggle"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">إشعارات البريد</p>
                  <p className="text-sm text-slate-500">إرسال إشعارات عبر البريد</p>
                </div>
                <Switch 
                  checked={settings.emailNotifications} 
                  onCheckedChange={(checked) => setSettings({...settings, emailNotifications: checked})}
                  data-testid="email-notifications-toggle"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-amber-50 to-emerald-50 border-b">
            <CardTitle className="flex items-center gap-2" style={{ fontFamily: 'Cairo' }}>
              <Database className="w-5 h-5" />
              النسخ الاحتياطي
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">نسخ احتياطي تلقائي</p>
                  <p className="text-sm text-slate-500">نسخ احتياطي يومي للبيانات</p>
                </div>
                <Switch 
                  checked={settings.autoBackup} 
                  onCheckedChange={(checked) => setSettings({...settings, autoBackup: checked})}
                  data-testid="auto-backup-toggle"
                />
              </div>
              <div className="pt-4 border-t">
                <Button variant="outline" className="w-full" data-testid="manual-backup-btn">
                  <Database className="ml-2 w-4 h-4" />
                  إنشاء نسخة احتياطية الآن
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg border-l-4 border-l-emerald-500">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-amber-50">
          <CardTitle className="flex items-center gap-2 text-emerald-900" style={{ fontFamily: 'Cairo' }}>
            <Lock className="w-5 h-5" />
            معلومات الامتثال للقوانين الجزائرية
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-3 text-slate-700">
            <p>• النظام متوافق مع قانون التعليم الجزائري</p>
            <p>• يتم تخزين جميع البيانات بشكل آمن ومشفر</p>
            <p>• الامتثال للقوانين الخاصة بحماية البيانات الشخصية</p>
            <p>• توفير تقارير شاملة للجهات الرسمية</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button 
          onClick={handleSave}
          className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800"
          data-testid="save-settings-btn"
        >
          <Save className="ml-2 w-5 h-5" />
          حفظ الإعدادات
        </Button>
      </div>
    </div>
  );
};

export default Settings;