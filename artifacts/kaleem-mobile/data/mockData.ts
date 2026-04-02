export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
}

export interface Consultant {
  id: string;
  name: string;
  title: string;
  specialty: string;
  rating: number;
  sessions: number;
  pricePerSession: number;
  bio: string;
  available: boolean;
  serviceId: string;
  languages: string[];
}

export interface Session {
  id: string;
  consultantId: string;
  consultantName: string;
  consultantTitle: string;
  date: string;
  time: string;
  type: "video" | "audio" | "text";
  status: "upcoming" | "completed" | "cancelled";
  price: number;
  serviceTitle: string;
}

export interface WalletPackage {
  id: string;
  title: string;
  price: number;
  bonus: {
    freeConsultations: number;
    aiMessages: number;
    hasFollowUp?: boolean;
  };
  popular: boolean;
}

export const SERVICES: Service[] = [
  {
    id: "mustaqir",
    title: "مستقر",
    subtitle: "طب نفسي متخصص",
    description: "تواصل مع أطباء نفسيين متخصصين. دعم الأمراض النفسية والاضطرابات العاطفية مع خطط متابعة فردية.",
    icon: "heart-pulse",
    color: "#1a7a52",
    bgColor: "#e8f5ef",
  },
  {
    id: "nafs-rasheda",
    title: "نفس راشدة",
    subtitle: "استشارات نفسية وأسرية",
    description: "استشارات نفسية عامة مع متخصصين معتمدين. دعم المراهقين والشباب وإرشاد أسري.",
    icon: "users",
    color: "#2b6cb0",
    bgColor: "#ebf8ff",
  },
  {
    id: "sadeeq",
    title: "الصديق الحكيم",
    subtitle: "توجيه الشباب واليافعين",
    description: "توجيه تربوي موثوق للشباب واليافعين. مساحة آمنة للحوار تعزز الثقة بالنفس.",
    icon: "user-check",
    color: "#d4a853",
    bgColor: "#fffbeb",
  },
  {
    id: "hakam",
    title: "يريدا إصلاحاً",
    subtitle: "الإصلاح الزوجي والأسري",
    description: "إصلاح ذات البين بإشراف فقهاء ومتخصصين. متابعة حيادية لضمان حلول مرضية.",
    icon: "home",
    color: "#805ad5",
    bgColor: "#faf5ff",
  },
];

export const CONSULTANTS: Consultant[] = [
  {
    id: "1",
    name: "د. محمد الشريف",
    title: "طبيب نفسي",
    specialty: "الاكتئاب والقلق",
    rating: 4.9,
    sessions: 1240,
    pricePerSession: 150,
    bio: "دكتوراه في الطب النفسي مع خبرة 15 سنة في علاج الاكتئاب والاضطرابات العاطفية.",
    available: true,
    serviceId: "mustaqir",
    languages: ["العربية", "الإنجليزية"],
  },
  {
    id: "2",
    name: "أ. سارة القحطاني",
    title: "معالجة نفسية",
    specialty: "الإرشاد الأسري",
    rating: 4.8,
    sessions: 890,
    pricePerSession: 120,
    bio: "ماجستير في علم النفس الإرشادي. متخصصة في العلاقات الأسرية والزوجية.",
    available: true,
    serviceId: "nafs-rasheda",
    languages: ["العربية"],
  },
  {
    id: "3",
    name: "د. عبدالله الزهراني",
    title: "مرشد تربوي",
    specialty: "توجيه الشباب",
    rating: 4.7,
    sessions: 650,
    pricePerSession: 100,
    bio: "دكتوراه في التربية وعلم النفس. خبير في إرشاد الشباب وتنمية الذات.",
    available: false,
    serviceId: "sadeeq",
    languages: ["العربية"],
  },
  {
    id: "4",
    name: "أ. فاطمة العتيبي",
    title: "مرشدة أسرية",
    specialty: "الإصلاح الزوجي",
    rating: 4.9,
    sessions: 420,
    pricePerSession: 130,
    bio: "متخصصة في الإصلاح الزوجي والأسري وفق المنهج الإسلامي.",
    available: true,
    serviceId: "hakam",
    languages: ["العربية"],
  },
  {
    id: "5",
    name: "د. يوسف الحربي",
    title: "طبيب نفسي استشاري",
    specialty: "الاضطرابات العاطفية",
    rating: 4.8,
    sessions: 980,
    pricePerSession: 180,
    bio: "استشاري نفسي مع خبرة واسعة في علاج الصدمات والاضطرابات المعقدة.",
    available: true,
    serviceId: "mustaqir",
    languages: ["العربية", "الإنجليزية", "الفرنسية"],
  },
];

export const WALLET_PACKAGES: WalletPackage[] = [
  {
    id: "starter",
    title: "باقة بداية",
    price: 35,
    bonus: {
      freeConsultations: 1,
      aiMessages: 50,
    },
    popular: false,
  },
  {
    id: "medium",
    title: "باقة متوسطة",
    price: 75,
    bonus: {
      freeConsultations: 2,
      aiMessages: 200,
    },
    popular: true,
  },
  {
    id: "advanced",
    title: "باقة متقدمة",
    price: 150,
    bonus: {
      freeConsultations: 3,
      aiMessages: 500,
      hasFollowUp: true,
    },
    popular: false,
  },
];

export const MOCK_SESSIONS: Session[] = [
  {
    id: "s1",
    consultantId: "1",
    consultantName: "د. محمد الشريف",
    consultantTitle: "طبيب نفسي",
    date: "2026-04-10",
    time: "10:00 ص",
    type: "video",
    status: "upcoming",
    price: 150,
    serviceTitle: "مستقر",
  },
  {
    id: "s2",
    consultantId: "2",
    consultantName: "أ. سارة القحطاني",
    consultantTitle: "معالجة نفسية",
    date: "2026-03-28",
    time: "3:00 م",
    type: "audio",
    status: "completed",
    price: 120,
    serviceTitle: "نفس راشدة",
  },
  {
    id: "s3",
    consultantId: "4",
    consultantName: "أ. فاطمة العتيبي",
    consultantTitle: "مرشدة أسرية",
    date: "2026-03-15",
    time: "11:00 ص",
    type: "text",
    status: "completed",
    price: 130,
    serviceTitle: "يريدا إصلاحاً",
  },
];
