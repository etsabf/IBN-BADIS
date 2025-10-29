import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '@/App';
import { UserCheck, UserX, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

const Attendance = () => {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchStudents();
    fetchAttendance();
  }, [selectedDate]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${API}/students`);
      setStudents(response.data);
    } catch (error) {
      toast.error('فشل في تحميل بيانات الطلاب');
    }
  };

  const fetchAttendance = async () => {
    try {
      const response = await axios.get(`${API}/attendance`);
      const attendanceMap = {};
      response.data.forEach(record => {
        if (record.date === selectedDate) {
          attendanceMap[record.student_id] = record;
        }
      });
      setAttendance(attendanceMap);
    } catch (error) {
      toast.error('فشل في تحميل بيانات الحضور');
    }
  };

  const handleAttendanceToggle = async (studentId, studentName, currentStatus) => {
    const newStatus = currentStatus === 'present' ? 'absent' : 'present';
    try {
      const existingRecord = attendance[studentId];
      if (existingRecord) {
        await axios.put(`${API}/attendance/${existingRecord.id}`, {
          student_id: studentId,
          student_name: studentName,
          date: selectedDate,
          status: newStatus,
          notes: ''
        });
      } else {
        await axios.post(`${API}/attendance`, {
          student_id: studentId,
          student_name: studentName,
          date: selectedDate,
          status: newStatus,
          notes: ''
        });
      }
      toast.success('تم تحديث الحضور');
      fetchAttendance();
    } catch (error) {
      toast.error('فشل في تحديث الحضور');
    }
  };

  const getAttendanceStatus = (studentId) => {
    return attendance[studentId]?.status || 'absent';
  };

  const presentCount = Object.values(attendance).filter(a => a.status === 'present').length;
  const absentCount = students.length - presentCount;

  return (
    <div className="space-y-6" data-testid="attendance-page">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold text-emerald-900" style={{ fontFamily: 'Cairo' }}>
          الحضور والغياب
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-slate-600" />
            <Input 
              type="date" 
              value={selectedDate} 
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-48"
              data-testid="attendance-date-picker"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-lg border-l-4 border-l-emerald-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">الحضور</p>
                <p className="text-3xl font-bold text-emerald-700" data-testid="present-count">{presentCount}</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-red-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">الغياب</p>
                <p className="text-3xl font-bold text-red-700" data-testid="absent-count">{absentCount}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <UserX className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-blue-500">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">نسبة الحضور</p>
                <p className="text-3xl font-bold text-blue-700">
                  {students.length > 0 ? Math.round((presentCount / students.length) * 100) : 0}%
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-amber-50 border-b">
          <CardTitle style={{ fontFamily: 'Cairo' }}>تسجيل الحضور</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {students.map(student => {
              const status = getAttendanceStatus(student.id);
              const isPresent = status === 'present';
              return (
                <div 
                  key={student.id} 
                  className={`p-4 flex items-center justify-between hover:bg-slate-50 transition-colors ${
                    isPresent ? 'bg-emerald-50/30' : 'bg-red-50/30'
                  }`}
                  data-testid={`attendance-row-${student.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                      isPresent ? 'bg-gradient-to-br from-emerald-500 to-emerald-600' : 'bg-gradient-to-br from-slate-400 to-slate-500'
                    }`}>
                      {student.name_ar?.charAt(0) || 'ط'}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{student.name_ar}</p>
                      <p className="text-sm text-slate-500">الصف: {student.class_name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      isPresent ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {isPresent ? 'حاضر' : 'غائب'}
                    </span>
                    <Switch
                      checked={isPresent}
                      onCheckedChange={() => handleAttendanceToggle(student.id, student.name_ar || student.name, status)}
                      data-testid={`attendance-toggle-${student.id}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          {students.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500">لا توجد بيانات للطلاب</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Attendance;