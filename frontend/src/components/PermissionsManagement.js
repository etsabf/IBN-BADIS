import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '@/App';
import { Shield, Users, Lock, Key, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const PermissionsManagement = () => {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([
    { id: 'admin', name: 'مشرف', permissions: ['all'] },
    { id: 'teacher', name: 'معلم', permissions: ['view_students', 'manage_hifz', 'view_reports'] },
    { id: 'parent', name: 'ولي أمر', permissions: ['view_own_student', 'view_reports'] },
    { id: 'accountant', name: 'محاسب', permissions: ['manage_finances', 'view_reports'] }
  ]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const permissions = [
    { id: 'view_students', name: 'عرض الطلاب', category: 'students' },
    { id: 'manage_students', name: 'إدارة الطلاب', category: 'students' },
    { id: 'view_staff', name: 'عرض الموظفين', category: 'staff' },
    { id: 'manage_staff', name: 'إدارة الموظفين', category: 'staff' },
    { id: 'view_hifz', name: 'عرض الحفظ', category: 'hifz' },
    { id: 'manage_hifz', name: 'إدارة الحفظ', category: 'hifz' },
    { id: 'view_finances', name: 'عرض المالية', category: 'finance' },
    { id: 'manage_finances', name: 'إدارة المالية', category: 'finance' },
    { id: 'view_reports', name: 'عرض التقارير', category: 'reports' },
    { id: 'generate_reports', name: 'إنشاء التقارير', category: 'reports' },
    { id: 'manage_settings', name: 'إدارة الإعدادات', category: 'settings' },
    { id: 'manage_permissions', name: 'إدارة الصلاحيات', category: 'settings' }
  ];

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const staffResponse = await axios.get(`${API}/staff`);
      setUsers(staffResponse.data.map(s => ({
        ...s,
        role: s.role || 'teacher',
        permissions: []
      })));
    } catch (error) {
      toast.error('فشل في تحميل المستخدمين');
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      const rolePermissions = roles.find(r => r.id === newRole)?.permissions || [];
      toast.success(`تم تغيير الصلاحية إلى ${roles.find(r => r.id === newRole)?.name}`);
      // Update user role in database
    } catch (error) {
      toast.error('فشل في تحديث الصلاحية');
    }
  };

  return (
    <div className="space-y-6" data-testid="permissions-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-emerald-900 mb-2" style={{ fontFamily: 'Cairo' }}>
            إدارة الصلاحيات
          </h1>
          <p className="text-slate-600">تحكم في صلاحيات المستخدمين والأدوار</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {roles.map(role => (
          <Card key={role.id} className="shadow-lg border-l-4 border-l-emerald-500">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{role.name}</h3>
                  <p className="text-xs text-slate-500">
                    {users.filter(u => u.role === role.id).length} مستخدم
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-amber-50 border-b">
          <CardTitle className="flex items-center gap-2" style={{ fontFamily: 'Cairo' }}>
            <Users className="w-5 h-5" />
            المستخدمون والصلاحيات
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">المستخدم</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الدور الحالي</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">البريد الإلكتروني</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الحالة</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {users.map(user => {
                  const userRole = roles.find(r => r.id === user.role);
                  return (
                    <tr key={user.id} className="hover:bg-slate-50" data-testid={`user-row-${user.id}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {user.name_ar?.charAt(0) || 'م'}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">{user.name_ar}</p>
                            <p className="text-xs text-slate-500">{user.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold">
                          {userRole?.name || 'غير محدد'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-700">{user.email}</td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold flex items-center gap-1 w-fit">
                          <CheckCircle className="w-3 h-3" />
                          نشط
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Select 
                          value={user.role} 
                          onValueChange={(newRole) => handleRoleChange(user.id, newRole)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {roles.map(role => (
                              <SelectItem key={role.id} value={role.id}>
                                {role.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {users.length === 0 && (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">لا يوجد مستخدمون</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-amber-50 border-b">
          <CardTitle className="flex items-center gap-2" style={{ fontFamily: 'Cairo' }}>
            <Key className="w-5 h-5" />
            الصلاحيات المتاحة
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {['students', 'staff', 'hifz', 'finance', 'reports', 'settings'].map(category => (
              <div key={category} className="space-y-3">
                <h3 className="font-bold text-slate-900 text-sm mb-3 pb-2 border-b">
                  {category === 'students' ? 'الطلاب' :
                   category === 'staff' ? 'الموظفين' :
                   category === 'hifz' ? 'الحفظ' :
                   category === 'finance' ? 'المالية' :
                   category === 'reports' ? 'التقارير' : 'الإعدادات'}
                </h3>
                {permissions.filter(p => p.category === category).map(permission => (
                  <div key={permission.id} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                    <span className="text-sm text-slate-700">{permission.name}</span>
                    <Lock className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PermissionsManagement;