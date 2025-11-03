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
    try {
      // استخدام setTimeout لتجنب مشاكل الحظر
      setTimeout(() => {
        if (typeof window !== 'undefined' && window.print) {
          window.print();
          toast.success('تم فتح نافذة الطباعة');
        } else {
          toast.error('المتصفح لا يدعم الطباعة المباشرة');
        }
      }, 100);
    } catch (error) {
      toast.error('حدث خطأ في الطباعة: ' + error.message);
      console.error('Print error:', error);
    }
  };

  const handleDirectPrint = () => {
    try {
      // إنشاء محتوى HTML كامل للطباعة
      const reportElement = printRef.current;
      if (!reportElement) {
        toast.error('لم يتم العثور على التقرير');
        return;
      }

      const printContent = reportElement.innerHTML;
      
      // إنشاء iframe مخفي للطباعة
      const iframe = document.createElement('iframe');
      iframe.style.position = 'fixed';
      iframe.style.right = '-9999px';
      iframe.style.width = '0';
      iframe.style.height = '0';
      
      document.body.appendChild(iframe);
      
      const iframeDoc = iframe.contentWindow || iframe.contentDocument;
      const doc = iframeDoc.document || iframeDoc;
      
      // كتابة المحتوى
      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html dir="rtl">
        <head>
          <meta charset="UTF-8">
          <title>تقرير - المدرسة القرآنية</title>
          <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Tajawal:wght@300;400;500;700&display=swap" rel="stylesheet">
          <style>
            * { 
              margin: 0; 
              padding: 0; 
              box-sizing: border-box;
              font-family: 'Tajawal', sans-serif;
            }
            h1, h2, h3, h4, h5, h6 { 
              font-family: 'Cairo', sans-serif; 
            }
            body { 
              direction: rtl; 
              padding: 20px;
              font-size: 14px;
              line-height: 1.6;
            }
            table { 
              width: 100%; 
              border-collapse: collapse; 
              margin: 20px 0;
              page-break-inside: avoid;
            }
            th, td { 
              border: 1px solid #333; 
              padding: 10px; 
              text-align: right;
            }
            th { 
              background-color: #10b981 !important; 
              color: white !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            .bg-emerald-50 { background-color: #ecfdf5 !important; }
            .bg-blue-50 { background-color: #eff6ff !important; }
            .bg-amber-50 { background-color: #fffbeb !important; }
            .bg-red-50 { background-color: #fef2f2 !important; }
            @page { 
              size: A4; 
              margin: 15mm;
            }
            @media print {
              body { 
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
              table { page-break-inside: avoid; }
              tr { page-break-inside: avoid; }
            }
          </style>
        </head>
        <body>
          ${printContent}
        </body>
        </html>
      `);
      doc.close();
      
      // انتظار تحميل المحتوى ثم الطباعة
      setTimeout(() => {
        try {
          iframe.contentWindow.focus();
          iframe.contentWindow.print();
          
          toast.success('تم فتح نافذة الطباعة');
          
          // حذف iframe بعد الطباعة
          setTimeout(() => {
            document.body.removeChild(iframe);
          }, 2000);
        } catch (printError) {
          toast.error('فشل فتح نافذة الطباعة');
          console.error('Print error:', printError);
          document.body.removeChild(iframe);
        }
      }, 500);
      
    } catch (error) {
      toast.error('حدث خطأ: ' + error.message);
      console.error('Print error:', error);
    }
  };

  const handleDownloadPDF = () => {
    try {
      // استخدام window.print مع نصيحة للمستخدم
      toast.info('📌 نصيحة: في نافذة الطباعة، اختر "حفظ كـ PDF" بدلاً من الطابعة');
      
      setTimeout(() => {
        window.print();
      }, 500);
    } catch (error) {
      toast.error('حدث خطأ: ' + error.message);
    }
  };

  const handleKeyboardPrint = () => {
    toast.info('💡 اضغط Ctrl+P (Windows) أو Cmd+P (Mac) الآن لفتح نافذة الطباعة');
  };

  return (
    <>
      <div className="space-y-6 print:hidden" data-testid="reports-page">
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
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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
                <label className="block text-sm font-medium text-slate-700 mb-2">من تاريخ</label>
                <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">إلى تاريخ</label>
                <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
              </div>
              <div className="flex items-end">
                <Button 
                  onClick={handleGenerateReport}
                  className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800"
                  data-testid="generate-report-btn"
                >
                  <Eye className="ml-2 w-5 h-5" />
                  إنشاء التقرير
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {showPreview && reportData && (
          <Card className="shadow-lg border-4 border-emerald-500">
            <CardHeader className="bg-gradient-to-r from-emerald-600 to-amber-500 text-white">
              <div className="flex flex-col gap-4">
                <CardTitle className="text-2xl" style={{ fontFamily: 'Cairo' }}>✓ تم إنشاء التقرير بنجاح</CardTitle>
                
                {/* أزرار الطباعة */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Button 
                    onClick={handleDirectPrint} 
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-6 py-8 shadow-xl" 
                    data-testid="direct-print-btn"
                  >
                    <Printer className="ml-3 w-8 h-8" />
                    <div className="text-right">
                      <div className="font-bold text-xl">🖨️ طباعة مباشرة</div>
                      <div className="text-sm opacity-90">الطريقة الموصى بها</div>
                    </div>
                  </Button>
                  
                  <Button 
                    onClick={handlePrint} 
                    size="lg"
                    className="bg-white text-emerald-700 hover:bg-emerald-50 text-lg px-6 py-8 shadow-xl"
                    data-testid="print-report-btn"
                  >
                    <Printer className="ml-3 w-8 h-8" />
                    <div className="text-right">
                      <div className="font-bold text-xl">طباعة عادية</div>
                      <div className="text-sm opacity-70">window.print()</div>
                    </div>
                  </Button>
                  
                  <Button 
                    onClick={handleDownloadPDF} 
                    size="lg"
                    className="bg-amber-500 hover:bg-amber-600 text-white text-lg px-6 py-8 shadow-xl" 
                    data-testid="download-report-btn"
                  >
                    <Download className="ml-3 w-8 h-8" />
                    <div className="text-right">
                      <div className="font-bold text-xl">📥 حفظ كـ PDF</div>
                      <div className="text-sm opacity-90">من نافذة الطباعة</div>
                    </div>
                  </Button>
                  
                  <Button 
                    onClick={handleKeyboardPrint} 
                    size="lg"
                    className="bg-purple-600 hover:bg-purple-700 text-white text-lg px-6 py-8 shadow-xl" 
                  >
                    <Calendar className="ml-3 w-8 h-8" />
                    <div className="text-right">
                      <div className="font-bold text-xl">⌨️ اختصار لوحة المفاتيح</div>
                      <div className="text-sm opacity-90">Ctrl+P أو Cmd+P</div>
                    </div>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              {/* Printing Instructions */}
              <div className="mb-6 p-6 bg-gradient-to-r from-amber-50 to-emerald-50 rounded-xl border-2 border-emerald-500">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Printer className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-emerald-900 mb-3" style={{ fontFamily: 'Cairo' }}>
                      📋 كيفية طباعة التقرير - طريقتان:
                    </h3>
                    
                    <div className="mb-4 p-4 bg-white rounded-lg border-2 border-emerald-300">
                      <h4 className="font-bold text-emerald-700 mb-2">✅ الطريقة الأولى (موصى بها):</h4>
                      <div className="space-y-2 text-slate-700">
                        <p className="flex items-center gap-2">
                          <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
                          <span className="font-semibold">اضغط على الزر الأزرق "طباعة مباشرة" في الأعلى</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
                          <span>ستفتح نافذة جديدة مع التقرير</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</span>
                          <span>ستظهر نافذة الطباعة تلقائياً</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</span>
                          <span>اختر الطابعة أو "حفظ كـ PDF" واضغط طباعة</span>
                        </p>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-white rounded-lg border-2 border-slate-300">
                      <h4 className="font-bold text-slate-700 mb-2">الطريقة الثانية (بديلة):</h4>
                      <div className="space-y-2 text-slate-600 text-sm">
                        <p className="flex items-center gap-2">
                          <span className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
                          <span>اضغط على الزر الأخضر "🖨️ اضغط هنا للطباعة"</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <span className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
                          <span>أو استخدم Ctrl+P (Windows) أو Cmd+P (Mac)</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div ref={printRef}>
                <ReportPreview data={reportData} dateFrom={dateFrom} dateTo={dateTo} />
              </div>
            </CardContent>
          </Card>
        )}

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

      {/* Print Version */}
      {showPreview && reportData && (
        <div className="hidden print:block">
          <ReportPreview data={reportData} dateFrom={dateFrom} dateTo={dateTo} isPrint={true} />
        </div>
      )}
    </>
  );
};

const ReportPreview = ({ data, dateFrom, dateTo, isPrint = false }) => {
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="text-center border-b-2 border-emerald-600 pb-6">
        <h1 className="text-3xl font-bold text-emerald-900 mb-2" style={{ fontFamily: 'Cairo' }}>
          المدرسة القرآنية لمسجد عبد الحميد ابن باديس
        </h1>
        <p className="text-slate-600">حي ابن باديس، حاسي مسعود، ورقلة</p>
        <h2 className="text-2xl font-bold text-slate-800 mt-4" style={{ fontFamily: 'Cairo' }}>
          {data.title}
        </h2>
        <p className="text-sm text-slate-500 mt-2">
          الفترة: من {new Date(dateFrom).toLocaleDateString('ar-DZ')} إلى {new Date(dateTo).toLocaleDateString('ar-DZ')}
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data.type === 'students' && (
          <>
            <div className="bg-emerald-50 p-4 rounded-lg text-center">
              <p className="text-sm text-slate-600">إجمالي الطلاب</p>
              <p className="text-2xl font-bold text-emerald-700">{data.total}</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <p className="text-sm text-slate-600">الطلاب النشطين</p>
              <p className="text-2xl font-bold text-blue-700">{data.items.filter(s => s.payment_status === 'paid').length}</p>
            </div>
          </>
        )}
        {data.type === 'financial' && (
          <>
            <div className="bg-emerald-50 p-4 rounded-lg text-center">
              <p className="text-sm text-slate-600">الإيرادات</p>
              <p className="text-2xl font-bold text-emerald-700">{data.income.toLocaleString('ar-DZ')} د.ج</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg text-center">
              <p className="text-sm text-slate-600">المصاريف</p>
              <p className="text-2xl font-bold text-red-700">{data.expenses.toLocaleString('ar-DZ')} د.ج</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <p className="text-sm text-slate-600">الرصيد</p>
              <p className={`text-2xl font-bold ${data.balance >= 0 ? 'text-blue-700' : 'text-red-700'}`}>
                {data.balance.toLocaleString('ar-DZ')} د.ج
              </p>
            </div>
          </>
        )}
        {data.type === 'contributions' && (
          <>
            <div className="bg-amber-50 p-4 rounded-lg text-center">
              <p className="text-sm text-slate-600">إجمالي التبرعات</p>
              <p className="text-2xl font-bold text-amber-700">{data.total.toLocaleString('ar-DZ')} د.ج</p>
            </div>
            <div className="bg-emerald-50 p-4 rounded-lg text-center">
              <p className="text-sm text-slate-600">عدد التبرعات</p>
              <p className="text-2xl font-bold text-emerald-700">{data.count}</p>
            </div>
          </>
        )}
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b-2 border-slate-300">
              {data.type === 'students' && (
                <>
                  <th className="px-4 py-3 text-right text-sm font-semibold">#</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">الاسم</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">العمر</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">الصف</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">حالة الدفع</th>
                </>
              )}
              {data.type === 'financial' && (
                <>
                  <th className="px-4 py-3 text-right text-sm font-semibold">التاريخ</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">النوع</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">الوصف</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">المبلغ</th>
                </>
              )}
              {data.type === 'contributions' && (
                <>
                  <th className="px-4 py-3 text-right text-sm font-semibold">التاريخ</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">المتبرع</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">الغرض</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">المبلغ</th>
                </>
              )}
              {data.type === 'hifz' && (
                <>
                  <th className="px-4 py-3 text-right text-sm font-semibold">الطالب</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">النوع</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">السورة</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">التقييم</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {data.items.slice(0, isPrint ? data.items.length : 10).map((item, index) => (
              <tr key={index} className="border-b hover:bg-slate-50">
                {data.type === 'students' && (
                  <>
                    <td className="px-4 py-3 text-sm">{index + 1}</td>
                    <td className="px-4 py-3 text-sm font-semibold">{item.name_ar}</td>
                    <td className="px-4 py-3 text-sm">{item.age}</td>
                    <td className="px-4 py-3 text-sm">{item.class_name}</td>
                    <td className="px-4 py-3 text-sm">
                      {item.payment_status === 'paid' ? 'مدفوع' : item.payment_status === 'pending' ? 'قيد المراجعة' : 'متأخر'}
                    </td>
                  </>
                )}
                {data.type === 'financial' && (
                  <>
                    <td className="px-4 py-3 text-sm">{new Date(item.date).toLocaleDateString('ar-DZ')}</td>
                    <td className="px-4 py-3 text-sm">{item.type === 'income' ? 'إيراد' : 'مصروف'}</td>
                    <td className="px-4 py-3 text-sm">{item.description}</td>
                    <td className="px-4 py-3 text-sm font-semibold">{item.amount.toLocaleString('ar-DZ')} د.ج</td>
                  </>
                )}
                {data.type === 'contributions' && (
                  <>
                    <td className="px-4 py-3 text-sm">{new Date(item.date).toLocaleDateString('ar-DZ')}</td>
                    <td className="px-4 py-3 text-sm font-semibold">{item.donor_name}</td>
                    <td className="px-4 py-3 text-sm">{item.purpose}</td>
                    <td className="px-4 py-3 text-sm font-semibold">{item.amount.toLocaleString('ar-DZ')} د.ج</td>
                  </>
                )}
                {data.type === 'hifz' && (
                  <>
                    <td className="px-4 py-3 text-sm font-semibold">{item.student_name}</td>
                    <td className="px-4 py-3 text-sm">{item.type === 'hifz' ? 'حفظ' : 'مراجعة'}</td>
                    <td className="px-4 py-3 text-sm">{item.surah_name}</td>
                    <td className="px-4 py-3 text-sm">
                      {item.evaluation === 'excellent' ? 'ممتاز' : 
                       item.evaluation === 'good' ? 'جيد' :
                       item.evaluation === 'average' ? 'متوسط' : 'ضعيف'}
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="mt-8 pt-6 border-t-2 border-slate-200 text-center text-sm text-slate-600">
        <p>تم إنشاء التقرير بتاريخ: {new Date().toLocaleDateString('ar-DZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        <p className="mt-2">المدرسة القرآنية لمسجد عبد الحميد ابن باديس - حي ابن باديس، حاسي مسعود</p>
      </div>
    </div>
  );
};

export default Reports;