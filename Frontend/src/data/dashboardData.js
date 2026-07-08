/**
 * ExamSphere — centralized realistic mock data.
 * Everything the dashboard renders is derived from this file so the demo
 * stays consistent and is trivial to swap for a real API later.
 */

export const student = {
  name: 'Aarav Mehta',
  firstName: 'Aarav',
  role: 'B.Tech · Computer Science · Year 3',
  studentId: 'CS21-0489',
  email: 'aarav.mehta@examsphere.edu',
  avatar:
    'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200&h=200&fit=crop&crop=faces',
  classRank: 4,
  totalStudents: 320
}

export const motivationalQuotes = [
  'Success is the sum of small efforts repeated day in and day out.',
  'Discipline is the bridge between goals and accomplishment.',
  'Every expert was once a beginner. Keep going.',
  'The future depends on what you do today.',
  'Push yourself, because no one else is going to do it for you.'
]

// The next exam the countdown timer targets. Kept as a fixed offset builder so
// the timer always shows a live, sensible countdown regardless of the date.
export function getNextExamDate() {
  const d = new Date()
  d.setDate(d.getDate() + 2)
  d.setHours(10, 30, 0, 0)
  return d
}

export const stats = [
  {
    id: 'total',
    label: 'Total Exams',
    value: 48,
    suffix: '',
    icon: 'FileText',
    trend: 12,
    trendUp: true,
    accent: 'blue',
    caption: 'this semester'
  },
  {
    id: 'completed',
    label: 'Completed',
    value: 36,
    suffix: '',
    icon: 'CheckCircle2',
    trend: 8,
    trendUp: true,
    accent: 'green',
    caption: 'exams done'
  },
  {
    id: 'upcoming',
    label: 'Upcoming',
    value: 12,
    suffix: '',
    icon: 'CalendarClock',
    trend: 3,
    trendUp: true,
    accent: 'orange',
    caption: 'scheduled soon'
  },
  {
    id: 'average',
    label: 'Average Score',
    value: 87.4,
    suffix: '%',
    icon: 'Target',
    trend: 4.2,
    trendUp: true,
    accent: 'yellow',
    caption: 'vs last month'
  },
  {
    id: 'rank',
    label: 'Class Rank',
    value: 4,
    prefix: '#',
    suffix: '',
    icon: 'Trophy',
    trend: 2,
    trendUp: true,
    accent: 'red',
    caption: 'moved up 2'
  },
  {
    id: 'attendance',
    label: 'Attendance',
    value: 96,
    suffix: '%',
    icon: 'CalendarCheck',
    trend: 1.5,
    trendUp: true,
    accent: 'blue',
    caption: 'this term'
  }
]

export const weeklyPerformance = [
  { day: 'Mon', score: 72, average: 65 },
  { day: 'Tue', score: 80, average: 68 },
  { day: 'Wed', score: 76, average: 70 },
  { day: 'Thu', score: 88, average: 72 },
  { day: 'Fri', score: 84, average: 71 },
  { day: 'Sat', score: 92, average: 75 },
  { day: 'Sun', score: 89, average: 74 }
]

export const subjectScores = [
  { subject: 'Maths', score: 91, fullMark: 100 },
  { subject: 'Physics', score: 84, fullMark: 100 },
  { subject: 'DSA', score: 95, fullMark: 100 },
  { subject: 'DBMS', score: 79, fullMark: 100 },
  { subject: 'OS', score: 88, fullMark: 100 },
  { subject: 'Networks', score: 82, fullMark: 100 }
]

export const monthlyGrowth = [
  { month: 'Jan', score: 68 },
  { month: 'Feb', score: 72 },
  { month: 'Mar', score: 75 },
  { month: 'Apr', score: 79 },
  { month: 'May', score: 83 },
  { month: 'Jun', score: 87 },
  { month: 'Jul', score: 91 }
]

export const completionData = [
  { name: 'Completed', value: 36, color: '#1A56C4' },
  { name: 'In Progress', value: 8, color: '#F47C20' },
  { name: 'Not Started', value: 4, color: '#E3E8F0' }
]

export const upcomingExams = [
  {
    id: 1,
    subject: 'Data Structures & Algorithms',
    code: 'CS301',
    date: 'Jul 04, 2026',
    time: '10:30 AM',
    duration: '90 min',
    difficulty: 'Hard',
    questions: 45,
    locked: false
  },
  {
    id: 2,
    subject: 'Operating Systems',
    code: 'CS302',
    date: 'Jul 07, 2026',
    time: '02:00 PM',
    duration: '60 min',
    difficulty: 'Medium',
    questions: 30,
    locked: false
  },
  {
    id: 3,
    subject: 'Database Management',
    code: 'CS303',
    date: 'Jul 11, 2026',
    time: '11:00 AM',
    duration: '75 min',
    difficulty: 'Medium',
    questions: 35,
    locked: true
  },
  {
    id: 4,
    subject: 'Computer Networks',
    code: 'CS304',
    date: 'Jul 15, 2026',
    time: '09:30 AM',
    duration: '60 min',
    difficulty: 'Easy',
    questions: 25,
    locked: true
  }
]

