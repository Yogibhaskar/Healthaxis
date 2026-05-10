// ============================================================
// HealthAxis — Seed Data (500+ realistic Indian health records)
// ============================================================

const INDIAN_NAMES = [
  "Aarav Shah","Priya Patel","Rohit Sharma","Sneha Gupta","Arjun Mehta","Kavya Nair","Vikram Singh","Ananya Iyer",
  "Rahul Verma","Divya Reddy","Kiran Joshi","Pooja Agarwal","Amit Kumar","Neha Mishra","Rajesh Pandey","Sunita Rao",
  "Aditya Desai","Meera Krishnan","Sanjay Tiwari","Ritu Bhatia","Harish Pillai","Swati Choudhary","Vijay Malhotra",
  "Lakshmi Nambiar","Gaurav Saxena","Anjali Dubey","Deepak Srivastava","Ritika Chauhan","Manish Yadav","Komal Jain",
  "Suresh Patil","Rekha Bhatt","Nikhil Kapoor","Shweta Bansal","Tarun Goel","Nidhi Arora","Prakash Menon","Sita Naidu",
  "Arun Kaur","Bindya Sharma","Chetan Lal","Disha Mathur","Eshan Trivedi","Farida Ansari","Ganesh Rao","Hema Shukla",
  "Ishaan Dev","Jaya Kulkarni","Karthik Rajan","Lata Pillai","Mohan Das","Nita Ghosh","Omkar Pawar","Parveen Qureshi",
  "Qasim Ali","Radhika Tyagi","Samir Bajaj","Tara Subramanian","Uma Shetty","Veer Bose","Waqar Hussain",
  "Xavier Fernandez","Yasmin Sheikh","Zaheer Khan","Abhishek Roy","Bhavna Pandya","Chirag Patel","Devanshi Shah",
  "Esha Joshi","Firoz Khan","Gita Nair","Himanshu Rawat","Ira Mehta","Jayesh Desai","Kamla Verma","Lokesh Gupta",
  "Madhuri Singh","Naresh Yadav","Ojas Kumar","Preeti Misra","Quresh Baig","Ravi Shankar","Shalini Arun",
  "Tushar Hegde","Usha Reddy","Vinita Bose","Yasmin Mirza","Alok Sinha","Bela Ghosh"
];

export const SPECIALIZATIONS = [
  "Cardiologist","General Physician","Nutritionist","Orthopedist","Psychiatrist","Dermatologist",
  "Endocrinologist","Pulmonologist","Neurologist","Pediatrician","Gynecologist","Urologist",
  "Ophthalmologist","Fitness Trainer","Yoga Instructor","Physiotherapist","Dietitian",
  "Sports Medicine","Rheumatologist","Gastroenterologist"
];

export const WORKOUT_TYPES = [
  "Running","Cycling","Swimming","Yoga","HIIT","Weight Training","Pilates","Zumba",
  "CrossFit","Walking","Badminton","Cricket","Football","Basketball","Stretching",
  "Meditation","Aerobics","Boxing","Rowing","Climbing"
];

export const INDIAN_MEALS = [
  "Idli Sambar","Masala Dosa","Poha","Upma","Paratha","Dal Tadka","Rajma Chawal",
  "Palak Paneer","Chicken Tikka","Mutton Curry","Chole Bhature","Biryani","Roti Dal",
  "Sabzi Roti","Uttapam","Moong Dal Khichdi","Aloo Gobi","Paneer Butter Masala","Egg Curry","Grilled Fish"
];

export const MOODS = ["Happy","Calm","Anxious","Stressed","Energetic","Tired","Motivated","Sad","Content","Excited"];

export const FITNESS_GOALS = [
  "Weight Loss","Muscle Gain","Endurance","Flexibility","General Fitness",
  "Marathon Training","Sports Performance","Stress Relief","Rehabilitation","Maintain Weight"
];

export const MEDICINES = [
  "Metformin","Atorvastatin","Lisinopril","Omeprazole","Vitamin D3","Calcium Carbonate",
  "Amlodipine","Metoprolol","Pantoprazole","Cetirizine","Paracetamol","Aspirin",
  "Losartan","Glimepiride","Iron Supplement","B12 Supplement","Thyronorm","Atenolol","Ramipril","Folic Acid"
];

