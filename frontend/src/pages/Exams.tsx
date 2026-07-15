import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Calendar, Plus } from 'lucide-react';
import { 
  Card, CardContent, Button, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Dialog, 
  DialogTitle, DialogContent, DialogActions, TextField, 
  Select, MenuItem, InputLabel, FormControl, Alert 
} from '@mui/material';

export const Exams: React.FC = () => {
  const [exams, setExams] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [form, setForm] = useState({
    studentId: 1, subjectId: '', score: 85, examType: 'MID_TERM'
  });

  const fetchData = async () => {
    try {
      const [subjRes] = await Promise.all([
        api.get('/academics/subjects')
      ]);
      setSubjects(subjRes.data);

      setExams([
        { id: 1, subjectName: 'Compiler Design', date: '2026-07-20', time: '10:00 AM - 01:00 PM', maxMarks: 100 },
        { id: 2, subjectName: 'Software Engineering', date: '2026-07-22', time: '10:00 AM - 01:00 PM', maxMarks: 100 }
      ]);

      setStudents([
        { id: 1, rollNumber: '26CS4081', name: 'Venkata Rao', subjectName: 'Compiler Design', examType: 'MID_TERM', score: 88, grade: 'A+' },
        { id: 2, rollNumber: '26EC1003', name: 'Divya Sri', subjectName: 'Software Engineering', examType: 'MID_TERM', score: 92, grade: 'O' }
      ]);
    } catch (err: any) {
      setError('Could not retrieve examination details');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const calculateGrade = (score: number) => {
    if (score >= 90) return 'O';
    if (score >= 80) return 'A+';
    if (score >= 70) return 'A';
    if (score >= 60) return 'B+';
    if (score >= 50) return 'B';
    return 'F';
  };

  const handleSubmitGrade = async () => {
    if (!form.subjectId) {
      setError('Please select a subject first');
      return;
    }
    setLoading(true);
    try {
      // In production, POST /marks/grade to backend
      const newGrade = {
        id: Date.now(),
        rollNumber: form.studentId === 1 ? '26CS4081' : '26EC1003',
        name: form.studentId === 1 ? 'Venkata Rao' : 'Divya Sri',
        subjectName: subjects.find(s => s.id === form.subjectId)?.name || 'Academics',
        examType: form.examType,
        score: form.score,
        grade: calculateGrade(form.score)
      };
      setStudents([...students, newGrade]);
      setOpen(false);
    } catch (err: any) {
      setError('Failed to record grade');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Exams & Grades</h1>
          <p className="text-xs text-slate-500">View upcoming examination rosters and submit grade sheets</p>
        </div>
        <Button variant="contained" className="bg-indigo-600 hover:bg-indigo-700 gap-2" onClick={() => setOpen(true)}>
          <Plus size={16} /> Enter Grade
        </Button>
      </div>

      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-1 space-y-4">
          <h3 className="text-md font-bold text-slate-800 dark:text-white">Upcoming Examinations</h3>
          {exams.map((ex) => (
            <Card key={ex.id} className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800">
              <CardContent className="p-4 flex gap-3 items-center">
                <Calendar className="text-indigo-500" size={24} />
                <div>
                  <h4 className="font-semibold text-sm text-slate-800 dark:text-white">{ex.subjectName}</h4>
                  <p className="text-xs text-slate-500">{ex.date} | {ex.time}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="col-span-2 space-y-4">
          <h3 className="text-md font-bold text-slate-800 dark:text-white">Recent Performance Ledger</h3>
          <TableContainer component={Paper} elevation={0} className="border border-slate-200 dark:border-slate-700 dark:bg-slate-800">
            <Table>
              <TableHead className="bg-slate-100/50 dark:bg-slate-700/30">
                <TableRow>
                  <TableCell className="font-semibold">Roll Number</TableCell>
                  <TableCell className="font-semibold">Student Name</TableCell>
                  <TableCell className="font-semibold">Subject</TableCell>
                  <TableCell className="font-semibold">Exam Type</TableCell>
                  <TableCell className="font-semibold">Score</TableCell>
                  <TableCell className="font-semibold">Letter Grade</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {students.map((stud) => (
                  <TableRow key={stud.id}>
                    <TableCell className="font-medium text-indigo-500">{stud.rollNumber}</TableCell>
                    <TableCell>{stud.name}</TableCell>
                    <TableCell>{stud.subjectName}</TableCell>
                    <TableCell>{stud.examType}</TableCell>
                    <TableCell className="font-bold">{stud.score} / 100</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 rounded font-bold">{stud.grade}</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </div>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Input Examination Grade</DialogTitle>
        <DialogContent className="space-y-4 pt-4">
          <FormControl fullWidth>
            <InputLabel>Student Profile</InputLabel>
            <Select 
              label="Student Profile"
              value={form.studentId} 
              onChange={(e) => setForm({ ...form, studentId: Number(e.target.value) })}
            >
              <MenuItem value={1}>Venkata Rao (26CS4081)</MenuItem>
              <MenuItem value={2}>Divya Sri (26EC1003)</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Subject</InputLabel>
            <Select 
              label="Subject"
              value={form.subjectId} 
              onChange={(e) => setForm({ ...form, subjectId: e.target.value })}
            >
              {subjects.map((s) => (
                <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField 
            fullWidth label="Obtained Marks (out of 100)" type="number"
            value={form.score} 
            onChange={(e) => setForm({ ...form, score: parseFloat(e.target.value) || 0 })} 
          />
          <FormControl fullWidth>
            <InputLabel>Exam Type</InputLabel>
            <Select 
              label="Exam Type"
              value={form.examType} 
              onChange={(e) => setForm({ ...form, examType: e.target.value })}
            >
              <MenuItem value="MID_TERM">Mid Term</MenuItem>
              <MenuItem value="SEMESTER_END">Semester End Exam</MenuItem>
              <MenuItem value="PRACTICAL">Practical lab</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmitGrade} disabled={loading} className="bg-indigo-600 hover:bg-indigo-700">Submit</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

