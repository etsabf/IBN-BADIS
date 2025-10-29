import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '@/App';
import { Plus, Trash2, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const Schedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    class_name: '',
    teacher_id: '',
    teacher_name: '',
    subject: '',
    day: 'sunday',
    time: '',
    room: ''
  });

  const days = [
    { value: 'sunday', label: 'الأحد' },
    { value: 'monday', label: 'الإثنين' },
    { value: 'tuesday', label: 'الثلاثاء' },
    { value: 'wednesday', label: 'الأربعاء' },
    { value: 'thursday', label: 'الخميس' },
    { value: 'saturday', label: 'السبت' }
  ];

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const response = await axios.get(`${API}/schedules`);
      setSchedules(response.data);
    } catch (error) {
      toast.error('فشل في تحميل الجدول');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/schedules`, formData);
      toast.success('تم إضافة الحصة بنجاح');
      setIsDialogOpen(false);
      resetForm();
      fetchSchedules();
    } catch (error) {
      toast.error('فشل في إضافة الحصة');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذه الحصة؟')) {
      try {
        await axios.delete(`${API}/schedules/${id}`);
        toast.success('تم حذف الحصة بنجاح');
        fetchSchedules();
      } catch (error) {
        toast.error('فشل في حذف الحصة');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      class_name: '',
      teacher_id: '',
      teacher_name: '',
      subject: '',
      day: 'sunday',
      time: '',
      room: ''
    });
  };

  const groupByDay = () => {
    const grouped = {};
    days.forEach(day => {
      grouped[day.value] = schedules.filter(s => s.day === day.value);
    });
    return grouped;
  };

  const groupedSchedules = groupByDay();

  return (
    <div className="space-y-6" data-testid="schedule-page">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold text-emerald-900" style={{ fontFamily: 'Cairo' }}>
          جدول الحصص
        </h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-emerald-600 to-emerald-700" data-testid="add-schedule-btn">
              <Plus className="ml-2 w-5 h-5" />
              إضافة حصة
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-xl" dir="rtl">
            <DialogHeader>
              <DialogTitle style={{ fontFamily: 'Cairo' }}>إضافة حصة جديدة</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>الصف</Label>
                  <Input required value={formData.class_name} onChange={(e) => setFormData({...formData, class_name: e.target.value})} />
                </div>
                <div>
                  <Label>اسم المعلم</Label>
                  <Input required value={formData.teacher_name} onChange={(e) => setFormData({...formData, teacher_name: e.target.value, teacher_id: e.target.value})} />
                </div>
                <div>
                  <Label>المادة</Label>
                  <Input required value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} />
                </div>
                <div>
                  <Label>اليوم</Label>
                  <Select value={formData.day} onValueChange={(value) => setFormData({...formData, day: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {days.map(day => (
                        <SelectItem key={day.value} value={day.value}>{day.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>الوقت</Label>
                  <Input type="time" required value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
                </div>
                <div>
                  <Label>القاعة</Label>
                  <Input required value={formData.room} onChange={(e) => setFormData({...formData, room: e.target.value})} />
                </div>
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>إلغاء</Button>
                <Button type="submit" className="bg-emerald-600" data-testid="submit-schedule-btn">إضافة</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {days.map(day => (
          <Card key={day.value} className="shadow-lg">
            <CardHeader className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white">
              <CardTitle className="flex items-center gap-2" style={{ fontFamily: 'Cairo' }}>
                <CalendarIcon className="w-5 h-5" />
                {day.label}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                {groupedSchedules[day.value]?.map(schedule => (
                  <div key={schedule.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200 hover:border-emerald-300 transition-colors" data-testid={`schedule-item-${schedule.id}`}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-slate-900">{schedule.subject}</p>
                        <p className="text-sm text-slate-600">الصف: {schedule.class_name}</p>
                      </div>
                      <Button size="sm" variant="ghost" onClick={() => handleDelete(schedule.id)} data-testid={`delete-schedule-${schedule.id}`}>
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                    <div className="text-xs text-slate-500 space-y-1">
                      <p>المعلم: {schedule.teacher_name}</p>
                      <p>الوقت: {schedule.time}</p>
                      <p>القاعة: {schedule.room}</p>
                    </div>
                  </div>
                ))}
                {(!groupedSchedules[day.value] || groupedSchedules[day.value].length === 0) && (
                  <p className="text-center text-slate-400 py-6">لا توجد حصص</p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Schedule;