export const BLOOD_GROUPS = ["A+","A-","B+","B-","O+","O-","AB+","AB-"];
export const ACTIVITY_LEVELS = ["Sedentary","Light","Moderate","Active","Very Active"];
export const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const AVATAR_COLORS = ["#4f46e5","#0891b2","#059669","#d97706","#dc2626","#7c3aed","#db2777","#0284c7","#9333ea","#ca8a04"];
const HOSPITALS = ["Apollo","AIIMS","Fortis","Manipal","Narayana","Max","Medanta","Columbia Asia","Kokilaben","Wockhardt"];

// ---- HELPERS ----
function rnd(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
function rndF(a, b, d = 1) { return parseFloat((Math.random() * (b - a) + a).toFixed(d)); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
export function dago(n) { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().split('T')[0]; }
export function getInitials(name) { return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(); }
export function getAvatarColor(name) { return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length]; }
export function getBMICategory(bmi) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

// ---- 500 USERS ----
export const USERS = Array.from({ length: 500 }, (_, i) => {
  const base = INDIAN_NAMES[i % INDIAN_NAMES.length];
  const name = i < INDIAN_NAMES.length ? base : `${base} ${Math.floor(i / INDIAN_NAMES.length) + 1}`;
  const age = rnd(18, 72);
  const gender = i % 2 === 0 ? 'Male' : 'Female';
  const height = gender === 'Male' ? rnd(162, 185) : rnd(150, 172);
  const weight = rnd(48, 110);
  const bmi = parseFloat((weight / ((height / 100) ** 2)).toFixed(1));
  return {
    id: i + 1, name, age, gender,
    email: `${name.toLowerCase().replace(/ /g, '.')}${i > 0 ? i : ''}@health.com`,
    phone: `+91 ${rnd(70000, 99999)}${rnd(10000, 99999)}`,
    height, weight, bmi,
    bmiCategory: getBMICategory(bmi),
    goal: pick(FITNESS_GOALS),
    steps: rnd(2000, 18000),
    calories: rnd(1600, 3200),
    sleepHours: rndF(4.5, 9.0),
    mood: pick(MOODS),
    activityLevel: pick(ACTIVITY_LEVELS),
    bloodGroup: pick(BLOOD_GROUPS),
    joinDate: dago(rnd(1, 365)),
    color: getAvatarColor(name),
    initials: getInitials(name),
  };
});

// ---- 50 DOCTORS ----
export const DOCTORS = Array.from({ length: 50 }, (_, i) => {
  const name = INDIAN_NAMES[i % INDIAN_NAMES.length];
  return {
    id: i + 1,
    name: `Dr. ${name}`,
    specialization: SPECIALIZATIONS[i % SPECIALIZATIONS.length],
    experience: rnd(3, 28),
    rating: rndF(3.5, 5.0),
    consultations: rnd(200, 2000),
    available: i % 3 !== 0,
    fee: rnd(300, 1500),
    hospital: pick(HOSPITALS),
    color: getAvatarColor(name),
    initials: getInitials(name),
  };
});

// ---- WORKOUT HISTORY (30 days) ----
export const WORKOUT_DATA = Array.from({ length: 30 }, (_, i) => ({
  date: dago(29 - i),
  type: pick(WORKOUT_TYPES),
  duration: rnd(20, 90),
  calories: rnd(150, 650),
  steps: rnd(3000, 15000),
  heartRate: rnd(95, 165),
  label: DAYS[i % 7],
}));

// ---- SLEEP DATA (30 days) ----
export const SLEEP_DATA = Array.from({ length: 30 }, (_, i) => ({
  date: dago(29 - i),
  hours: rndF(4.5, 9.0),
  quality: pick(['Poor', 'Fair', 'Good', 'Excellent']),
  deep: rndF(0.5, 2.5),
  rem: rndF(0.8, 2.0),
  light: rndF(1.5, 4.0),
  label: DAYS[i % 7],
}));

// ---- DIET DATA (30 days) ----
export const DIET_DATA = Array.from({ length: 30 }, (_, i) => ({
  date: dago(29 - i),
  breakfast: pick(INDIAN_MEALS),
  lunch: pick(INDIAN_MEALS),
  dinner: pick(INDIAN_MEALS),
  calories: rnd(1400, 2800),
  protein: rnd(45, 130),
  carbs: rnd(150, 350),
  fat: rnd(35, 90),
  water: rndF(1.5, 3.5),
  label: DAYS[i % 7],
}));

// ---- MOOD DATA (30 days) ----
export const MOOD_DATA = Array.from({ length: 30 }, (_, i) => ({
  date: dago(29 - i),
  mood: pick(MOODS),
  stress: rnd(1, 10),
  energy: rnd(1, 10),
  meditation: rnd(0, 45),
  label: DAYS[i % 7],
}));

// ---- MONTHLY TRENDS ----
export const MONTHLY_DATA = MONTHS.map(month => ({
  month,
  avgSteps: rnd(6000, 11000),
  avgCalories: rnd(1800, 2800),
  avgSleep: rndF(6.0, 8.5),
  newUsers: rnd(20, 80),
  appointments: rnd(40, 150),
  activeUsers: rnd(200, 450),
}));

// ---- APPOINTMENTS (60) ----
export const APPOINTMENTS = Array.from({ length: 60 }, (_, i) => ({
  id: i + 1,
  user: pick(USERS).name,
  doctor: pick(DOCTORS).name,
  specialization: pick(SPECIALIZATIONS),
  date: dago(rnd(-7, 30)),
  time: `${rnd(9, 17)}:${pick(['00', '15', '30', '45'])}`,
  type: pick(['Video Call', 'In-Person', 'Phone']),
  status: pick(['Completed', 'Upcoming', 'Cancelled', 'Rescheduled']),
  fee: rnd(300, 1500),
}));

// ---- MEDICINE REMINDERS (30) ----
export const MEDICINE_DATA = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  user: pick(USERS).name,
  medicine: pick(MEDICINES),
  dosage: pick(['1 tablet', '2 tablets', '500mg', '250mg', '1000mg', '5mg', '10mg']),
  timing: pick(['Morning', 'Afternoon', 'Evening', 'Night', 'With meals', 'Before meals']),
  frequency: pick(['Once daily', 'Twice daily', 'Thrice daily', 'Weekly']),
  taken: Math.random() > 0.28,
}));

