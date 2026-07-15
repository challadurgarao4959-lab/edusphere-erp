import React from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { 
  Users, Building, DollarSign, Award, BookOpen, 
  CheckCircle, Clock, AlertTriangle, Download 
} from 'lucide-react';
import { Card, CardContent, Grid, Button } from '@mui/material';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, 
  BarElement, Title, Tooltip, Legend, PointElement, 
  LineElement, ArcElement 
} from 'chart.js';

// Register ChartJS modules
ChartJS.register(
  CategoryScale, LinearScale, BarElement, PointElement, 
  LineElement, ArcElement, Title, Tooltip, Legend
);

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  // ==========================================
  // RENDER 1: ADMIN ANALYTICS PORTAL
  // ==========================================
  const renderAdminDashboard = () => {
    const stats = [
      { name: 'Total Students', value: '1,248', icon: Users, color: 'bg-indigo-500/10 text-indigo-500' },
      { name: 'Total Faculty', value: '86', icon: Users, color: 'bg-emerald-500/10 text-emerald-500' },
      { name: 'Departments', value: '12', icon: Building, color: 'bg-amber-500/10 text-amber-500' },
      { name: 'Fee Collection', value: '$245,800', icon: DollarSign, color: 'bg-rose-500/10 text-rose-500' },
    ];

    const enrollmentData = {
      labels: ['CSE', 'ECE', 'ME', 'CE', 'EEE', 'IT'],
      datasets: [{
        label: 'Students Enrolled',
        data: [420, 280, 180, 120, 150, 98],
        backgroundColor: 'rgba(99, 102, 241, 0.8)',
      }]
    };

    const financeData = {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Collections ($)',
        data: [65000, 59000, 80000, 81000, 56000, 95000],
        borderColor: 'rgb(236, 72, 153)',
        tension: 0.3,
        fill: false,
      }]
    };

    return (
      <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
        <Grid container spacing={3}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={stat.name}>
                <motion.div variants={itemVariants}>
                  <Card className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800">
                    <CardContent className="flex items-center justify-between p-6">
                      <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{stat.name}</p>
                        <h3 className="text-2xl font-bold mt-1 text-slate-800 dark:text-white">{stat.value}</h3>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.color}`}>
                        <Icon size={24} />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Card className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800 p-6">
              <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Student Density by Branch</h4>
              <div className="h-72">
                <Bar data={enrollmentData} options={{ responsive: true, maintainAspectRatio: false }} />
              </div>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Card className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800 p-6">
              <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Fee Collections Timeline</h4>
              <div className="h-72">
                <Line data={financeData} options={{ responsive: true, maintainAspectRatio: false }} />
              </div>
            </Card>
          </Grid>
        </Grid>
      </motion.div>
    );
  };

  // ==========================================
  // RENDER 2: STUDENT PORTAL
  // ==========================================
  const renderStudentDashboard = () => {
    const studentStats = [
      { name: 'Attendance Rate', value: '88.5%', icon: CheckCircle, color: 'bg-emerald-500/10 text-emerald-500' },
      { name: 'CGPA Score', value: '8.76 / 10', icon: Award, color: 'bg-indigo-500/10 text-indigo-500' },
      { name: 'Active Courses', value: '6 Subjects', icon: BookOpen, color: 'bg-amber-500/10 text-amber-500' },
      { name: 'Pending Balance', value: '$450', icon: DollarSign, color: 'bg-rose-500/10 text-rose-500' },
    ];

    const attendanceBreakdown = {
      labels: ['Attended', 'Missed'],
      datasets: [{
        data: [88.5, 11.5],
        backgroundColor: ['#10b981', '#f43f5e'],
      }]
    };

    return (
      <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
        <Grid container spacing={3}>
          {studentStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={stat.name}>
                <motion.div variants={itemVariants}>
                  <Card className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800">
                    <CardContent className="flex items-center justify-between p-6">
                      <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{stat.name}</p>
                        <h3 className="text-2xl font-bold mt-1 text-slate-800 dark:text-white">{stat.value}</h3>
                      </div>
                      <div className={`p-3 rounded-lg ${stat.color}`}>
                        <Icon size={24} />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }}>
            {/* Digital ID Card */}
            <motion.div variants={itemVariants}>
              <Card className="border border-slate-200 dark:border-slate-800 bg-gradient-to-tr from-indigo-900 via-indigo-950 to-slate-950 text-white rounded-xl shadow-xl overflow-hidden relative">
                <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl"></div>
                <CardContent className="p-8">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <h4 className="font-bold text-lg">EduSphere ERP</h4>
                      <p className="text-[10px] text-indigo-300">DIGITAL CAMPUS ID</p>
                    </div>
                    <div className="h-8 w-8 bg-white/10 rounded flex items-center justify-center font-black">E</div>
                  </div>
                  
                  <div className="flex gap-4 mb-6">
                    <div className="h-16 w-16 bg-white/20 rounded-lg flex items-center justify-center text-xl font-bold">
                      {user?.firstName?.charAt(0)}
                    </div>
                    <div>
                      <h5 className="font-bold text-md">{user?.firstName} {user?.lastName}</h5>
                      <p className="text-xs text-indigo-300">Roll: 26CS4081</p>
                      <p className="text-xs text-indigo-300">CSE - Semester V</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-end border-t border-white/10 pt-4">
                    <div>
                      <p className="text-[8px] text-indigo-400">VALID THRU</p>
                      <p className="text-xs">06/2028</p>
                    </div>
                    <Button size="small" className="text-white bg-indigo-600/30 hover:bg-indigo-600/50 text-[10px] gap-1 px-3">
                      <Download size={12} /> ID Card
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800 p-6 h-full">
              <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Timetable - Today</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 bg-slate-100 dark:bg-slate-700/30 rounded-lg">
                  <Clock size={16} className="text-indigo-500" />
                  <div>
                    <h5 className="text-sm font-semibold text-slate-700 dark:text-white">Compiler Design</h5>
                    <p className="text-xs text-slate-500">09:00 AM - 10:00 AM | Room 402</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 bg-slate-100 dark:bg-slate-700/30 rounded-lg">
                  <Clock size={16} className="text-indigo-500" />
                  <div>
                    <h5 className="text-sm font-semibold text-slate-700 dark:text-white">Software Engineering</h5>
                    <p className="text-xs text-slate-500">10:15 AM - 11:15 AM | Room 204</p>
                  </div>
                </div>
              </div>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800 p-6 h-full flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Attendance Rate</h4>
                <div className="h-44 flex items-center justify-center">
                  <Doughnut data={attendanceBreakdown} options={{ responsive: true, maintainAspectRatio: false }} />
                </div>
              </div>
            </Card>
          </Grid>
        </Grid>
      </motion.div>
    );
  };

  // ==========================================
  // RENDER 3: FACULTY PORTAL
  // ==========================================
  const renderFacultyDashboard = () => {
    return (
      <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Card className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800 p-6">
              <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Classes Scheduled Today</h4>
              <div className="space-y-4">
                <div className="p-4 border border-slate-100 dark:border-slate-700 rounded-lg flex justify-between items-center bg-slate-100/10">
                  <div>
                    <h5 className="font-semibold text-slate-800 dark:text-white">Database Systems Lab</h5>
                    <p className="text-xs text-slate-500">B.Tech CSE - Semester III | Sec B</p>
                    <p className="text-xs text-slate-500 mt-1">Time: 11:30 AM - 01:30 PM | Lab 2</p>
                  </div>
                  <Button variant="contained" size="small" className="bg-indigo-600 hover:bg-indigo-700">Record Attendance</Button>
                </div>
                <div className="p-4 border border-slate-100 dark:border-slate-700 rounded-lg flex justify-between items-center bg-slate-100/10">
                  <div>
                    <h5 className="font-semibold text-slate-800 dark:text-white">Advanced Java Programming</h5>
                    <p className="text-xs text-slate-500">B.Tech IT - Semester V | Sec A</p>
                    <p className="text-xs text-slate-500 mt-1">Time: 02:30 PM - 03:30 PM | Room 501</p>
                  </div>
                  <Button variant="contained" size="small" className="bg-indigo-600 hover:bg-indigo-700">Record Attendance</Button>
                </div>
              </div>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800 p-6 h-full flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Grading & Coursework</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle size={18} className="text-amber-500" />
                    <span className="text-sm text-slate-600 dark:text-slate-400">12 Pending Assignment Submissions</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle size={18} className="text-emerald-500" />
                    <span className="text-sm text-slate-600 dark:text-slate-400">Mid-Term grades published for CSE III</span>
                  </div>
                </div>
              </div>
            </Card>
          </Grid>
        </Grid>
      </motion.div>
    );
  };

  // Determine Dashboard View based on User Role
  if (user?.role === 'SUPER_ADMIN' || user?.role === 'COLLEGE_ADMIN') {
    return renderAdminDashboard();
  } else if (user?.role === 'STUDENT') {
    return renderStudentDashboard();
  } else {
    return renderFacultyDashboard();
  }
};
