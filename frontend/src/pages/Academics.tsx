import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { 
  Building2, BookOpen, Layers, Plus, Trash2 
} from 'lucide-react';
import { 
  Card, CardContent, Tabs, Tab, Button, TextField, 
  Table, TableBody, TableCell, TableContainer, TableHead, 
  TableRow, Paper, Dialog, DialogTitle, DialogContent, DialogActions,
  Select, MenuItem, InputLabel, FormControl, Alert
} from '@mui/material';

export const Academics: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [departments, setDepartments] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Dialog states
  const [openDept, setOpenDept] = useState(false);
  const [openCourse, setOpenCourse] = useState(false);
  const [openSubject, setOpenSubject] = useState(false);

  // Form states
  const [deptForm, setDeptForm] = useState({ name: '', code: '', description: '' });
  const [courseForm, setCourseForm] = useState({ name: '', code: '', departmentId: '', durationSemesters: 8 });
  const [subjectForm, setSubjectForm] = useState({ name: '', code: '', credits: 3, departmentId: '' });

  const fetchData = async () => {
    setError(null);
    try {
      const [deptRes, courseRes, subjectRes] = await Promise.all([
        api.get('/academics/departments'),
        api.get('/academics/courses'),
        api.get('/academics/subjects')
      ]);
      setDepartments(deptRes.data);
      setCourses(courseRes.data);
      setSubjects(subjectRes.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch academic data');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddDept = async () => {
    try {
      await api.post('/academics/departments', deptForm);
      setOpenDept(false);
      setDeptForm({ name: '', code: '', description: '' });
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add department');
    }
  };

  const handleAddCourse = async () => {
    try {
      await api.post('/academics/courses', courseForm);
      setOpenCourse(false);
      setCourseForm({ name: '', code: '', departmentId: '', durationSemesters: 8 });
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add course');
    }
  };

  const handleAddSubject = async () => {
    try {
      await api.post('/academics/subjects', subjectForm);
      setOpenSubject(false);
      setSubjectForm({ name: '', code: '', credits: 3, departmentId: '' });
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add subject');
    }
  };

  const handleDelete = async (url: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await api.delete(url);
        fetchData();
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to delete item');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Curriculum & Academics</h1>
          <p className="text-xs text-slate-500">Configure university branches, departments, and course subjects</p>
        </div>
        <div className="flex gap-2">
          {activeTab === 0 && (
            <Button variant="contained" className="bg-indigo-600 hover:bg-indigo-700 gap-2" onClick={() => setOpenDept(true)}>
              <Plus size={16} /> Department
            </Button>
          )}
          {activeTab === 1 && (
            <Button variant="contained" className="bg-indigo-600 hover:bg-indigo-700 gap-2" onClick={() => setOpenCourse(true)}>
              <Plus size={16} /> Course
            </Button>
          )}
          {activeTab === 2 && (
            <Button variant="contained" className="bg-indigo-600 hover:bg-indigo-700 gap-2" onClick={() => setOpenSubject(true)}>
              <Plus size={16} /> Subject
            </Button>
          )}
        </div>
      </div>

      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}

      <Card className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800">
        <Tabs value={activeTab} onChange={(_, val) => setActiveTab(val)} className="border-b border-slate-200 dark:border-slate-700 px-4">
          <Tab label="Departments" icon={<Building2 size={16} />} iconPosition="start" />
          <Tab label="Courses" icon={<Layers size={16} />} iconPosition="start" />
          <Tab label="Subjects" icon={<BookOpen size={16} />} iconPosition="start" />
        </Tabs>

        <CardContent className="p-6">
          {activeTab === 0 && (
            <TableContainer component={Paper} elevation={0} className="border border-slate-200 dark:border-slate-700 dark:bg-slate-800">
              <Table>
                <TableHead className="bg-slate-100/50 dark:bg-slate-700/30">
                  <TableRow>
                    <TableCell className="font-semibold">Code</TableCell>
                    <TableCell className="font-semibold">Department Name</TableCell>
                    <TableCell className="font-semibold">Description</TableCell>
                    <TableCell className="font-semibold" align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {departments.map((dept) => (
                    <TableRow key={dept.id}>
                      <TableCell className="font-medium text-indigo-500">{dept.code}</TableCell>
                      <TableCell>{dept.name}</TableCell>
                      <TableCell>{dept.description || 'No description provided'}</TableCell>
                      <TableCell align="right">
                        <IconButton color="error" onClick={() => handleDelete(`/academics/departments/${dept.id}`)}>
                          <Trash2 size={16} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                  {departments.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={4} align="center">No departments created yet.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {activeTab === 1 && (
            <TableContainer component={Paper} elevation={0} className="border border-slate-200 dark:border-slate-700 dark:bg-slate-800">
              <Table>
                <TableHead className="bg-slate-100/50 dark:bg-slate-700/30">
                  <TableRow>
                    <TableCell className="font-semibold">Code</TableCell>
                    <TableCell className="font-semibold">Course Name</TableCell>
                    <TableCell className="font-semibold">Department</TableCell>
                    <TableCell className="font-semibold">Duration (Semesters)</TableCell>
                    <TableCell className="font-semibold" align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {courses.map((course) => (
                    <TableRow key={course.id}>
                      <TableCell className="font-medium text-indigo-500">{course.code}</TableCell>
                      <TableCell>{course.name}</TableCell>
                      <TableCell>{course.departmentName}</TableCell>
                      <TableCell>{course.durationSemesters} Semesters</TableCell>
                      <TableCell align="right">
                        <IconButton color="error" onClick={() => handleDelete(`/academics/courses/${course.id}`)}>
                          <Trash2 size={16} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                  {courses.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} align="center">No courses created yet.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {activeTab === 2 && (
            <TableContainer component={Paper} elevation={0} className="border border-slate-200 dark:border-slate-700 dark:bg-slate-800">
              <Table>
                <TableHead className="bg-slate-100/50 dark:bg-slate-700/30">
                  <TableRow>
                    <TableCell className="font-semibold">Code</TableCell>
                    <TableCell className="font-semibold">Subject Title</TableCell>
                    <TableCell className="font-semibold">Credits</TableCell>
                    <TableCell className="font-semibold">Department</TableCell>
                    <TableCell className="font-semibold" align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {subjects.map((sub) => (
                    <TableRow key={sub.id}>
                      <TableCell className="font-medium text-indigo-500">{sub.code}</TableCell>
                      <TableCell>{sub.name}</TableCell>
                      <TableCell>{sub.credits} Credits</TableCell>
                      <TableCell>{sub.departmentName}</TableCell>
                      <TableCell align="right">
                        <IconButton color="error" onClick={() => handleDelete(`/academics/subjects/${sub.id}`)}>
                          <Trash2 size={16} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                  {subjects.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} align="center">No subjects created yet.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* DEPARTMENT MODAL */}
      <Dialog open={openDept} onClose={() => setOpenDept(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add New Department</DialogTitle>
        <DialogContent className="space-y-4 pt-4">
          <TextField 
            fullWidth label="Department Name" 
            value={deptForm.name} 
            onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })} 
          />
          <TextField 
            fullWidth label="Department Code (e.g. CSE)" 
            value={deptForm.code} 
            onChange={(e) => setDeptForm({ ...deptForm, code: e.target.value })} 
          />
          <TextField 
            fullWidth label="Description" multiline rows={3} 
            value={deptForm.description} 
            onChange={(e) => setDeptForm({ ...deptForm, description: e.target.value })} 
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDept(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddDept} className="bg-indigo-600 hover:bg-indigo-700">Add</Button>
        </DialogActions>
      </Dialog>

      {/* COURSE MODAL */}
      <Dialog open={openCourse} onClose={() => setOpenCourse(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add New Course</DialogTitle>
        <DialogContent className="space-y-4 pt-4">
          <TextField 
            fullWidth label="Course Name (e.g. B.Tech Computer Science)" 
            value={courseForm.name} 
            onChange={(e) => setCourseForm({ ...courseForm, name: e.target.value })} 
          />
          <TextField 
            fullWidth label="Course Code (e.g. CS)" 
            value={courseForm.code} 
            onChange={(e) => setCourseForm({ ...courseForm, code: e.target.value })} 
          />
          <FormControl fullWidth>
            <InputLabel>Department</InputLabel>
            <Select 
              label="Department"
              value={courseForm.departmentId} 
              onChange={(e) => setCourseForm({ ...courseForm, departmentId: e.target.value })}
            >
              {departments.map((d) => (
                <MenuItem key={d.id} value={d.id}>{d.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCourse(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddCourse} className="bg-indigo-600 hover:bg-indigo-700">Add</Button>
        </DialogActions>
      </Dialog>

      {/* SUBJECT MODAL */}
      <Dialog open={openSubject} onClose={() => setOpenSubject(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add New Subject</DialogTitle>
        <DialogContent className="space-y-4 pt-4">
          <TextField 
            fullWidth label="Subject Name" 
            value={subjectForm.name} 
            onChange={(e) => setSubjectForm({ ...subjectForm, name: e.target.value })} 
          />
          <TextField 
            fullWidth label="Subject Code" 
            value={subjectForm.code} 
            onChange={(e) => setSubjectForm({ ...subjectForm, code: e.target.value })} 
          />
          <TextField 
            fullWidth label="Credits" type="number"
            value={subjectForm.credits} 
            onChange={(e) => setSubjectForm({ ...subjectForm, credits: parseInt(e.target.value) || 3 })} 
          />
          <FormControl fullWidth>
            <InputLabel>Department</InputLabel>
            <Select 
              label="Department"
              value={subjectForm.departmentId} 
              onChange={(e) => setSubjectForm({ ...subjectForm, departmentId: e.target.value })}
            >
              {departments.map((d) => (
                <MenuItem key={d.id} value={d.id}>{d.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSubject(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddSubject} className="bg-indigo-600 hover:bg-indigo-700">Add</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

// Add standard wrapper so that Table components compile easily
const IconButton = Button;
