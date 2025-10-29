# Quranic School Management System | نظام إدارة مدرسة القرآن

A comprehensive Arabic-first management system designed specifically for Quranic schools in Algeria, featuring full RTL support, Islamic design theme, and complete compliance with Algerian regulations.

نظام إدارة شامل بالعربية مصمم خصيصًا لمدارس تحفيظ القرآن في الجزائر، يتميز بدعم كامل للكتابة من اليمين إلى اليسار، وتصميم إسلامي، وامتثال كامل للوائح الجزائرية.

## Features | المميزات

### 🎨 Islamic Design Theme
- Emerald green and gold color scheme
- Arabic fonts (Cairo for headings, Tajawal for body text)
- Right-to-Left (RTL) interface
- Islamic patterns and decorative elements

### 📊 Core Modules | الوحدات الأساسية

1. **Dashboard | لوحة التحكم** - Real-time statistics and performance metrics
2. **Student Management | إدارة الطلاب** - Complete profiles with search and filter
3. **Class Scheduling | جدول الحصص** - Weekly timetable management
4. **Staff Management | إدارة الموظفين** - Employee records and salary management
5. **Payroll System | نظام الرواتب** - Payment tracking with multiple methods
6. **Financial Aid | المساعدات المالية** - Scholarship and assistance management
7. **Contributions | التبرعات** - Donation tracking and donor management
8. **Attendance Tracking | الحضور والغياب** - Daily attendance with toggle interface
9. **Reports | التقارير** - Comprehensive reporting with PDF export
10. **User Guide | دليل المستخدم** - Complete help documentation
11. **Settings | الإعدادات** - System configuration and compliance info

## Technology Stack | المكدس التقني

**Frontend**: React 19, Tailwind CSS, Shadcn/UI, React Router  
**Backend**: FastAPI, MongoDB, Pydantic  
**Fonts**: Cairo (headings), Tajawal (body)

## Quick Start | بداية سريعة

### Backend
```bash
cd backend
pip install -r requirements.txt
# Configure .env with MONGO_URL
python -m uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

### Frontend
```bash
cd frontend
yarn install
# Configure .env with REACT_APP_BACKEND_URL
yarn start
```

## Algerian Compliance | الامتثال الجزائري

Fully compliant with Algerian educational laws and data protection regulations.  
See [ALGERIAN_COMPLIANCE.md](./ALGERIAN_COMPLIANCE.md) for details.

متوافق تمامًا مع القوانين التعليمية الجزائرية ولوائح حماية البيانات.

## License | الترخيص

Proprietary - All rights reserved © 2025

---

**Version**: 1.0.0 | **الإصدار**: 1.0.0  
بارك الله فيكم | May Allah bless you