// ---- NOTIFICATIONS ----
export const NOTIFICATIONS = [
  { id: 1, type: 'appointment', msg: 'Dr. Priya Patel confirmed your appointment for tomorrow at 10:00 AM', time: '2m ago', read: false },
  { id: 2, type: 'medicine', msg: 'Time to take your evening Metformin dosage', time: '15m ago', read: false },
  { id: 3, type: 'wellness', msg: 'You completed a 7-day meditation streak! 🎉', time: '1h ago', read: true },
  { id: 4, type: 'fitness', msg: 'Congratulations! You reached 10,000 steps today', time: '3h ago', read: true },
  { id: 5, type: 'health', msg: 'Your weekly health report is ready to view', time: '5h ago', read: true },
  { id: 6, type: 'appointment', msg: 'Reminder: Dr. Rohit Sharma at 3:00 PM today', time: '6h ago', read: true },
  { id: 7, type: 'medicine', msg: 'Morning reminder: Vitamin D3 and Calcium Carbonate', time: '8h ago', read: true },
  { id: 8, type: 'wellness', msg: 'Your sleep quality improved by 12% this week!', time: '1d ago', read: true },
];

// ---- BMI DISTRIBUTION (computed) ----
export function getBMIDistribution() {
  return [
    { name: 'Underweight', value: USERS.filter(u => u.bmiCategory === 'Underweight').length, color: '#06b6d4' },
    { name: 'Normal', value: USERS.filter(u => u.bmiCategory === 'Normal').length, color: '#10b981' },
    { name: 'Overweight', value: USERS.filter(u => u.bmiCategory === 'Overweight').length, color: '#f59e0b' },
    { name: 'Obese', value: USERS.filter(u => u.bmiCategory === 'Obese').length, color: '#ef4444' },
  ];
}

export function getGoalDistribution() {
  return FITNESS_GOALS.map(g => ({
    goal: g.length > 14 ? g.slice(0, 13) + '…' : g,
    count: USERS.filter(u => u.goal === g).length,
  }));
}

// ---- DEMO LOGIN ACCOUNTS ----
export const DEMO_ACCOUNTS = {
  'admin@health.com': { password: 'admin123', role: 'admin', name: 'Admin User', color: '#6366f1' },
  'doctor@health.com': { password: 'doctor123', role: 'doctor', name: 'Dr. Priya Patel', color: '#10b981' },
  'user@health.com': { password: 'user123', role: 'user', name: 'Aarav Shah', color: '#f59e0b' },
};
