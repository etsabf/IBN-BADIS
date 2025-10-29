import { BookOpen, Users, Calendar, UserCheck, DollarSign, Heart, CreditCard, FileText, HelpCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const UserGuide = () => {
  const sections = [
    {
      id: 'getting-started',
      title: 'البدء',
      icon: HelpCircle,
      content: [
        { q: 'كيف أبدأ باستخدام النضام؟', a: 'النظام سهل الاستخدام. ابدأ بإضافة بيانات المدرسة في صفحة الإعدادات, ثم أضف الطلاب والمعلمين.' },
        { q: 'ما هي المتطلبات التقنية؟', a: 'يحتاج فقط إلى متصفح ويب حديث واتصال بالإنترنت.' }
      ]
    },
    {
      id: 'students',
      title: 'إدارة الطلاب',
      icon: Users,
      content: [
        { q: 'كيف أضيف طالب جديد؟', a: 'انقر على "إدارة الطلاب" في القائمة الجانبية, ثم انقر على زر "إضافة طالب". أدخل جميع البيانات المطلوبة.' },
        { q: 'كيف أبحث عن طالب؟', a: 'استخدم حقل البحث في أعلى جدول الطلاب. يمكنك البحث بالاسم أو رقم الهاتف.' },
        { q: 'كيف أعدل بيانات طالب؟', a: 'انقر على زر التعديل بجانب اسم الطالب, عدل البيانات واحفظ.' }
      ]
    },
    {
      id: 'attendance',
      title: 'الحضور والغياب',
      icon: UserCheck,
      content: [
        { q: 'كيف أسجل الحضور؟', a: 'انتقل إلى صفحة "الحضور والغياب", اختر التاريخ, وانقر على المفتاح بجانب اسم كل طالب.' },
        { q: 'هل يمكن تعديل الحضور لاحقاً؟', a: 'نعم, يمكنك تغيير حالة الحضور في أي وقت بالنقر على المفتاح.' }
      ]
    },
    {
      id: 'payments',
      title: 'المدفوعات',
      icon: DollarSign,
      content: [
        { q: 'كيف أسجل دفعة؟', a: 'انتقل إلى "نظام الرواتب", انقر "تسجيل دفعة", اختر الطالب وأدخل المبلغ.' },
        { q: 'ما هي طرق الدفع المتاحة؟', a: 'نقدي, تحويل بنكي, أو شيك.' }
      ]
    },
    {
      id: 'reports',
      title: 'التقارير',
      icon: FileText,
      content: [
        { q: 'كيف أنشئ تقرير؟', a: 'انتقل إلى صفحة "التقارير", اختر نوع التقرير والفترة, ثم انقر "إنشاء".' },
        { q: 'ما صيغة التقارير؟', a: 'يتم حفظ جميع التقارير بصيغة PDF.' }
      ]
    }
  ];

  return (
    <div className="space-y-6" data-testid="user-guide-page">
      <div>
        <h1 className="text-4xl font-bold text-emerald-900 mb-2" style={{ fontFamily: 'Cairo' }}>
          دليل المستخدم
        </h1>
        <p className="text-slate-600">دليل شامل لاستخدام نظام إدارة مدرسة القرآن</p>
      </div>

      <Card className="shadow-lg border-l-4 border-l-emerald-500">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-amber-50">
          <CardTitle className="flex items-center gap-2" style={{ fontFamily: 'Cairo' }}>
            <BookOpen className="w-6 h-6" />
            مرحباً بك في نظام إدارة مدرسة القرآن
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <p className="text-slate-700 leading-relaxed">
            هذا النظام مصمم خصيصاً لمدارس تحفيظ القرآن في الجزائر. 
            يوفر أدوات شاملة لإدارة الطلاب, المعلمين, الحضور, المدفوعات والتبرعات.
            النظام متوافق تماماً مع القوانين الجزائرية ويدعم اللغة العربية بشكل كامل.
          </p>
        </CardContent>
      </Card>

      {sections.map(section => {
        const Icon = section.icon;
        return (
          <Card key={section.id} className="shadow-lg">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-amber-50 border-b">
              <CardTitle className="flex items-center gap-2" style={{ fontFamily: 'Cairo' }}>
                <Icon className="w-5 h-5" />
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <Accordion type="single" collapsible className="w-full">
                {section.content.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-right hover:text-emerald-700">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-700">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        );
      })}

      <Card className="shadow-lg border-l-4 border-l-amber-500">
        <CardHeader className="bg-gradient-to-r from-amber-50 to-emerald-50">
          <CardTitle style={{ fontFamily: 'Cairo' }}>هل تحتاج إلى مساعدة؟</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-3 text-slate-700">
            <p>• للدعم الفني: info@quranschool.dz</p>
            <p>• هاتف: +213 555 123 456</p>
            <p>• وقت العمل: من الأحد إلى الخميس (8:00 - 17:00)</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserGuide;