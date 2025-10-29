import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '@/App';
import { Download, Printer, QrCode, Award, BookOpen, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const StudentCards = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredStudents, setFilteredStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = students.filter(s => 
        s.name_ar.includes(searchTerm) || s.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredStudents(filtered);
    } else {
      setFilteredStudents(students);
    }
  }, [searchTerm, students]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${API}/students`);
      setStudents(response.data);
      setFilteredStudents(response.data);
    } catch (error) {
      toast.error('فشل في تحميل بيانات الطلاب');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6" data-testid="student-cards-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-emerald-900 mb-2" style={{ fontFamily: 'Cairo' }}>
            بطاقات الطلاب
          </h1>
          <p className="text-slate-600">بطاقات تعريفية شاملة للطلاب</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint} data-testid="print-cards-btn">
            <Printer className="ml-2 w-5 h-5" />
            طباعة
          </Button>
          <Button className="bg-gradient-to-r from-emerald-600 to-emerald-700" data-testid="download-cards-btn">
            <Download className="ml-2 w-5 h-5" />
            تحميل
          </Button>
        </div>
      </div>

      <Card className="shadow-lg">
        <CardContent className="pt-6">
          <Input
            placeholder="بحث عن طالب..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-md"
            data-testid="search-cards-input"
          />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudents.map((student) => (
          <Card key={student.id} className="shadow-lg hover:shadow-xl transition-shadow overflow-hidden" data-testid={`student-card-${student.id}`}>
            <div className="h-24 bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500 relative">
              <div className="absolute -bottom-12 right-6">
                <div className="w-24 h-24 bg-white rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-3xl">
                    {student.name_ar?.charAt(0) || 'ط'}
                  </div>
                </div>
              </div>
              <div className="absolute top-4 left-4">
                <QrCode className="w-12 h-12 text-white opacity-50" />
              </div>
            </div>
            
            <CardContent className="pt-16 pb-6">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-1" style={{ fontFamily: 'Cairo' }}>
                  {student.name_ar}
                </h3>
                <p className="text-sm text-slate-600">{student.name}</p>
                <div className="mt-3 inline-block px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold">
                  {student.class_name}
                </div>
              </div>

              <div className="space-y-3 border-t pt-4">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-slate-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-slate-500">العمر</p>
                    <p className="font-semibold text-slate-900">{student.age} سنة</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-slate-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-slate-500">تاريخ التسجيل</p>
                    <p className="font-semibold text-slate-900">{new Date(student.enrollment_date).toLocaleDateString('ar-DZ')}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                    <Award className="w-4 h-4 text-slate-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-slate-500">حالة الدفع</p>
                    <p className={`font-semibold ${
                      student.payment_status === 'paid' ? 'text-emerald-700' :
                      student.payment_status === 'pending' ? 'text-amber-700' :
                      'text-red-700'
                    }`}>
                      {student.payment_status === 'paid' ? 'مدفوع' :
                       student.payment_status === 'pending' ? 'قيد المراجعة' : 'متأخر'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t">
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <span>ولي الأمر</span>
                  <span className="font-semibold text-slate-700">{student.parent_name}</span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-500 mt-2">
                  <span>الهاتف</span>
                  <span className="font-semibold text-slate-700 direction-ltr">{student.phone}</span>
                </div>
              </div>

              <div className="mt-4 p-3 bg-gradient-to-r from-emerald-50 to-amber-50 rounded-lg text-center">
                <p className="text-xs text-slate-600">مدرسة القرآن الكريم</p>
                <p className="text-xs text-emerald-700 font-semibold mt-1">2025 - {new Date().getFullYear()}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredStudents.length === 0 && (
        <Card className="shadow-lg">
          <CardContent className="text-center py-12">
            <QrCode className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">لا توجد بطاقات للطلاب</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StudentCards;