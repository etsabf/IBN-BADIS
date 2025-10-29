import { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '@/App';
import { Users, UserCog, DollarSign, TrendingUp, Clock, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_students: 0,
    total_staff: 0,
    total_contributions: 0,
    total_revenue: 0,
    recent_students: [],
    today_present: 0,
    today_total: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API}/dashboard/stats`);
      setStats(response.data);
      setLoading(false);
    } catch (error) {
      toast.error('فشل في تحميل الإحصائيات');
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'إجمالي الطلاب',
      value: stats.total_students,
      icon: Users,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600'
    },
    {
      title: 'عدد الموظفين',
      value: stats.total_staff,
      icon: UserCog,
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-600'
    },
    {
      title: 'إجمالي التبرعات',
      value: `${stats.total_revenue.toLocaleString('ar-DZ')} د.ج`,
      icon: DollarSign,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      title: 'حضور اليوم',
      value: `${stats.today_present}/${stats.today_total}`,
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600'
    },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-32 bg-gray-200 rounded-xl loading-shimmer"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="dashboard-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-emerald-900 mb-2" style={{ fontFamily: 'Cairo' }}>
            لوحة التحكم
          </h1>
          <p className="text-slate-600">مرحباً بك في نظام إدارة مدرسة القرآن</p>
        </div>
        <div className="text-left">
          <p className="text-sm text-slate-500">التاريخ</p>
          <p className="text-lg font-semibold text-emerald-800">
            {new Date().toLocaleDateString('ar-DZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${stat.color}`}></div>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-slate-600 mb-2">{stat.title}</p>
                    <p className="text-3xl font-bold text-slate-900" data-testid={`stat-${index}`}>
                      {stat.value}
                    </p>
                  </div>
                  <div className={`w-14 h-14 ${stat.bgColor} rounded-full flex items-center justify-center`}>
                    <Icon className={`w-7 h-7 ${stat.iconColor}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg border-none">
          <CardHeader className="border-b bg-gradient-to-r from-emerald-50 to-amber-50">
            <CardTitle className="flex items-center gap-2 text-emerald-900">
              <Clock className="w-5 h-5" />
              <span style={{ fontFamily: 'Cairo' }}>آخر الأنشطة</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {stats.recent_students.slice(0, 5).map((student, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                    {student.name_ar?.charAt(0) || 'ط'}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{student.name_ar || student.name}</p>
                    <p className="text-sm text-slate-500">التحق بالصف: {student.class_name}</p>
                  </div>
                  <span className="text-xs text-emerald-600 bg-emerald-100 px-2 py-1 rounded-full">
                    طالب جديد
                  </span>
                </div>
              ))}
              {stats.recent_students.length === 0 && (
                <p className="text-center text-slate-400 py-8">لا توجد أنشطة حديثة</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-none">
          <CardHeader className="border-b bg-gradient-to-r from-amber-50 to-emerald-50">
            <CardTitle className="flex items-center gap-2 text-emerald-900">
              <Award className="w-5 h-5" />
              <span style={{ fontFamily: 'Cairo' }}>مؤشرات الأداء</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">نسبة الحضور</span>
                  <span className="text-lg font-bold text-emerald-700">
                    {stats.today_total > 0 ? Math.round((stats.today_present / stats.today_total) * 100) : 0}%
                  </span>
                </div>
                <div className="w-full bg-white rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full transition-all"
                    style={{ width: `${stats.today_total > 0 ? (stats.today_present / stats.today_total) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-amber-50 to-amber-100 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">معدل التبرعات الشهري</span>
                  <span className="text-lg font-bold text-amber-700">
                    {Math.round(stats.total_revenue / Math.max(stats.total_contributions, 1)).toLocaleString('ar-DZ')} د.ج
                  </span>
                </div>
                <div className="w-full bg-white rounded-full h-2">
                  <div className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full w-3/4 transition-all"></div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">نسبة الموظفين للطلاب</span>
                  <span className="text-lg font-bold text-blue-700">
                    1:{stats.total_staff > 0 ? Math.round(stats.total_students / stats.total_staff) : 0}
                  </span>
                </div>
                <div className="w-full bg-white rounded-full h-2">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full w-2/3 transition-all"></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;