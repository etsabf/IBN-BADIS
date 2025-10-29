import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '@/App';
import { DollarSign, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [students, setStudents] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    student_id: '',
    student_name: '',
    amount: '',
    month: new Date().toISOString().slice(0, 7),
    payment_date: new Date().toISOString().split('T')[0],
    status: 'paid',
    method: 'cash'
  });

  useEffect(() => {
    fetchPayments();
    fetchStudents();
  }, []);

  const fetchPayments = async () => {
    try {
      const response = await axios.get(`${API}/payments`);
      setPayments(response.data);
    } catch (error) {
      toast.error('فشل في تحميل بيانات المدفوعات');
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
      await axios.post(`${API}/payments`, formData);
      toast.success('تم تسجيل الدفعة بنجاح');
      setIsDialogOpen(false);
      resetForm();
      fetchPayments();
    } catch (error) {
      toast.error('فشل في تسجيل الدفعة');
    }
  };

  const resetForm = () => {
    setFormData({
      student_id: '',
      student_name: '',
      amount: '',
      month: new Date().toISOString().slice(0, 7),
      payment_date: new Date().toISOString().split('T')[0],
      status: 'paid',
      method: 'cash'
    });
  };

  const handleStudentSelect = (studentId) => {
    const student = students.find(s => s.id === studentId);
    if (student) {
      setFormData({
        ...formData,
        student_id: studentId,
        student_name: student.name_ar || student.name,
        amount: student.monthly_fee.toString()
      });
    }
  };

  const totalPaid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  const totalPending = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6" data-testid="payments-page">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold text-emerald-900" style={{ fontFamily: 'Cairo' }}>
          نظام الرواتب
        </h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-emerald-600 to-emerald-700" data-testid="add-payment-btn">
              <Plus className="ml-2 w-5 h-5" />
              تسجيل دفعة
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-xl" dir="rtl">
            <DialogHeader>
              <DialogTitle style={{ fontFamily: 'Cairo' }}>تسجيل دفعة جديدة</DialogTitle>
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
                    <Label>الشهر</Label>
                    <Input type="month" required value={formData.month} onChange={(e) => setFormData({...formData, month: e.target.value})} />
                  </div>
                  <div>
                    <Label>تاريخ الدفع</Label>
                    <Input type="date" required value={formData.payment_date} onChange={(e) => setFormData({...formData, payment_date: e.target.value})} />
                  </div>
                  <div>
                    <Label>طريقة الدفع</Label>
                    <Select value={formData.method} onValueChange={(value) => setFormData({...formData, method: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">نقدي</SelectItem>
                        <SelectItem value="transfer">تحويل بنكي</SelectItem>
                        <SelectItem value="check">شيك</SelectItem>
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
                        <SelectItem value="paid">مدفوع</SelectItem>
                        <SelectItem value="pending">قيد المراجعة</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>إلغاء</Button>
                <Button type="submit" className="bg-emerald-600" data-testid="submit-payment-btn">حفظ</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-lg border-l-4 border-l-emerald-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">إجمالي المدفوعات</p>
                <p className="text-3xl font-bold text-emerald-700">{totalPaid.toLocaleString('ar-DZ')} د.ج</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-amber-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">المدفوعات المعلقة</p>
                <p className="text-3xl font-bold text-amber-700">{totalPending.toLocaleString('ar-DZ')} د.ج</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-amber-50 border-b">
          <CardTitle style={{ fontFamily: 'Cairo' }}>سجل المدفوعات</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الطالب</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">المبلغ</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الشهر</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">تاريخ الدفع</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الطريقة</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-slate-50" data-testid={`payment-row-${payment.id}`}>
                    <td className="px-6 py-4 font-semibold text-slate-900">{payment.student_name}</td>
                    <td className="px-6 py-4 text-slate-700">{payment.amount.toLocaleString('ar-DZ')} د.ج</td>
                    <td className="px-6 py-4 text-slate-700">{payment.month}</td>
                    <td className="px-6 py-4 text-slate-700">{new Date(payment.payment_date).toLocaleDateString('ar-DZ')}</td>
                    <td className="px-6 py-4 text-slate-700">
                      {payment.method === 'cash' ? 'نقدي' : payment.method === 'transfer' ? 'تحويل' : 'شيك'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        payment.status === 'paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {payment.status === 'paid' ? 'مدفوع' : 'قيد المراجعة'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {payments.length === 0 && (
              <div className="text-center py-12">
                <DollarSign className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">لا توجد مدفوعات</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Payments;