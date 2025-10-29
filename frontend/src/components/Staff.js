import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '@/App';
import { Plus, Edit, Trash2, UserCog } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const Staff = () => {
  const [staff, setStaff] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    name_ar: '',
    role: 'teacher',
    phone: '',
    email: '',
    hire_date: new Date().toISOString().split('T')[0],
    salary: '',
    subjects: []
  });

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      const response = await axios.get(`${API}/staff`);
      setStaff(response.data);
    } catch (error) {
      toast.error('فشل في تحميل بيانات الموظفين');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingStaff) {
        await axios.put(`${API}/staff/${editingStaff.id}`, formData);
        toast.success('تم تحديث بيانات الموظف بنجاح');
      } else {
        await axios.post(`${API}/staff`, formData);
        toast.success('تم إضافة الموظف بنجاح');
      }
      setIsDialogOpen(false);
      resetForm();
      fetchStaff();
    } catch (error) {
      toast.error('فشل في حفظ بيانات الموظف');
    }
  };

  const handleEdit = (staffMember) => {
    setEditingStaff(staffMember);
    setFormData({
      name: staffMember.name,
      name_ar: staffMember.name_ar,
      role: staffMember.role,
      phone: staffMember.phone,
      email: staffMember.email,
      hire_date: staffMember.hire_date,
      salary: staffMember.salary.toString(),
      subjects: staffMember.subjects || []
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الموظف؟')) {
      try {
        await axios.delete(`${API}/staff/${id}`);
        toast.success('تم حذف الموظف بنجاح');
        fetchStaff();
      } catch (error) {
        toast.error('فشل في حذف الموظف');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      name_ar: '',
      role: 'teacher',
      phone: '',
      email: '',
      hire_date: new Date().toISOString().split('T')[0],
      salary: '',
      subjects: []
    });
    setEditingStaff(null);
  };

  const getRoleBadge = (role) => {
    const badges = {
      teacher: { label: 'معلم', class: 'bg-emerald-100 text-emerald-700' },
      admin: { label: 'إداري', class: 'bg-amber-100 text-amber-700' },
      assistant: { label: 'مساعد', class: 'bg-blue-100 text-blue-700' }
    };
    const badge = badges[role] || badges.teacher;
    return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badge.class}`}>{badge.label}</span>;
  };

  return (
    <div className="space-y-6" data-testid="staff-page">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold text-emerald-900" style={{ fontFamily: 'Cairo' }}>
          إدارة الموظفين
        </h1>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800" data-testid="add-staff-btn">
              <Plus className="ml-2 w-5 h-5" />
              إضافة موظف
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl" dir="rtl">
            <DialogHeader>
              <DialogTitle style={{ fontFamily: 'Cairo' }}>
                {editingStaff ? 'تعديل بيانات موظف' : 'إضافة موظف جديد'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>الاسم (عربي)</Label>
                  <Input required value={formData.name_ar} onChange={(e) => setFormData({...formData, name_ar: e.target.value})} />
                </div>
                <div>
                  <Label>الاسم (لاتيني)</Label>
                  <Input required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <Label>الوظيفة</Label>
                  <Select value={formData.role} onValueChange={(value) => setFormData({...formData, role: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="teacher">معلم</SelectItem>
                      <SelectItem value="admin">إداري</SelectItem>
                      <SelectItem value="assistant">مساعد</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>رقم الهاتف</Label>
                  <Input required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div>
                  <Label>البريد الإلكتروني</Label>
                  <Input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div>
                  <Label>تاريخ التوظيف</Label>
                  <Input type="date" required value={formData.hire_date} onChange={(e) => setFormData({...formData, hire_date: e.target.value})} />
                </div>
                <div className="col-span-2">
                  <Label>الراتب الشهري (د.ج)</Label>
                  <Input type="number" required value={formData.salary} onChange={(e) => setFormData({...formData, salary: e.target.value})} />
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>إلغاء</Button>
                <Button type="submit" className="bg-amber-600 hover:bg-amber-700" data-testid="submit-staff-btn">
                  {editingStaff ? 'تحديث' : 'إضافة'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staff.map((member) => (
          <Card key={member.id} className="shadow-lg hover:shadow-xl transition-shadow" data-testid={`staff-card-${member.id}`}>
            <CardHeader className="border-b bg-gradient-to-r from-amber-50 to-emerald-50">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {member.name_ar?.charAt(0) || 'م'}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{member.name_ar}</h3>
                    <p className="text-sm text-slate-600">{member.name}</p>
                  </div>
                </div>
                {getRoleBadge(member.role)}
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">رقم الهاتف:</span>
                  <span className="font-semibold text-slate-900">{member.phone}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">البريد:</span>
                  <span className="text-sm text-slate-900">{member.email}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">الراتب:</span>
                  <span className="font-bold text-emerald-700">{member.salary.toLocaleString('ar-DZ')} د.ج</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t">
                  <span className="text-xs text-slate-500">تاريخ التوظيف:</span>
                  <span className="text-xs text-slate-700">{new Date(member.hire_date).toLocaleDateString('ar-DZ')}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t">
                <Button size="sm" variant="outline" className="flex-1" onClick={() => handleEdit(member)} data-testid={`edit-staff-${member.id}`}>
                  <Edit className="ml-2 w-4 h-4" />
                  تعديل
                </Button>
                <Button size="sm" variant="outline" className="flex-1 text-red-600 hover:text-red-700" onClick={() => handleDelete(member.id)} data-testid={`delete-staff-${member.id}`}>
                  <Trash2 className="ml-2 w-4 h-4" />
                  حذف
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {staff.length === 0 && (
        <Card className="shadow-lg">
          <CardContent className="text-center py-12">
            <UserCog className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">لا توجد بيانات للموظفين</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Staff;