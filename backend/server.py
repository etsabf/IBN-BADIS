from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Models
class Student(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    name_ar: str
    age: int
    parent_name: str
    phone: str
    email: Optional[str] = None
    class_name: str
    enrollment_date: str
    payment_status: str = "paid"  # paid, pending, overdue
    monthly_fee: float
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class StudentCreate(BaseModel):
    name: str
    name_ar: str
    age: int
    parent_name: str
    phone: str
    email: Optional[str] = None
    class_name: str
    enrollment_date: str
    payment_status: str = "paid"
    monthly_fee: float

class Staff(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    name_ar: str
    role: str  # teacher, admin, assistant
    phone: str
    email: str
    hire_date: str
    salary: float
    subjects: List[str] = []
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class StaffCreate(BaseModel):
    name: str
    name_ar: str
    role: str
    phone: str
    email: str
    hire_date: str
    salary: float
    subjects: List[str] = []

class ClassSchedule(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    class_name: str
    teacher_id: str
    teacher_name: str
    subject: str
    day: str
    time: str
    room: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class ClassScheduleCreate(BaseModel):
    class_name: str
    teacher_id: str
    teacher_name: str
    subject: str
    day: str
    time: str
    room: str

class Attendance(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    student_id: str
    student_name: str
    date: str
    status: str  # present, absent, excused
    notes: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class AttendanceCreate(BaseModel):
    student_id: str
    student_name: str
    date: str
    status: str
    notes: Optional[str] = None

class Payment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    student_id: str
    student_name: str
    amount: float
    month: str
    payment_date: str
    status: str  # paid, pending
    method: str  # cash, transfer, check
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class PaymentCreate(BaseModel):
    student_id: str
    student_name: str
    amount: float
    month: str
    payment_date: str
    status: str
    method: str

class Contribution(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    donor_name: str
    amount: float
    date: str
    purpose: str
    method: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class ContributionCreate(BaseModel):
    donor_name: str
    amount: float
    date: str
    purpose: str
    method: str

class FinancialAid(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    student_id: str
    student_name: str
    amount: float
    type: str  # full_scholarship, partial, discount
    status: str  # approved, pending, rejected
    notes: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class FinancialAidCreate(BaseModel):
    student_id: str
    student_name: str
    amount: float
    type: str
    status: str
    notes: Optional[str] = None

class HifzRecord(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    student_id: str
    student_name: str
    type: str  # hifz, review
    surah_name: str
    from_ayah: int
    to_ayah: int
    evaluation: str  # excellent, good, average, weak
    mistakes: Optional[str] = None
    notes: Optional[str] = None
    date: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class HifzRecordCreate(BaseModel):
    student_id: str
    student_name: str
    type: str
    surah_name: str
    from_ayah: int
    to_ayah: int
    evaluation: str
    mistakes: Optional[str] = None
    notes: Optional[str] = None
    date: str

class Halaqah(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    name_ar: str
    teacher_id: str
    teacher_name: str
    level: str  # beginner, intermediate, advanced
    max_students: int
    current_students: int = 0
    schedule: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class HalaqahCreate(BaseModel):
    name: str
    name_ar: str
    teacher_id: str
    teacher_name: str
    level: str
    max_students: int
    schedule: str

class FinancialTransaction(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    type: str  # income, expense
    category: str
    amount: float
    description: str
    date: str
    method: str  # cash, bank_transfer, check, card
    reference: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class FinancialTransactionCreate(BaseModel):
    type: str
    category: str
    amount: float
    description: str
    date: str
    method: str
    reference: Optional[str] = None

# Students Endpoints
@api_router.post("/students", response_model=Student)
async def create_student(student: StudentCreate):
    student_dict = student.model_dump()
    student_obj = Student(**student_dict)
    doc = student_obj.model_dump()
    await db.students.insert_one(doc)
    return student_obj

@api_router.get("/students", response_model=List[Student])
async def get_students():
    students = await db.students.find({}, {"_id": 0}).to_list(1000)
    return students

@api_router.get("/students/{student_id}", response_model=Student)
async def get_student(student_id: str):
    student = await db.students.find_one({"id": student_id}, {"_id": 0})
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return student

@api_router.put("/students/{student_id}", response_model=Student)
async def update_student(student_id: str, student: StudentCreate):
    student_dict = student.model_dump()
    result = await db.students.update_one(
        {"id": student_id},
        {"$set": student_dict}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Student not found")
    updated_student = await db.students.find_one({"id": student_id}, {"_id": 0})
    return updated_student

@api_router.delete("/students/{student_id}")
async def delete_student(student_id: str):
    result = await db.students.delete_one({"id": student_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Student not found")
    return {"message": "Student deleted successfully"}

# Staff Endpoints
@api_router.post("/staff", response_model=Staff)
async def create_staff(staff: StaffCreate):
    staff_dict = staff.model_dump()
    staff_obj = Staff(**staff_dict)
    doc = staff_obj.model_dump()
    await db.staff.insert_one(doc)
    return staff_obj

@api_router.get("/staff", response_model=List[Staff])
async def get_staff():
    staff = await db.staff.find({}, {"_id": 0}).to_list(1000)
    return staff

@api_router.get("/staff/{staff_id}", response_model=Staff)
async def get_staff_member(staff_id: str):
    staff = await db.staff.find_one({"id": staff_id}, {"_id": 0})
    if not staff:
        raise HTTPException(status_code=404, detail="Staff not found")
    return staff

@api_router.put("/staff/{staff_id}", response_model=Staff)
async def update_staff(staff_id: str, staff: StaffCreate):
    staff_dict = staff.model_dump()
    result = await db.staff.update_one(
        {"id": staff_id},
        {"$set": staff_dict}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Staff not found")
    updated_staff = await db.staff.find_one({"id": staff_id}, {"_id": 0})
    return updated_staff

@api_router.delete("/staff/{staff_id}")
async def delete_staff(staff_id: str):
    result = await db.staff.delete_one({"id": staff_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Staff not found")
    return {"message": "Staff deleted successfully"}

# Class Schedule Endpoints
@api_router.post("/schedules", response_model=ClassSchedule)
async def create_schedule(schedule: ClassScheduleCreate):
    schedule_dict = schedule.model_dump()
    schedule_obj = ClassSchedule(**schedule_dict)
    doc = schedule_obj.model_dump()
    await db.schedules.insert_one(doc)
    return schedule_obj

@api_router.get("/schedules", response_model=List[ClassSchedule])
async def get_schedules():
    schedules = await db.schedules.find({}, {"_id": 0}).to_list(1000)
    return schedules

@api_router.delete("/schedules/{schedule_id}")
async def delete_schedule(schedule_id: str):
    result = await db.schedules.delete_one({"id": schedule_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Schedule not found")
    return {"message": "Schedule deleted successfully"}

# Attendance Endpoints
@api_router.post("/attendance", response_model=Attendance)
async def create_attendance(attendance: AttendanceCreate):
    attendance_dict = attendance.model_dump()
    attendance_obj = Attendance(**attendance_dict)
    doc = attendance_obj.model_dump()
    await db.attendance.insert_one(doc)
    return attendance_obj

@api_router.get("/attendance", response_model=List[Attendance])
async def get_attendance():
    attendance = await db.attendance.find({}, {"_id": 0}).to_list(1000)
    return attendance

@api_router.put("/attendance/{attendance_id}", response_model=Attendance)
async def update_attendance(attendance_id: str, attendance: AttendanceCreate):
    attendance_dict = attendance.model_dump()
    result = await db.attendance.update_one(
        {"id": attendance_id},
        {"$set": attendance_dict}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Attendance not found")
    updated_attendance = await db.attendance.find_one({"id": attendance_id}, {"_id": 0})
    return updated_attendance

# Payment Endpoints
@api_router.post("/payments", response_model=Payment)
async def create_payment(payment: PaymentCreate):
    payment_dict = payment.model_dump()
    payment_obj = Payment(**payment_dict)
    doc = payment_obj.model_dump()
    await db.payments.insert_one(doc)
    return payment_obj

@api_router.get("/payments", response_model=List[Payment])
async def get_payments():
    payments = await db.payments.find({}, {"_id": 0}).to_list(1000)
    return payments

# Contribution Endpoints
@api_router.post("/contributions", response_model=Contribution)
async def create_contribution(contribution: ContributionCreate):
    contribution_dict = contribution.model_dump()
    contribution_obj = Contribution(**contribution_dict)
    doc = contribution_obj.model_dump()
    await db.contributions.insert_one(doc)
    return contribution_obj

@api_router.get("/contributions", response_model=List[Contribution])
async def get_contributions():
    contributions = await db.contributions.find({}, {"_id": 0}).to_list(1000)
    return contributions

# Financial Aid Endpoints
@api_router.post("/financial-aid", response_model=FinancialAid)
async def create_financial_aid(aid: FinancialAidCreate):
    aid_dict = aid.model_dump()
    aid_obj = FinancialAid(**aid_dict)
    doc = aid_obj.model_dump()
    await db.financial_aid.insert_one(doc)
    return aid_obj

@api_router.get("/financial-aid", response_model=List[FinancialAid])
async def get_financial_aid():
    aid = await db.financial_aid.find({}, {"_id": 0}).to_list(1000)
    return aid

# Hifz Records Endpoints
@api_router.post("/hifz-records", response_model=HifzRecord)
async def create_hifz_record(record: HifzRecordCreate):
    record_dict = record.model_dump()
    record_obj = HifzRecord(**record_dict)
    doc = record_obj.model_dump()
    await db.hifz_records.insert_one(doc)
    return record_obj

@api_router.get("/hifz-records", response_model=List[HifzRecord])
async def get_hifz_records():
    records = await db.hifz_records.find({}, {"_id": 0}).to_list(1000)
    return records

@api_router.get("/hifz-records/student/{student_id}", response_model=List[HifzRecord])
async def get_student_hifz_records(student_id: str):
    records = await db.hifz_records.find({"student_id": student_id}, {"_id": 0}).to_list(1000)
    return records

# Halaqat Endpoints
@api_router.post("/halaqat", response_model=Halaqah)
async def create_halaqah(halaqah: HalaqahCreate):
    halaqah_dict = halaqah.model_dump()
    halaqah_obj = Halaqah(**halaqah_dict)
    doc = halaqah_obj.model_dump()
    await db.halaqat.insert_one(doc)
    return halaqah_obj

@api_router.get("/halaqat", response_model=List[Halaqah])
async def get_halaqat():
    halaqat = await db.halaqat.find({}, {"_id": 0}).to_list(1000)
    return halaqat

@api_router.put("/halaqat/{halaqah_id}", response_model=Halaqah)
async def update_halaqah(halaqah_id: str, halaqah: HalaqahCreate):
    halaqah_dict = halaqah.model_dump()
    result = await db.halaqat.update_one(
        {"id": halaqah_id},
        {"$set": halaqah_dict}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Halaqah not found")
    updated_halaqah = await db.halaqat.find_one({"id": halaqah_id}, {"_id": 0})
    return updated_halaqah

@api_router.delete("/halaqat/{halaqah_id}")
async def delete_halaqah(halaqah_id: str):
    result = await db.halaqat.delete_one({"id": halaqah_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Halaqah not found")
    return {"message": "Halaqah deleted successfully"}

# Financial Transactions Endpoints
@api_router.post("/financial-transactions", response_model=FinancialTransaction)
async def create_transaction(transaction: FinancialTransactionCreate):
    transaction_dict = transaction.model_dump()
    transaction_obj = FinancialTransaction(**transaction_dict)
    doc = transaction_obj.model_dump()
    await db.financial_transactions.insert_one(doc)
    return transaction_obj

@api_router.get("/financial-transactions", response_model=List[FinancialTransaction])
async def get_transactions():
    transactions = await db.financial_transactions.find({}, {"_id": 0}).to_list(1000)
    return transactions

@api_router.get("/financial-transactions/summary")
async def get_financial_summary():
    transactions = await db.financial_transactions.find({}, {"_id": 0}).to_list(1000)
    income = sum(t.get('amount', 0) for t in transactions if t.get('type') == 'income')
    expenses = sum(t.get('amount', 0) for t in transactions if t.get('type') == 'expense')
    return {
        "total_income": income,
        "total_expenses": expenses,
        "balance": income - expenses,
        "transaction_count": len(transactions)
    }

# Dashboard Stats
@api_router.get("/dashboard/stats")
async def get_dashboard_stats():
    total_students = await db.students.count_documents({})
    total_staff = await db.staff.count_documents({})
    total_contributions = await db.contributions.count_documents({})
    
    # Calculate total revenue from contributions
    contributions = await db.contributions.find({}, {"_id": 0}).to_list(1000)
    total_revenue = sum(c.get('amount', 0) for c in contributions)
    
    # Get recent students
    recent_students = await db.students.find({}, {"_id": 0}).sort("created_at", -1).limit(5).to_list(5)
    
    # Get attendance stats
    today_date = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    today_attendance = await db.attendance.find({"date": today_date}, {"_id": 0}).to_list(1000)
    present_count = sum(1 for a in today_attendance if a.get('status') == 'present')
    
    return {
        "total_students": total_students,
        "total_staff": total_staff,
        "total_contributions": total_contributions,
        "total_revenue": total_revenue,
        "recent_students": recent_students,
        "today_present": present_count,
        "today_total": len(today_attendance)
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()