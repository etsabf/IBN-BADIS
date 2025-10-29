import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '@/App';
import { CreditCard, Plus, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const Contributions = () => {
  const [contributions, setContributions] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    donor_name: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    purpose: '',
    method: 'cash'
  });

  useEffect(() => {
    fetchContributions();
  }, []);

  const fetchContributions = async () => {
    try {
      const response = await axios.get(`${API}/contributions`);
      setContributions(response.data);
    } catch (error) {
      toast.error('فشل في تحميل بيانات التبرعات');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/contributions`, formData);
      toast.success('تم تسجيل التبرع بنجاح');
      setIsDialogOpen(false);
      resetForm();
      fetchContributions();
    } catch (error) {
      toast.error('فشل في تسجيل التبرع');
    }
  };

  const resetForm = () => {
    setFormData({
      donor_name: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      purpose: '',
      method: 'cash'
    });
  };

  const totalContributions = contributions.reduce((sum, c) => sum + c.amount, 0);

  return (
    <div className="space-y-6" data-testid="contributions-page">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold text-emerald-900" style={{ fontFamily: 'Cairo' }}>
          التبرعات
        </h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-amber-600 to-amber-700" data-testid="add-contribution-btn">
              <Plus className="ml-2 w-5 h-5" />
              تسجيل تبرع
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-xl" dir="rtl">
            <DialogHeader>
              <DialogTitle style={{ fontFamily: 'Cairo' }}>تسجيل تبرع جديد</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-4">
                <div>
                  <Label>اسم المتبرع</Label>
                  <Input required value={formData.donor_name} onChange={(e) => setFormData({...formData, donor_name: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>المبلغ (د.ج)</Label>
                    <Input type="number" required value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} />
                  </div>
                  <div>
                    <Label>التاريخ</Label>
                    <Input type="date" required value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
                  </div>
                  <div className="col-span-2">
                    <Label>الغرض</Label>
                    <Input required value={formData.purpose} onChange={(e) => setFormData({...formData, purpose: e.target.value})} placeholder="مثل: دعم الطلاب, صيانة المرافق..." />
                  </div>
                  <div className="col-span-2">
                    <Label>طريقة التبرع</Label>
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
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>إلغاء</Button>
                <Button type="submit" className="bg-amber-600" data-testid="submit-contribution-btn">حفظ</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="shadow-lg border-l-4 border-l-amber-500">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-2">إجمالي التبرعات</p>
              <p className="text-4xl font-bold text-amber-700">{totalContributions.toLocaleString('ar-DZ')} د.ج</p>
              <p className="text-sm text-slate-500 mt-2">عدد التبرعات: {contributions.length}</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-amber-50 to-emerald-50 border-b">
          <CardTitle style={{ fontFamily: 'Cairo' }}>سجل التبرعات</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">المتبرع</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">المبلغ</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">التاريخ</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الغرض</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الطريقة</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {contributions.map((contribution) => (
                  <tr key={contribution.id} className="hover:bg-slate-50" data-testid={`contribution-row-${contribution.id}`}>
                    <td className="px-6 py-4 font-semibold text-slate-900">{contribution.donor_name}</td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-amber-700">{contribution.amount.toLocaleString('ar-DZ')} د.ج</span>
                    </td>
                    <td className="px-6 py-4 text-slate-700">{new Date(contribution.date).toLocaleDateString('ar-DZ')}</td>
                    <td className="px-6 py-4 text-slate-700">{contribution.purpose}</td>
                    <td className="px-6 py-4 text-slate-700">
                      {contribution.method === 'cash' ? 'نقدي' : contribution.method === 'transfer' ? 'تحويل' : 'شيك'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {contributions.length === 0 && (
              <div className="text-center py-12">
                <CreditCard className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">لا توجد تبرعات</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Contributions;