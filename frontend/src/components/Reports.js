import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { API } from '@/App';
import { FileText, Download, Calendar, Printer, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const Reports = () => {
  const [reportType, setReportType] = useState('students');
  const [reportPeriod, setReportPeriod] = useState('monthly');
  const [reportData, setReportData] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [dateFrom, setDateFrom] = useState(new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0]);
  const [dateTo, setDateTo] = useState(new Date().toISOString().split('T')[0]);
  const printRef = useRef();

  const reportTypes = [
    { value: 'students', label: 'تقرير الطلاب', icon: '📊' },
    { value: 'attendance', label: 'تقرير الحضور', icon: '✅' },
    { value: 'financial', label: 'التقرير المالي', icon: '💰' },
    { value: 'staff', label: 'تقرير الموظفين', icon: '👥' },
    { value: 'contributions', label: 'تقرير التبرعات', icon: '🎁' },
    { value: 'hifz', label: 'تقرير الحفظ', icon: '📖' }
  ];

  const handleGenerateReport = async () => {
    try {
      const reportName = reportTypes.find(r => r.value === reportType)?.label;
      toast.success(`جاري إنشاء ${reportName}...`);
      
      let data = null;
      
      switch(reportType) {
        case 'students':
          const studentsRes = await axios.get(`${API}/students`);
          data = {
            title: 'تقرير الطلاب',
            total: studentsRes.data.length,
            items: studentsRes.data,
            type: 'students'
          };
          break;
        case 'attendance':
          const attendanceRes = await axios.get(`${API}/attendance`);
          data = {
            title: 'تقرير الحضور والغياب',
            total: attendanceRes.data.length,
            items: attendanceRes.data,
            type: 'attendance'
          };
          break;
        case 'financial':
          const transactionsRes = await axios.get(`${API}/financial-transactions`);
          const income = transactionsRes.data.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
          const expenses = transactionsRes.data.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
          data = {
            title: 'التقرير المالي',
            income,
            expenses,
            balance: income - expenses,
            items: transactionsRes.data,
            type: 'financial'
          };
          break;
        case 'staff':
          const staffRes = await axios.get(`${API}/staff`);
          data = {
            title: 'تقرير الموظفين',
            total: staffRes.data.length,
            items: staffRes.data,
            type: 'staff'
          };
          break;
        case 'contributions':
          const contribRes = await axios.get(`${API}/contributions`);
          const totalContrib = contribRes.data.reduce((sum, c) => sum + c.amount, 0);
          data = {
            title: 'تقرير التبرعات',
            total: totalContrib,
            count: contribRes.data.length,
            items: contribRes.data,
            type: 'contributions'
          };
          break;
        case 'hifz':
          const hifzRes = await axios.get(`${API}/hifz-records`);
          data = {
            title: 'تقرير الحفظ والمراجعة',
            total: hifzRes.data.length,
            items: hifzRes.data,
            type: 'hifz'
          };
          break;
      }
      
      setReportData(data);
      setShowPreview(true);
      toast.success('تم إنشاء التقرير بنجاح');
    } catch (error) {
      toast.error('فشل في إنشاء التقرير');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6" data-testid="reports-page">
      <div>
        <h1 className="text-4xl font-bold text-emerald-900 mb-2" style={{ fontFamily: 'Cairo' }}>
          التقارير
        </h1>
        <p className="text-slate-600">إنشاء وتصدير التقارير المختلفة</p>
      </div>

      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-amber-50 border-b">
          <CardTitle style={{ fontFamily: 'Cairo' }}>إعدادات التقرير</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">نوع التقرير</label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger data-testid="report-type-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {reportTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.icon} {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">الفترة الزمنية</label>
              <Select value={reportPeriod} onValueChange={setReportPeriod}>
                <SelectTrigger data-testid="report-period-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">يومي</SelectItem>
                  <SelectItem value="weekly">أسبوعي</SelectItem>
                  <SelectItem value="monthly">شهري</SelectItem>
                  <SelectItem value="yearly">سنوي</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button 
                onClick={handleGenerateReport}
                className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800"
                data-testid="generate-report-btn"
              >
                <Download className="ml-2 w-5 h-5" />
                إنشاء التقرير
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportTypes.map((type) => (
          <Card key={type.value} className="shadow-lg hover:shadow-xl transition-shadow cursor-pointer" onClick={() => setReportType(type.value)}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center text-2xl">
                  {type.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 mb-1" style={{ fontFamily: 'Cairo' }}>{type.label}</h3>
                  <p className="text-xs text-slate-500">انقر للاختيار</p>
                </div>
                <FileText className="w-6 h-6 text-slate-400" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-lg border-l-4 border-l-blue-500">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-900" style={{ fontFamily: 'Cairo' }}>
            <Calendar className="w-5 h-5" />
            ملاحظة هامة
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-slate-700">
            <p>• يتم حفظ التقارير بصيغة PDF لسهولة المشاركة والطباعة</p>
            <p>• جميع التقارير متوافقة مع القوانين الجزائرية</p>
            <p>• يمكن تخصيص التقارير حسب الحاجة</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;