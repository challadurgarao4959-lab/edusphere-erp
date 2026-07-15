import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Save } from 'lucide-react';
import { 
  Card, CardContent, Button, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, TextField,
  Select, MenuItem, InputLabel, FormControl, Alert, RadioGroup, FormControlLabel, Radio 
} from '@mui/material';

export const Attendance: React.FC = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState(1);
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [records, setRecords] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      const [subjectRes] = await Promise.all([
        api.get('/academics/subjects')
      ]);
      setSubjects(subjectRes.data);

      // In production, fetch list of students enrolled in this branch/subject.
      // For demonstration, list default students
      const demoStudents = [
        { id: 1, rollNumber: '26CS4081', name: 'Venkata Rao' },
        { id: 2, rollNumber: '26EC1003', name: 'Divya Sri' }
      ];
      setStudents(demoStudents);
      
      // Initialize all statuses as PRESENT by default
      const initialRecords: { [key: string]: string } = {};
      demoStudents.forEach(s => {
        initialRecords[s.id] = 'PRESENT';
      });
      setRecords(initialRecords);
    } catch (err: any) {
      setError('Could not retrieve subjects or student list');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStatusChange = (studentId: string, status: string) => {
    setRecords({
      ...records,
      [studentId]: status
    });
  };

  const handleSave = async () => {
    if (!selectedSubject) {
      setError('Please select a subject first');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Build request payloads matching backend schema
      const payload = Object.keys(records).map(studentId => ({
        studentId: parseInt(studentId),
        subjectId: parseInt(selectedSubject),
        date: attendanceDate,
        status: records[studentId],
        period: selectedPeriod,
        remarks: 'Daily attendance class registry'
      }));

      await api.post('/attendance/record-multiple', payload);
      setSuccess(true);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save attendance registry');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Attendance Registry</h1>
        <p className="text-xs text-slate-500">Record hourly class presence or audit overall department attendance reports</p>
      </div>

      {success && <Alert severity="success" onClose={() => setSuccess(false)}>Attendance registry saved successfully!</Alert>}
      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}

      <Card className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800">
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-4 gap-4 items-end">
            <FormControl fullWidth>
              <InputLabel>Subject</InputLabel>
              <Select 
                label="Subject"
                value={selectedSubject} 
                onChange={(e) => setSelectedSubject(e.target.value)}
              >
                {subjects.map((s) => (
                  <MenuItem key={s.id} value={s.id}>{s.name} ({s.code})</MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Period / Hour</InputLabel>
              <Select 
                label="Period / Hour"
                value={selectedPeriod} 
                onChange={(e) => setSelectedPeriod(Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5, 6, 7].map((p) => (
                  <MenuItem key={p} value={p}>Period {p}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Attendance Date"
              type="date"
              value={attendanceDate}
              onChange={(e: any) => setAttendanceDate(e.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
            />

            <Button 
              variant="contained" 
              className="bg-indigo-600 hover:bg-indigo-700 h-[56px] gap-2 font-semibold shadow-lg shadow-indigo-600/30"
              onClick={handleSave}
              disabled={loading}
            >
              <Save size={18} /> Save Registry
            </Button>
          </div>

          <TableContainer component={Paper} elevation={0} className="border border-slate-200 dark:border-slate-700 dark:bg-slate-800 mt-6">
            <Table>
              <TableHead className="bg-slate-100/50 dark:bg-slate-700/30">
                <TableRow>
                  <TableCell className="font-semibold">Roll Number</TableCell>
                  <TableCell className="font-semibold">Student Name</TableCell>
                  <TableCell className="font-semibold" align="center">Attendance Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium text-indigo-500">{student.rollNumber}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell align="center">
                      <RadioGroup
                        row
                        className="justify-center"
                        value={records[student.id] || 'PRESENT'}
                        onChange={(e) => handleStatusChange(student.id, e.target.value)}
                      >
                        <FormControlLabel value="PRESENT" control={<Radio color="success" />} label="Present" />
                        <FormControlLabel value="ABSENT" control={<Radio color="error" />} label="Absent" />
                        <FormControlLabel value="LATE" control={<Radio color="warning" />} label="Late" />
                      </RadioGroup>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </div>
  );
};
