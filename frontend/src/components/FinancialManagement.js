import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '@/App';
import { DollarSign, TrendingUp, TrendingDown, Wallet, CreditCard, Receipt, FileText, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

const FinancialManagement = () => {
  const [transactions, setTransactions] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    type: 'income',
    category: '',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    method: 'cash',
    reference: ''
  });

  const incomeCategories = [
    { value: 'tuition', label: 'رسوم الدراسة' },
    { value: 'donations', label: 'تبرعات' },
    { value: 'events', label: 'فعاليات' },
    { value: 'other_income', label: 'دخل آخر' }
  ];

  const expenseCategories = [
    { value: 'salaries', label: 'رواتب' },
    { value: 'utilities', label: 'فواتير' },
    { value: 'supplies', label: 'مستلزمات' },
    { value: 'maintenance', label: 'صيانة' },
    { value: 'other_expense', label: 'مصروف آخر' }
  ];

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await axios.get(`${API}/financial-transactions`);
      setTransactions(response.data || []);
    } catch (error) {
      // Initialize with empty array if endpoint doesn't exist
      setTransactions([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/financial-transactions`, formData);
      toast.success('تم تسجيل العملية المالية بنجاح');
      setIsDialogOpen(false);
      resetForm();
      fetchTransactions();
    } catch (error) {
      toast.error('فشل في تسجيل العملية المالية');
    }
  };

  const resetForm = () => {
    setFormData({
      type: 'income',
      category: '',
      amount: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
      method: 'cash',
      reference: ''
    });
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + (t.amount || 0), 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + (t.amount || 0), 0);
  const balance = totalIncome - totalExpenses;

  return (
    <div className="space-y-6" data-testid="financial-management-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-emerald-900 mb-2" style={{ fontFamily: 'Cairo' }}>
            الشؤون المالية
          </h1>
          <p className="text-slate-600">إدارة شاملة للمداخيل والمصاريف</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-emerald-600 to-emerald-700" data-testid="add-transaction-btn">
              <Plus className="ml-2 w-5 h-5" />
              عملية مالية جديدة
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl" dir="rtl">
            <DialogHeader>
              <DialogTitle style={{ fontFamily: 'Cairo' }}>تسجيل عملية مالية</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>نوع العملية</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({...formData, type: value, category: ''})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="income">إيراد</SelectItem>
                      <SelectItem value="expense">مصروف</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>التصنيف</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر التصنيف" />
                    </SelectTrigger>
                    <SelectContent>
                      {(formData.type === 'income' ? incomeCategories : expenseCategories).map(cat => (
                        <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>المبلغ (د.ج)</Label>
                  <Input type="number" required value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} />
                </div>
                <div>
                  <Label>التاريخ</Label>
                  <Input type="date" required value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
                </div>
                <div>
                  <Label>طريقة الدفع</Label>
                  <Select value={formData.method} onValueChange={(value) => setFormData({...formData, method: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">نقدي</SelectItem>
                      <SelectItem value="bank_transfer">تحويل بنكي</SelectItem>
                      <SelectItem value="check">شيك</SelectItem>
                      <SelectItem value="card">بطاقة</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>رقم المرجع (اختياري)</Label>
                  <Input value={formData.reference} onChange={(e) => setFormData({...formData, reference: e.target.value})} />
                </div>
                <div className="col-span-2">
                  <Label>الوصف</Label>
                  <Textarea required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} rows={3} />
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>إلغاء</Button>
                <Button type="submit" className="bg-emerald-600" data-testid="submit-transaction-btn">حفظ</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-lg border-l-4 border-l-emerald-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">إجمالي الإيرادات</p>
                <p className="text-3xl font-bold text-emerald-700">{totalIncome.toLocaleString('ar-DZ')} د.ج</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-red-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">إجمالي المصاريف</p>
                <p className="text-3xl font-bold text-red-700">{totalExpenses.toLocaleString('ar-DZ')} د.ج</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-blue-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">الرصيد الصافي</p>
                <p className={`text-3xl font-bold ${balance >= 0 ? 'text-blue-700' : 'text-red-700'}`}>
                  {balance.toLocaleString('ar-DZ')} د.ج
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Wallet className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-amber-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">عدد العمليات</p>
                <p className="text-3xl font-bold text-amber-700">{transactions.length}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <Receipt className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-amber-50 border-b">
          <CardTitle style={{ fontFamily: 'Cairo' }}>سجل العمليات المالية</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="w-full justify-start rounded-none border-b p-0">
              <TabsTrigger value="all" className="rounded-none">الكل</TabsTrigger>
              <TabsTrigger value="income" className="rounded-none">الإيرادات</TabsTrigger>
              <TabsTrigger value="expense" className="rounded-none">المصاريف</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="m-0">
              <TransactionTable transactions={transactions} />
            </TabsContent>
            <TabsContent value="income" className="m-0">
              <TransactionTable transactions={transactions.filter(t => t.type === 'income')} />
            </TabsContent>
            <TabsContent value="expense" className="m-0">
              <TransactionTable transactions={transactions.filter(t => t.type === 'expense')} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

const TransactionTable = ({ transactions }) => {
  const getCategoryLabel = (type, category) => {
    const categories = {
      income: {
        tuition: 'رسوم الدراسة',
        donations: 'تبرعات',
        events: 'فعاليات',
        other_income: 'دخل آخر'
      },
      expense: {
        salaries: 'رواتب',
        utilities: 'فواتير',
        supplies: 'مستلزمات',
        maintenance: 'صيانة',
        other_expense: 'مصروف آخر'
      }
    };
    return categories[type]?.[category] || category;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-slate-50 border-b">
          <tr>
            <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">التاريخ</th>
            <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">النوع</th>
            <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">التصنيف</th>
            <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الوصف</th>
            <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">المبلغ</th>
            <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الطريقة</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {transactions.map((transaction, index) => (
            <tr key={transaction.id || index} className="hover:bg-slate-50">
              <td className="px-6 py-4 text-slate-700">{new Date(transaction.date).toLocaleDateString('ar-DZ')}</td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  transaction.type === 'income' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                }`}>
                  {transaction.type === 'income' ? 'إيراد' : 'مصروف'}
                </span>
              </td>
              <td className="px-6 py-4 text-slate-700">{getCategoryLabel(transaction.type, transaction.category)}</td>
              <td className="px-6 py-4 text-slate-700">{transaction.description}</td>
              <td className="px-6 py-4">
                <span className={`font-bold ${
                  transaction.type === 'income' ? 'text-emerald-700' : 'text-red-700'
                }`}>
                  {transaction.type === 'income' ? '+' : '-'}{transaction.amount?.toLocaleString('ar-DZ')} د.ج
                </span>
              </td>
              <td className="px-6 py-4 text-slate-700 text-sm">
                {transaction.method === 'cash' ? 'نقدي' :
                 transaction.method === 'bank_transfer' ? 'تحويل بنكي' :
                 transaction.method === 'check' ? 'شيك' : 'بطاقة'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {transactions.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500">لا توجد عمليات مالية</p>
        </div>
      )}
    </div>
  );
};

export default FinancialManagement;