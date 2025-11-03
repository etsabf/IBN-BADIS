import { Home, Users, Calendar, UserCheck, DollarSign, Heart, CreditCard, FileText, Settings, BookOpen, UserCog, Award, IdCard, Shield, Wallet } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: Home, path: '/' },
    { id: 'students', label: 'إدارة الطلاب', icon: Users, path: '/students' },
    { id: 'hifz-tracking', label: 'متابعة الحفظ', icon: Award, path: '/hifz-tracking' },
    { id: 'student-cards', label: 'بطاقات الطلاب', icon: IdCard, path: '/student-cards' },
    { id: 'schedule', label: 'جدول الحصص', icon: Calendar, path: '/schedule' },
    { id: 'staff', label: 'إدارة الموظفين', icon: UserCog, path: '/staff' },
    { id: 'attendance', label: 'الحضور والغياب', icon: UserCheck, path: '/attendance' },
    { id: 'payments', label: 'نظام الرواتب', icon: DollarSign, path: '/payments' },
    { id: 'financial-management', label: 'الشؤون المالية', icon: Wallet, path: '/financial-management' },
    { id: 'financial-aid', label: 'المساعدات المالية', icon: Heart, path: '/financial-aid' },
    { id: 'contributions', label: 'التبرعات', icon: CreditCard, path: '/contributions' },
    { id: 'reports', label: 'التقارير', icon: FileText, path: '/reports' },
    { id: 'permissions', label: 'إدارة الصلاحيات', icon: Shield, path: '/permissions' },
    { id: 'guide', label: 'دليل المستخدم', icon: BookOpen, path: '/guide' },
    { id: 'settings', label: 'الإعدادات', icon: Settings, path: '/settings' },
  ];

  const handleNavigation = (item) => {
    setCurrentPage(item.id);
    navigate(item.path);
  };

  return (
    <aside className="w-72 bg-gradient-to-b from-emerald-900 via-emerald-800 to-emerald-900 text-white shadow-2xl flex flex-col">
      <div className="p-6 border-b border-emerald-700">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-lg">
            <BookOpen className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight" style={{ fontFamily: 'Cairo' }}>المدرسة القرآنية</h1>
            <p className="text-xs text-emerald-200">مسجد عبد الحميد ابن باديس</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.id}
                data-testid={`sidebar-${item.id}-btn`}
                onClick={() => handleNavigation(item)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-right transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg scale-105'
                    : 'text-emerald-100 hover:bg-emerald-700/50 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm font-medium" style={{ fontFamily: 'Cairo' }}>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
      
      <div className="p-4 border-t border-emerald-700">
        <div className="bg-emerald-800/50 rounded-lg p-3 text-xs text-center">
          <p className="text-emerald-200">© 2025 المدرسة القرآنية</p>
          <p className="text-emerald-300 mt-1">حي ابن باديس، حاسي مسعود</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;