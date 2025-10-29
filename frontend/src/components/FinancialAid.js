import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '@/App';
import { Heart, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const FinancialAid = () => {
  const [aids, setAids] = useState([]);
  const [students, setStudents] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    student_id: '',
    student_name: '',
    amount: '',
    type: 'partial',
    status: 'pending',
    notes: ''
  });

  useEffect(() => {
    fetchAids();
    fetchStudents();
  }, []);

  const fetchAids = async () => {
    try {
      const response = await axios.get(`${API}/financial-aid`);
      setAids(response.data);
    } catch (error) {
      toast.error('فشل في تحميل بيانات المساعدات');
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${API}/students`);
      setStudents(response.data);
    } catch (error) {
      toast.error('فشل في تحميل بيانات الطلاب');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/financial-aid`, formData);
      toast.success('تم تسجيل المساعدة بنجاح');
      setIsDialogOpen(false);
      resetForm();
      fetchAids();
    } catch (error) {
      toast.error('فشل في تسجيل المساعدة');
    }
  };

  const resetForm = () => {
    setFormData({
      student_id: '',
      student_name: '',
      amount: '',
      type: 'partial',
      status: 'pending',
      notes: ''
    });
  };

  const handleStudentSelect = (studentId) => {
    const student = students.find(s => s.id === studentId);
    if (student) {
      setFormData({
        ...formData,
        student_id: studentId,
        student_name: student.name_ar || student.name
      });
    }
  };

  const getTypeBadge = (type) => {
    const badges = {
      full_scholarship: { label: 'منحة كاملة', class: 'bg-emerald-100 text-emerald-700' },
      partial: { label: 'مساعدة جزئية', class: 'bg-blue-100 text-blue-700' },
      discount: { label: 'خصم', class: 'bg-amber-100 text-amber-700' }
    };
    return badges[type] || badges.partial;
  };

  const getStatusBadge = (status) => {
    const badges = {
      approved: { label: 'موافق عليه', class: 'bg-emerald-100 text-emerald-700' },
      pending: { label: 'قيد المراجعة', class: 'bg-amber-100 text-amber-700' },
      rejected: { label: 'مرفوض', class: 'bg-red-100 text-red-700' }
    };
    return badges[status] || badges.pending;
  };

  return (
    <div className="space-y-6" data-testid="financial-aid-page">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold text-emerald-900" style={{ fontFamily: 'Cairo' }}>
          المساعدات المالية
        </h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-emerald-600 to-emerald-700" data-testid="add-aid-btn">
              <Plus className="ml-2 w-5 h-5" />
              إضافة مساعدة
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-xl" dir="rtl">
            <DialogHeader>
              <DialogTitle style={{ fontFamily: 'Cairo' }}>طلب مساعدة مالية</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-4">
                <div>
                  <Label>الطالب</Label>
                  <Select value={formData.student_id} onValueChange={handleStudentSelect}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر طالب" />
                    </SelectTrigger>
                    <SelectContent>
                      {students.map(student => (
                        <SelectItem key={student.id} value={student.id}>
                          {student.name_ar || student.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>المبلغ (د.ج)</Label>
                    <Input type="number" required value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} />
                  </div>
                  <div>
                    <Label>نوع المساعدة</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData({...formData, type: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full_scholarship">منحة كاملة</SelectItem>
                        <SelectItem value="partial">مساعدة جزئية</SelectItem>
                        <SelectItem value="discount">خصم</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-2">
                    <Label>الحالة</Label>
                    <Select value={formData.status} onValueChange={(value) => setFormData({...formData, status: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="approved">موافق عليه</SelectItem>
                        <SelectItem value="pending">قيد المراجعة</SelectItem>
                        <SelectItem value="rejected">مرفوض</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-2">
                    <Label>ملاحظات</Label>
                    <Textarea value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} rows={3} />
                  </div>
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>إلغاء</Button>
                <Button type="submit" className="bg-emerald-600" data-testid="submit-aid-btn">حفظ</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {aids.map((aid) => {
          const typeBadge = getTypeBadge(aid.type);
          const statusBadge = getStatusBadge(aid.status);
          return (
            <Card key={aid.id} className="shadow-lg" data-testid={`aid-card-${aid.id}`}>
              <CardHeader className="border-b bg-gradient-to-r from-emerald-50 to-amber-50">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{aid.student_name}</h3>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">المبلغ:</span>
                    <span className="font-bold text-emerald-700">{aid.amount.toLocaleString('ar-DZ')} د.ج</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">النوع:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${typeBadge.class}`}>
                      {typeBadge.label}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-600">الحالة:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusBadge.class}`}>
                      {statusBadge.label}
                    </span>
                  </div>
                  {aid.notes && (
                    <div className="pt-2 border-t">
                      <p className="text-xs text-slate-600">{aid.notes}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {aids.length === 0 && (
        <Card className="shadow-lg">
          <CardContent className="text-center py-12">
            <Heart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">لا توجد مساعدات مالية</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default FinancialAid;