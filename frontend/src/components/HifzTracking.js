import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '@/App';
import { BookOpen, Plus, TrendingUp, Award, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';

const HifzTracking = () => {
  const [students, setStudents] = useState([]);
  const [hifzRecords, setHifzRecords] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [formData, setFormData] = useState({
    student_id: '',
    student_name: '',
    type: 'hifz',
    surah_name: '',
    from_ayah: '',
    to_ayah: '',
    evaluation: 'excellent',
    mistakes: '',
    notes: '',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchStudents();
    fetchHifzRecords();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${API}/students`);
      setStudents(response.data);
    } catch (error) {
      toast.error('فشل في تحميل بيانات الطلاب');
    }
  };

  const fetchHifzRecords = async () => {
    try {
      const response = await axios.get(`${API}/hifz-records`);
      setHifzRecords(response.data);
    } catch (error) {
      toast.error('فشل في تحميل سجلات الحفظ');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/hifz-records`, formData);
      toast.success('تم تسجيل الإنجاز بنجاح');
      setIsDialogOpen(false);
      resetForm();
      fetchHifzRecords();
    } catch (error) {
      toast.error('فشل في تسجيل الإنجاز');
    }
  };

  const handleStudentSelect = (studentId) => {
    const student = students.find(s => s.id === studentId);
    if (student) {
      setSelectedStudent(student);
      setFormData({
        ...formData,
        student_id: studentId,
        student_name: student.name_ar || student.name
      });
    }
  };

  const resetForm = () => {
    setFormData({
      student_id: '',
      student_name: '',
      type: 'hifz',
      surah_name: '',
      from_ayah: '',
      to_ayah: '',
      evaluation: 'excellent',
      mistakes: '',
      notes: '',
      date: new Date().toISOString().split('T')[0]
    });
    setSelectedStudent(null);
  };

  const getStudentProgress = (studentId) => {
    const studentRecords = hifzRecords.filter(r => r.student_id === studentId);
    const hifzRecords_count = studentRecords.filter(r => r.type === 'hifz').length;
    const reviewRecords_count = studentRecords.filter(r => r.type === 'review').length;
    return { hifz: hifzRecords_count, review: reviewRecords_count, total: studentRecords.length };
  };

  const getEvaluationBadge = (evaluation) => {
    const badges = {
      excellent: { label: 'ممتاز', class: 'bg-emerald-100 text-emerald-700' },
      good: { label: 'جيد', class: 'bg-blue-100 text-blue-700' },
      average: { label: 'متوسط', class: 'bg-amber-100 text-amber-700' },
      weak: { label: 'ضعيف', class: 'bg-red-100 text-red-700' }
    };
    return badges[evaluation] || badges.good;
  };

  return (
    <div className="space-y-6" data-testid="hifz-tracking-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-emerald-900 mb-2" style={{ fontFamily: 'Cairo' }}>
            متابعة الحفظ والمراجعة
          </h1>
          <p className="text-slate-600">تتبع إنجازات الطلاب في حفظ ومراجعة القرآن الكريم</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-emerald-600 to-emerald-700" data-testid="add-hifz-btn">
              <Plus className="ml-2 w-5 h-5" />
              تسجيل إنجاز
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl" dir="rtl">
            <DialogHeader>
              <DialogTitle style={{ fontFamily: 'Cairo' }}>تسجيل إنجاز طالب</DialogTitle>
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
                    <Label>النوع</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData({...formData, type: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hifz">حفظ جديد</SelectItem>
                        <SelectItem value="review">مراجعة</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>التاريخ</Label>
                    <Input type="date" required value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
                  </div>
                  <div>
                    <Label>اسم السورة</Label>
                    <Input required value={formData.surah_name} onChange={(e) => setFormData({...formData, surah_name: e.target.value})} placeholder="مثال: البقرة" />
                  </div>
                  <div>
                    <Label>من آية</Label>
                    <Input type="number" required value={formData.from_ayah} onChange={(e) => setFormData({...formData, from_ayah: e.target.value})} />
                  </div>
                  <div>
                    <Label>إلى آية</Label>
                    <Input type="number" required value={formData.to_ayah} onChange={(e) => setFormData({...formData, to_ayah: e.target.value})} />
                  </div>
                  <div>
                    <Label>التقييم</Label>
                    <Select value={formData.evaluation} onValueChange={(value) => setFormData({...formData, evaluation: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">ممتاز</SelectItem>
                        <SelectItem value="good">جيد</SelectItem>
                        <SelectItem value="average">متوسط</SelectItem>
                        <SelectItem value="weak">ضعيف</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-2">
                    <Label>الأخطاء (اختياري)</Label>
                    <Textarea value={formData.mistakes} onChange={(e) => setFormData({...formData, mistakes: e.target.value})} rows={2} placeholder="سجل الأخطاء لمساعدة الطالب" />
                  </div>
                  <div className="col-span-2">
                    <Label>ملاحظات (اختياري)</Label>
                    <Textarea value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} rows={2} />
                  </div>
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>إلغاء</Button>
                <Button type="submit" className="bg-emerald-600" data-testid="submit-hifz-btn">حفظ</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-lg border-l-4 border-l-emerald-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">إجمالي الحفظ</p>
                <p className="text-3xl font-bold text-emerald-700">{hifzRecords.filter(r => r.type === 'hifz').length}</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-blue-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">إجمالي المراجعة</p>
                <p className="text-3xl font-bold text-blue-700">{hifzRecords.filter(r => r.type === 'review').length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-amber-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">إجمالي الطلاب النشطين</p>
                <p className="text-3xl font-bold text-amber-700">{new Set(hifzRecords.map(r => r.student_id)).size}</p>
              </div>
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-amber-50 border-b">
          <CardTitle style={{ fontFamily: 'Cairo' }}>تقدم الطلاب</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {students.slice(0, 10).map(student => {
              const progress = getStudentProgress(student.id);
              const progressPercent = Math.min((progress.total / 30) * 100, 100);
              return (
                <div key={student.id} className="p-4 bg-slate-50 rounded-lg" data-testid={`student-progress-${student.id}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                        {student.name_ar?.charAt(0) || 'ط'}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{student.name_ar || student.name}</p>
                        <p className="text-sm text-slate-600">الصف: {student.class_name}</p>
                      </div>
                    </div>
                    <div className="flex gap-4 text-sm">
                      <span className="text-emerald-700">حفظ: {progress.hifz}</span>
                      <span className="text-blue-700">مراجعة: {progress.review}</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                      <span>التقدم</span>
                      <span>{progressPercent.toFixed(0)}%</span>
                    </div>
                    <Progress value={progressPercent} className="h-2" />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-amber-50 border-b">
          <CardTitle style={{ fontFamily: 'Cairo' }}>آخر الإنجازات</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الطالب</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">النوع</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">السورة</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">الآيات</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">التقييم</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">التاريخ</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {hifzRecords.slice(0, 20).map((record) => {
                  const evalBadge = getEvaluationBadge(record.evaluation);
                  return (
                    <tr key={record.id} className="hover:bg-slate-50" data-testid={`hifz-record-${record.id}`}>
                      <td className="px-6 py-4 font-semibold text-slate-900">{record.student_name}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          record.type === 'hifz' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {record.type === 'hifz' ? 'حفظ' : 'مراجعة'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-700">{record.surah_name}</td>
                      <td className="px-6 py-4 text-slate-700">{record.from_ayah} - {record.to_ayah}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${evalBadge.class}`}>
                          {evalBadge.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-700">{new Date(record.date).toLocaleDateString('ar-DZ')}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {hifzRecords.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">لا توجد سجلات للحفظ</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HifzTracking;