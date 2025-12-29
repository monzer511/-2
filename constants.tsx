
import { SchemaData, UICourse, PaymentRequest, UserProfile } from './types';

export const SUDAN_LMS_SCHEMA: SchemaData = {
  tables: [
    {
      id: 'users',
      name: 'Users (المستخدمين)',
      description: 'إدارة الهوية والوصول للأدوار الثلاثة.',
      columns: [
        { name: 'id', type: 'UUID', isPrimary: true, description: 'المعرف الفريد', nullable: false },
        { name: 'full_name', type: 'VARCHAR(255)', description: 'الاسم الكامل', nullable: false },
        { name: 'account_type', type: 'ENUM(\'standard\', \'premium\')', description: 'فئة الحساب', nullable: false },
        { name: 'role', type: 'ENUM(\'student\', \'instructor\', \'admin\')', description: 'صلاحيات النظام', nullable: false },
        { name: 'phone_verified', type: 'BOOLEAN', description: 'توثيق رقم الهاتف السوداني', nullable: false },
      ]
    },
    {
      id: 'lessons',
      name: 'Lessons (الدروس)',
      description: 'محتوى المواد التعليمية الرفيعة.',
      columns: [
        { name: 'id', type: 'UUID', isPrimary: true, description: 'معرف الدرس', nullable: false },
        { name: 'course_id', type: 'UUID', isForeign: true, description: 'الارتباط بالكورس الأم', nullable: false },
        { name: 'content_url', type: 'VARCHAR(500)', description: 'رابط الفيديو أو الملف', nullable: false },
        { name: 'order_index', type: 'INT', description: 'ترتيب الدرس في المنهج', nullable: false },
      ]
    },
    {
      id: 'payouts',
      name: 'Payouts (تسويات المحاضرين)',
      description: 'إدارة سحب الأرباح للمحاضرين عبر بنكك.',
      columns: [
        { name: 'id', type: 'UUID', isPrimary: true, description: 'معرف الطلب', nullable: false },
        { name: 'instructor_id', type: 'UUID', isForeign: true, description: 'المحاضر المستحق', nullable: false },
        { name: 'amount', type: 'DECIMAL(12,2)', description: 'المبلغ المسحوب', nullable: false },
        { name: 'status', type: 'ENUM(\'requested\', \'paid\')', description: 'حالة التحويل', nullable: false },
      ]
    }
  ],
  relationships: [
    { from: 'users', to: 'courses', type: '1:N', description: 'المحاضر ينشئ الكورسات' },
    { from: 'courses', to: 'lessons', type: '1:N', description: 'الكورس يتكون من دروس' },
    { from: 'users', to: 'payouts', type: '1:N', description: 'المحاضر يطلب سحب أرباحه' }
  ]
};

export const SAMPLE_COURSES: UICourse[] = [
  {
    id: 'c1',
    title: 'تطوير تطبيقات الويب الكاملة (Full-Stack)',
    instructor: 'د. عمار يوسف',
    instructorId: 'u3',
    category: 'برمجة',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    studentsCount: 340,
    description: 'دورة شاملة من الصفر حتى الاحتراف باستخدام React و Node.js مع التركيز على مشاريع حقيقية.',
    modulesCount: 12,
    lessons: [
      { id: 'l1', title: 'مقدمة في تطوير الويب الحديث', duration: '15:00', isLocked: false, type: 'video' },
      { id: 'l2', title: 'إعداد بيئة العمل في السودان', duration: '10:00', isLocked: true, type: 'video' },
      { id: 'l3', title: 'أساسيات HTML5 و CSS3', duration: '45:00', isLocked: true, type: 'video' }
    ]
  },
  {
    id: 'c2',
    title: 'تصميم واجهة المستخدم (UI/UX) للمبتدئين',
    instructor: 'إسراء المهدي',
    instructorId: 'u3',
    category: 'تصميم',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    studentsCount: 890,
    description: 'تعلم كيف تبني واجهات مستخدم مذهلة باستخدام Figma مع فهم سيكولوجية المستخدم.',
    modulesCount: 8,
    lessons: [
      { id: 'l4', title: 'ما هو الـ UI والـ UX؟', duration: '12:00', isLocked: false, type: 'video' },
      { id: 'l5', title: 'مبادئ الألوان والخطوط', duration: '20:00', isLocked: true, type: 'video' }
    ]
  }
];

export const SAMPLE_USERS: UserProfile[] = [
  { id: 'u1', name: 'محمد عثمان', email: 'mohammed@example.com', role: 'student', accountType: 'premium', joinedDate: '2024-01-10', progress: 65 },
  { id: 'u2', name: 'سارة إبراهيم', email: 'sara@example.com', role: 'student', accountType: 'standard', joinedDate: '2024-02-15', progress: 20 },
  { id: 'u3', name: 'د. عمار يوسف', email: 'ammar@academy.sd', role: 'instructor', accountType: 'premium', joinedDate: '2023-11-05', earnings: 450000 },
];

export const SAMPLE_PAYMENT_REQUESTS: PaymentRequest[] = [
  {
    id: 'pay1',
    userName: 'محمد عثمان',
    courseName: 'تطوير تطبيقات الويب الكاملة (Full-Stack)',
    amount: 68000,
    date: '2024-03-01',
    status: 'pending',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-169641357599?auto=format&fit=crop&q=80&w=200',
    transactionRef: 'BOK-TRX-9921'
  },
  {
    id: 'pay2',
    userName: 'سارة إبراهيم',
    courseName: 'تصميم واجهة المستخدم (UI/UX) للمبتدئين',
    amount: 45000,
    date: '2024-03-02',
    status: 'pending',
    receiptUrl: 'https://images.unsplash.com/photo-1554224155-169641357599?auto=format&fit=crop&q=80&w=200',
    transactionRef: 'BOK-TRX-8843'
  }
];

export const BACKEND_SNIPPETS = {
  auth: `// Auth Logic: JWT with Sudanese Phone Verification
const sendOTP = async (phone) => {
  // Integration with local SMS Gateway
  const otp = Math.floor(1000 + Math.random() * 9000);
  await SMS.send(phone, \`كود التفعيل الخاص بك في منصة تعلم هو: \${otp}\`);
  return otp;
};`,
  
  courses: `// Progressive Discount Logic
const getFinalPrice = (price, user) => {
  const baseDiscount = user.accountType === 'premium' ? 0.20 : 0;
  const loyaltyBonus = user.completedCourses > 5 ? 0.05 : 0;
  return price * (1 - (baseDiscount + loyaltyBonus));
};`,

  payments: `// Bankak Verification Logic
router.post('/verify-payment', async (req, res) => {
  const { transactionId, receiptImg } = req.body;
  // Step 1: Log Payment in DB (Pending)
  // Step 2: Notify Admin via Telegram/Dashboard
  // Step 3: Auto-unlock course once approved
});`
};
