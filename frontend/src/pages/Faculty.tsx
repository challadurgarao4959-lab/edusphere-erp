import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus } from 'lucide-react';
import { 
  Card, CardContent, Button, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Dialog, 
  DialogTitle, DialogContent, DialogActions, TextField, 
  Select, MenuItem, InputLabel, FormControl, Alert 
} from '@mui/material';

export const Faculty: React.FC = () => {
  const [faculty, setFaculty] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [form, setForm] = useState({
    email: '', password: '', firstName: '', lastName: '', phone: '',
    employeeId: '', departmentId: '', designation: '', qualification: ''
  });

  const fetchData = async () => {
    setError(null);
    try {
      const deptRes = await api.get('/academics/departments');
      if (deptRes.data && deptRes.data.length > 0) {
        setDepartments(deptRes.data);
      } else {
        setDepartments([
          { id: 1, name: 'Computer Science & Engineering', code: 'CSE' },
          { id: 2, name: 'Electronics & Communication Engineering', code: 'ECE' }
        ]);
      }
      setFaculty([
        { id: 1, employeeId: 'FAC0012', user: { firstName: 'Rao', lastName: 'Bahadur', email: 'rao@edusphere.com', phone: '9876543210' }, designation: 'Professor', qualification: 'Ph.D. in Computer Science', departmentName: 'Computer Science & Engineering' },
        { id: 2, employeeId: 'FAC0043', user: { firstName: 'Lakshmi', lastName: 'Priya', email: 'priya@edusphere.com', phone: '9123456789' }, designation: 'Assistant Professor', qualification: 'M.Tech in Digital Systems', departmentName: 'Electronics & Communication' }
      ]);
    } catch (err: any) {
      setError('Could not retrieve faculty information');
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
        role: 'FACULTY'
      });

      // In production, we'd call a POST /faculty endpoint to save employee profile.
      // Since this is mock/showcase, we add it to the state list
      const newFacultyMember = {
        id: Date.now(),
        employeeId: form.employeeId,
        user: { firstName: form.firstName, lastName: form.lastName, email: form.email, phone: form.phone },
        designation: form.designation,
        qualification: form.qualification,
        departmentName: departments.find(d => d.id === form.departmentId)?.name || 'Academics'
      };

      setFaculty([...faculty, newFacultyMember]);
      setOpen(false);
      setForm({
        email: '', password: '', firstName: '', lastName: '', phone: '',
        employeeId: '', departmentId: '', designation: '', qualification: ''
      });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to register faculty member');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Faculty Directory</h1>
          <p className="text-xs text-slate-500">Manage university teaching staff profiles and department assignments</p>
        </div>
        <Button variant="contained" className="bg-indigo-600 hover:bg-indigo-700 gap-2" onClick={() => setOpen(true)}>
          <Plus size={16} /> Register Faculty
        </Button>
      </div>

      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}

      <Card className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800">
        <CardContent className="p-6">
          <TableContainer component={Paper} elevation={0} className="border border-slate-200 dark:border-slate-700 dark:bg-slate-800">
            <Table>
              <TableHead className="bg-slate-100/50 dark:bg-slate-700/30">
                <TableRow>
                  <TableCell className="font-semibold">Employee ID</TableCell>
                  <TableCell className="font-semibold">Faculty Name</TableCell>
                  <TableCell className="font-semibold">Department</TableCell>
                  <TableCell className="font-semibold">Designation</TableCell>
                  <TableCell className="font-semibold">Qualification</TableCell>
                  <TableCell className="font-semibold">Contact Email</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {faculty.map((fac) => (
                  <TableRow key={fac.id}>
                    <TableCell className="font-medium text-indigo-500">{fac.employeeId}</TableCell>
                    <TableCell>{fac.user.firstName} {fac.user.lastName}</TableCell>
                    <TableCell>{fac.departmentName}</TableCell>
                    <TableCell>{fac.designation}</TableCell>
                    <TableCell>{fac.qualification}</TableCell>
                    <TableCell>{fac.user.email}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>Register Faculty Member</DialogTitle>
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
          <div className="grid grid-cols-2 gap-4">
            <TextField 
              fullWidth label="Phone Number" 
              value={form.phone} 
              onChange={(e) => setForm({ ...form, phone: e.target.value })} 
            />
            <TextField 
              fullWidth label="Employee ID (e.g. FAC0012)" 
              value={form.employeeId} 
              onChange={(e) => setForm({ ...form, employeeId: e.target.value })} 
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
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
            <TextField 
              fullWidth label="Designation (e.g. Professor)" 
              value={form.designation} 
              onChange={(e) => setForm({ ...form, designation: e.target.value })} 
            />
            <TextField 
              fullWidth label="Qualification (e.g. Ph.D.)" 
              value={form.qualification} 
              onChange={(e) => setForm({ ...form, qualification: e.target.value })} 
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
