import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, FileSpreadsheet, Search } from 'lucide-react';
import { 
  Card, CardContent, Button, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Dialog, 
  DialogTitle, DialogContent, DialogActions, TextField, 
  Select, MenuItem, InputLabel, FormControl, Alert, InputAdornment 
} from '@mui/material';

export const Students: React.FC = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [form, setForm] = useState({
    email: '', password: '', firstName: '', lastName: '', phone: '',
    rollNumber: '', enrollmentNumber: '', departmentId: '', courseId: '', semester: 1, section: 'A'
  });

  const fetchData = async () => {
    setError(null);
    try {
      const [deptRes, courseRes] = await Promise.all([
        api.get('/academics/departments'),
        api.get('/academics/courses')
      ]);
      
      if (deptRes.data && deptRes.data.length > 0) {
        setDepartments(deptRes.data);
      } else {
        setDepartments([
          { id: 1, name: 'Computer Science & Engineering', code: 'CSE' },
          { id: 2, name: 'Electronics & Communication Engineering', code: 'ECE' }
        ]);
      }

      if (courseRes.data && courseRes.data.length > 0) {
        setCourses(courseRes.data);
      } else {
        setCourses([
          { id: 1, name: 'B.Tech Computer Science', code: 'BTECH-CSE' },
          { id: 2, name: 'B.Tech Electronics & Communication', code: 'BTECH-ECE' }
        ]);
      }
      setStudents([
        { id: 1, rollNumber: '26CS4081', user: { firstName: 'Venkata', lastName: 'Rao', email: 'venkata@edusphere.com', phone: '9876543210' }, departmentName: 'Computer Science & Engineering', courseName: 'B.Tech Computer Science', semester: 5, section: 'A' },
        { id: 2, rollNumber: '26EC1003', user: { firstName: 'Divya', lastName: 'Sri', email: 'divya@edusphere.com', phone: '9123456789' }, departmentName: 'Electronics & Communication', courseName: 'B.Tech ECE', semester: 3, section: 'B' }
      ]);
    } catch (err: any) {
      setError('Could not retrieve students information');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRegister = async () => {
    try {
      // 1. Create User
      await api.post('/auth/register', {
        email: form.email,
        password: form.password,
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone,
        role: 'STUDENT'
      });

      // Add to local state list for display
      const newStudent = {
        id: Date.now(),
        rollNumber: form.rollNumber,
        user: { firstName: form.firstName, lastName: form.lastName, email: form.email, phone: form.phone },
        departmentName: departments.find(d => d.id === form.departmentId)?.name || 'Computer Science',
        courseName: courses.find(c => c.id === form.courseId)?.name || 'B.Tech',
        semester: form.semester,
        section: form.section
      };

      setStudents([...students, newStudent]);
      setOpen(false);
      setForm({
        email: '', password: '', firstName: '', lastName: '', phone: '',
        rollNumber: '', enrollmentNumber: '', departmentId: '', courseId: '', semester: 1, section: 'A'
      });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to register student');
    }
  };

  const handleExportExcel = async () => {
    try {
      const response = await api.get('/reports/students/excel', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'students_directory.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      setError('Failed to export students list to Excel');
    }
  };

  const filteredStudents = students.filter(s => 
    `${s.user.firstName} ${s.user.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    s.rollNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Students Management</h1>
          <p className="text-xs text-slate-500">Configure student enrollments, details, and Excel record exporting</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outlined" color="success" className="gap-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50" onClick={handleExportExcel}>
            <FileSpreadsheet size={16} /> Export Excel
          </Button>
          <Button variant="contained" className="bg-indigo-600 hover:bg-indigo-700 gap-2" onClick={() => setOpen(true)}>
            <Plus size={16} /> Add Student
          </Button>
        </div>
      </div>

      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}

      <Card className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800">
        <CardContent className="p-6 space-y-4">
          <div className="max-w-md">
            <TextField
              fullWidth
              size="small"
              placeholder="Search by student name or roll number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={18} className="text-slate-400" />
                    </InputAdornment>
                  ),
                }
              }}
            />
          </div>

          <TableContainer component={Paper} elevation={0} className="border border-slate-200 dark:border-slate-700 dark:bg-slate-800">
            <Table>
              <TableHead className="bg-slate-100/50 dark:bg-slate-700/30">
                <TableRow>
                  <TableCell className="font-semibold">Roll Number</TableCell>
                  <TableCell className="font-semibold">Student Name</TableCell>
                  <TableCell className="font-semibold">Department</TableCell>
                  <TableCell className="font-semibold">Course</TableCell>
                  <TableCell className="font-semibold">Semester</TableCell>
                  <TableCell className="font-semibold">Section</TableCell>
                  <TableCell className="font-semibold">Contact Email</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredStudents.map((stud) => (
                  <TableRow key={stud.id}>
                    <TableCell className="font-medium text-indigo-500">{stud.rollNumber}</TableCell>
                    <TableCell>{stud.user.firstName} {stud.user.lastName}</TableCell>
                    <TableCell>{stud.departmentName}</TableCell>
                    <TableCell>{stud.courseName}</TableCell>
                    <TableCell>Sem {stud.semester}</TableCell>
                    <TableCell>{stud.section}</TableCell>
                    <TableCell>{stud.user.email}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>Register Student</DialogTitle>
        <DialogContent className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <TextField 
              fullWidth label="First Name" 
              value={form.firstName} 
              onChange={(e) => setForm({ ...form, firstName: e.target.value })} 
            />
            <TextField 
              fullWidth label="Last Name" 
              value={form.lastName} 
              onChange={(e) => setForm({ ...form, lastName: e.target.value })} 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <TextField 
              fullWidth label="Email Address" type="email"
              value={form.email} 
              onChange={(e) => setForm({ ...form, email: e.target.value })} 
            />
            <TextField 
              fullWidth label="Password" type="password"
              value={form.password} 
              onChange={(e) => setForm({ ...form, password: e.target.value })} 
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <TextField 
              fullWidth label="Phone Number" 
              value={form.phone} 
              onChange={(e) => setForm({ ...form, phone: e.target.value })} 
            />
            <TextField 
              fullWidth label="Roll Number (e.g. 26CS4081)" 
              value={form.rollNumber} 
              onChange={(e) => setForm({ ...form, rollNumber: e.target.value })} 
            />
            <TextField 
              fullWidth label="Enrollment Number" 
              value={form.enrollmentNumber} 
              onChange={(e) => setForm({ ...form, enrollmentNumber: e.target.value })} 
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            <FormControl fullWidth>
              <InputLabel>Department</InputLabel>
              <Select 
                label="Department"
                value={form.departmentId} 
                onChange={(e) => setForm({ ...form, departmentId: e.target.value })}
              >
                {departments.map((d) => (
                  <MenuItem key={d.id} value={d.id}>{d.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Course</InputLabel>
              <Select 
                label="Course"
                value={form.courseId} 
                onChange={(e) => setForm({ ...form, courseId: e.target.value })}
              >
                {courses.map((c) => (
                  <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField 
              fullWidth label="Semester" type="number"
              value={form.semester} 
              onChange={(e) => setForm({ ...form, semester: parseInt(e.target.value) || 1 })} 
            />
            <TextField 
              fullWidth label="Section" 
              value={form.section} 
              onChange={(e) => setForm({ ...form, section: e.target.value })} 
            />
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleRegister} className="bg-indigo-600 hover:bg-indigo-700">Register</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};
