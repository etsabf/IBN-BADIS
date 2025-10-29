import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '@/App';
import { Plus, Search, Edit, Trash2, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPaymentStatus, setFilterPaymentStatus] = useState('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    name_ar: '',
    age: '',
    parent_name: '',
    phone: '',
    email: '',
    class_name: '',
    enrollment_date: new Date().toISOString().split('T')[0],
    payment_status: 'paid',
    monthly_fee: ''
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    filterStudents();
  }, [searchTerm, filterPaymentStatus, students]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${API}/students`);
      setStudents(response.data);
    } catch (error) {
      toast.error('فشل في تحميل بيانات الطلاب');
    }
  };

  const filterStudents = () => {
    let filtered = students;
    
    if (searchTerm) {
      filtered = filtered.filter(s => 
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.name_ar.includes(searchTerm) ||
        s.phone.includes(searchTerm)
      );
    }
    
    if (filterPaymentStatus !== 'all') {
      filtered = filtered.filter(s => s.payment_status === filterPaymentStatus);
    }
    
    setFilteredStudents(filtered);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingStudent) {
        await axios.put(`${API}/students/${editingStudent.id}`, formData);
        toast.success('تم تحديث بيانات الطالب بنجاح');
      } else {
        await axios.post(`${API}/students`, formData);
        toast.success('تم إضافة الطالب بنجاح');
      }
      setIsDialogOpen(false);
      resetForm();
      fetchStudents();
    } catch (error) {
      toast.error('فشل في حفظ بيانات الطالب');
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setFormData({
      name: student.name,
      name_ar: student.name_ar,
      age: student.age.toString(),
      parent_name: student.parent_name,
      phone: student.phone,
      email: student.email || '',
      class_name: student.class_name,
      enrollment_date: student.enrollment_date,
      payment_status: student.payment_status,
      monthly_fee: student.monthly_fee.toString()
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الطالب؟')) {
      try {
        await axios.delete(`${API}/students/${id}`);
        toast.success('تم حذف الطالب بنجاح');
        fetchStudents();
      } catch (error) {
        toast.error('فشل في حذف الطالب');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      name_ar: '',
      age: '',
      parent_name: '',
      phone: '',
      email: '',
      class_name: '',
      enrollment_date: new Date().toISOString().split('T')[0],
      payment_status: 'paid',
      monthly_fee: ''
    });
    setEditingStudent(null);
  };

  const getPaymentStatusBadge = (status) => {
    const badges = {
      paid: { label: 'مدفوع', class: 'bg-emerald-100 text-emerald-700' },
      pending: { label: 'قيد المراجعة', class: 'bg-amber-100 text-amber-700' },
      overdue: { label: 'متأخر', class: 'bg-red-100 text-red-700' }
    };
    const badge = badges[status] || badges.pending;
    return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badge.class}`}>{badge.label}</span>;
  };

  return (
    <div className="space-y-6" data-testid="students-page">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold text-emerald-900" style={{ fontFamily: 'Cairo' }}>
          إدارة الطلاب
        </h1>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800" data-testid="add-student-btn">
              <Plus className="ml-2 w-5 h-5" />
              إضافة طالب
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
            <DialogHeader>
              <DialogTitle style={{ fontFamily: 'Cairo' }}>
                {editingStudent ? 'تعديل بيانات طالب' : 'إضافة طالب جديد'}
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
                  <Label>العمر</Label>
                  <Input type="number" required value={formData.age} onChange={(e) => setFormData({...formData, age: e.target.value})} />
                </div>
                <div>
                  <Label>الصف</Label>
                  <Input required value={formData.class_name} onChange={(e) => setFormData({...formData, class_name: e.target.value})} />
                </div>
                <div>
                  <Label>اسم ولي الأمر</Label>
                  <Input required value={formData.parent_name} onChange={(e) => setFormData({...formData, parent_name: e.target.value})} />
                </div>
                <div>
                  <Label>رقم الهاتف</Label>
                  <Input required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div>
                  <Label>البريد الإلكتروني</Label>
                  <Input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div>
                  <Label>تاريخ التسجيل</Label>
                  <Input type="date" required value={formData.enrollment_date} onChange={(e) => setFormData({...formData, enrollment_date: e.target.value})} />
                </div>
                <div>
                  <Label>الرسوم الشهرية (د.ج)</Label>
                  <Input type="number" required value={formData.monthly_fee} onChange={(e) => setFormData({...formData, monthly_fee: e.target.value})} />
                </div>
                <div>
                  <Label>حالة الدفع</Label>
                  <Select value={formData.payment_status} onValueChange={(value) => setFormData({...formData, payment_status: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="paid">مدفوع</SelectItem>
                      <SelectItem value="pending">قيد المراجعة</SelectItem>
                      <SelectItem value="overdue">متأخر</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>إلغاء</Button>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700" data-testid="submit-student-btn">
                  {editingStudent ? 'تحديث' : 'إضافة'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="shadow-lg">
        <CardHeader className="border-b bg-gradient-to-r from-emerald-50 to-amber-50">
          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-3 text-slate-400 w-5 h-5" />
              <Input
                data-testid="search-students-input"
                placeholder="بحث عن طالب..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
            <Select value={filterPaymentStatus} onValueChange={setFilterPaymentStatus}>
              <SelectTrigger className="w-48" data-testid="filter-payment-status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الحالات</SelectItem>
                <SelectItem value="paid">مدفوع</SelectItem>
                <SelectItem value="pending">قيد المراجعة</SelectItem>
                <SelectItem value="overdue">متأخر</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الاسم</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">العمر</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الصف</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">ولي الأمر</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الهاتف</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الرسوم</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">حالة الدفع</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-slate-50 transition-colors" data-testid={`student-row-${student.id}`}>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-slate-900">{student.name_ar}</p>
                        <p className="text-sm text-slate-500">{student.name}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-700">{student.age}</td>
                    <td className="px-6 py-4 text-slate-700">{student.class_name}</td>
                    <td className="px-6 py-4 text-slate-700">{student.parent_name}</td>
                    <td className="px-6 py-4 text-slate-700">{student.phone}</td>
                    <td className="px-6 py-4 text-slate-700">{student.monthly_fee.toLocaleString('ar-DZ')} د.ج</td>
                    <td className="px-6 py-4">{getPaymentStatusBadge(student.payment_status)}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" onClick={() => handleEdit(student)} data-testid={`edit-student-${student.id}`}>
                          <Edit className="w-4 h-4 text-blue-600" />
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => handleDelete(student.id)} data-testid={`delete-student-${student.id}`}>
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredStudents.length === 0 && (
              <div className="text-center py-12">
                <UserPlus className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">لا توجد بيانات للطلاب</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Students;