export const recentResults = [
  {
    id: 1,
    subject: 'Discrete Mathematics',
    code: 'MA201',
    marks: 92,
    total: 100,
    percentage: 92,
    rank: 3,
    status: 'Pass'
  },
  {
    id: 2,
    subject: 'Web Technologies',
    code: 'CS215',
    marks: 88,
    total: 100,
    percentage: 88,
    rank: 6,
    status: 'Pass'
  },
  {
    id: 3,
    subject: 'Digital Logic',
    code: 'EC110',
    marks: 74,
    total: 100,
    percentage: 74,
    rank: 18,
    status: 'Pass'
  },
  {
    id: 4,
    subject: 'Probability & Statistics',
    code: 'MA204',
    marks: 39,
    total: 100,
    percentage: 39,
    rank: 142,
    status: 'Fail'
  },
  {
    id: 5,
    subject: 'Software Engineering',
    code: 'CS220',
    marks: 95,
    total: 100,
    percentage: 95,
    rank: 1,
    status: 'Pass'
  }
]

export const leaderboard = [
  { id: 1, rank: 1, name: 'Ishaan Kapoor', score: 96.8, avatar: 'IK', movement: 0 },
  { id: 2, rank: 2, name: 'Diya Sharma', score: 95.2, avatar: 'DS', movement: 1 },
  { id: 3, rank: 3, name: 'Rohan Verma', score: 93.7, avatar: 'RV', movement: -1 },
  { id: 4, rank: 4, name: 'Aarav Mehta', score: 92.4, avatar: 'AM', movement: 2, isCurrentUser: true },
  { id: 5, rank: 5, name: 'Sara Ali', score: 91.1, avatar: 'SA', movement: 0 },
  { id: 6, rank: 6, name: 'Kabir Nair', score: 90.3, avatar: 'KN', movement: -2 },
  { id: 7, rank: 7, name: 'Ananya Rao', score: 89.6, avatar: 'AR', movement: 3 }
]

export const achievements = [
  { id: 1, title: 'Top Scorer', desc: 'Ranked #1 in Software Engineering', icon: 'Crown', unlocked: true, color: 'yellow' },
  { id: 2, title: 'Perfect Attendance', desc: '96% attendance this term', icon: 'CalendarCheck', unlocked: true, color: 'blue' },
  { id: 3, title: 'Fast Learner', desc: 'Finished 5 exams early', icon: 'Zap', unlocked: true, color: 'orange' },
  { id: 4, title: 'Consistency Master', desc: '30-day study streak', icon: 'Flame', unlocked: true, color: 'red' },
  { id: 5, title: 'Exam Champion', desc: 'Win 10 top-3 finishes', icon: 'Medal', unlocked: false, color: 'blue', progress: 70 },
  { id: 6, title: 'Century Club', desc: 'Score 100% in any exam', icon: 'Star', unlocked: false, color: 'yellow', progress: 95 }
]

export const notifications = [
  {
    id: 1,
    title: 'Exam scheduled',
    message: 'Data Structures & Algorithms exam is on Jul 04, 10:30 AM.',
    time: '12 min ago',
    type: 'exam',
    read: false
  },
  {
    id: 2,
    title: 'Result published',
    message: 'Your Software Engineering result is out — you ranked #1!',
    time: '1 hour ago',
    type: 'result',
    read: false
  },
  {
    id: 3,
    title: 'New achievement',
    message: 'You unlocked the "Consistency Master" badge.',
    time: '3 hours ago',
    type: 'achievement',
    read: false
  },
  {
    id: 4,
    title: 'Hall ticket ready',
    message: 'Download your hall ticket for the upcoming OS exam.',
    time: 'Yesterday',
    type: 'system',
    read: true
  },
  {
    id: 5,
    title: 'Faculty message',
    message: 'Prof. Nanda shared revision notes for DBMS.',
    time: '2 days ago',
    type: 'message',
    read: true
  }
]

export const progressTrackers = [
  { id: 1, label: 'Course Completion', value: 78, color: 'blue' },
  { id: 2, label: 'Exam Completion', value: 75, color: 'orange' },
  { id: 3, label: 'Subject Mastery', value: 64, color: 'yellow' }
]

// Calendar events keyed by day-of-month for the current month view.
export const calendarEvents = [
  { day: 4, type: 'exam', label: 'DSA Exam' },
  { day: 7, type: 'exam', label: 'OS Exam' },
  { day: 11, type: 'deadline', label: 'DBMS Assignment Due' },
  { day: 15, type: 'exam', label: 'Networks Exam' },
  { day: 20, type: 'notice', label: 'Result Declaration' },
  { day: 25, type: 'deadline', label: 'Project Submission' }
]

export const quickActions = [
  { id: 'start', label: 'Start Exam', icon: 'PlayCircle', color: 'blue' },
  { id: 'hallticket', label: 'Hall Ticket', icon: 'Ticket', color: 'orange' },
  { id: 'results', label: 'View Results', icon: 'BarChart3', color: 'yellow' },
  { id: 'certificate', label: 'Certificate', icon: 'Award', color: 'red' },
  { id: 'profile', label: 'Edit Profile', icon: 'UserCog', color: 'blue' },
  { id: 'faculty', label: 'Contact Faculty', icon: 'MessageSquare', color: 'green' }
]
