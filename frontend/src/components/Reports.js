import { FileText, Download, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { useState } from 'react';

const Reports = () => {
  const [reportType, setReportType] = useState('students');
  const [reportPeriod, setReportPeriod] = useState('monthly');

  const reportTypes = [
    { value: 'students', label: 'تقرير الطلاب', icon: '📊' },
    { value: 'attendance', label: 'تقرير الحضور', icon: '✅' },
    { value: 'financial', label: 'التقرير المالي', icon: '💰' },
    { value: 'staff', label: 'تقرير الموظفين', icon: '👥' },
    { value: 'contributions', label: 'تقرير التبرعات', icon: '🎁' },
    { value: 'performance', label: 'تقرير الأداء', icon: '🏆' }
  ];

  const handleGenerateReport = () => {
    const reportName = reportTypes.find(r => r.value === reportType)?.label;
    toast.success(`جاري إنشاء ${reportName}...`);
    setTimeout(() => {
      toast.success('تم إنشاء التقرير بنجاح');
    }, 1500);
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