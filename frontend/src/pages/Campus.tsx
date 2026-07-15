import React, { useState, useEffect } from 'react';
import { Book, Home, Bus, Plus } from 'lucide-react';
import { 
  Card, CardContent, Tabs, Tab, Button, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Dialog, 
  DialogTitle, DialogContent, DialogActions, TextField, 
  Select, MenuItem, InputLabel, FormControl, Alert 
} from '@mui/material';

export const Campus: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [books, setBooks] = useState<any[]>([]);
  const [hostels, setHostels] = useState<any[]>([]);
  const [routes, setRoutes] = useState<any[]>([]);
  const [openBook, setOpenBook] = useState(false);
  const [openHostel, setOpenHostel] = useState(false);
  const [openRoute, setOpenRoute] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Forms
  const [bookForm, setBookForm] = useState({ title: '', author: '', isbn: '', copies: 5 });
  const [hostelForm, setHostelForm] = useState({ studentId: 1, hostelId: '', roomNumber: '', allocationDate: new Date().toISOString().split('T')[0] });
  const [routeForm, setRouteForm] = useState({ studentId: 1, routeId: '', pickupPoint: '' });

  const fetchData = async () => {
    try {
      // Mock data for campus services
      setBooks([
        { id: 1, title: 'Introduction to Algorithms', author: 'Cormen, Leiserson', isbn: '9780262033848', availableCopies: 4 },
        { id: 2, title: 'Operating System Concepts', author: 'Silberschatz, Galvin', isbn: '9781118063330', availableCopies: 2 }
      ]);
      setHostels([
        { id: 1, name: 'Aryabhata Boys Hostel', type: 'BOYS', capacity: 150, occupied: 120 },
        { id: 2, name: 'Gargi Girls Hostel', type: 'GIRLS', capacity: 120, occupied: 90 }
      ]);
      setRoutes([
        { id: 1, routeNumber: 'RT-10A', startPoint: 'Madhapur Metro', endPoint: 'Campus', charge: 45.00 },
        { id: 2, routeNumber: 'RT-02B', startPoint: 'Secunderabad Stn', endPoint: 'Campus', charge: 60.00 }
      ]);
    } catch (err: any) {
      setError('Could not retrieve campus service details');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddBook = async () => {
    try {
      // In production, POST /campus/books
      const newBook = {
        id: Date.now(),
        title: bookForm.title,
        author: bookForm.author,
        isbn: bookForm.isbn,
        availableCopies: bookForm.copies
      };
      setBooks([...books, newBook]);
      setOpenBook(false);
      setBookForm({ title: '', author: '', isbn: '', copies: 5 });
    } catch {
      setError('Failed to add book');
    }
  };

  const handleAllocateHostel = async () => {
    try {
      // In production, POST /campus/hostels/allocate
      setOpenHostel(false);
    } catch {
      setError('Failed to allocate hostel room');
    }
  };

  const handleAssignRoute = async () => {
    try {
      // In production, POST /campus/transport/assign
      setOpenRoute(false);
    } catch {
      setError('Failed to assign bus route');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Campus Services</h1>
          <p className="text-xs text-slate-500">Manage university library inventories, hostel allocations, and transport routing</p>
        </div>
        <div className="flex gap-2">
          {activeTab === 0 && (
            <Button variant="contained" className="bg-indigo-600 hover:bg-indigo-700 gap-2" onClick={() => setOpenBook(true)}>
              <Plus size={16} /> Add Book
            </Button>
          )}
          {activeTab === 1 && (
            <Button variant="contained" className="bg-indigo-600 hover:bg-indigo-700 gap-2" onClick={() => setOpenHostel(true)}>
              <Plus size={16} /> Allocate Room
            </Button>
          )}
          {activeTab === 2 && (
            <Button variant="contained" className="bg-indigo-600 hover:bg-indigo-700 gap-2" onClick={() => setOpenRoute(true)}>
              <Plus size={16} /> Assign Bus Route
            </Button>
          )}
        </div>
      </div>

      {error && <Alert severity="error" onClose={() => setError(null)}>{error}</Alert>}

      <Card className="border border-slate-200 dark:border-slate-800 dark:bg-slate-800">
        <Tabs value={activeTab} onChange={(_, val) => setActiveTab(val)} className="border-b border-slate-200 dark:border-slate-700 px-4">
          <Tab label="Library Books" icon={<Book size={16} />} iconPosition="start" />
          <Tab label="Hostels" icon={<Home size={16} />} iconPosition="start" />
          <Tab label="Transport Routes" icon={<Bus size={16} />} iconPosition="start" />
        </Tabs>

        <CardContent className="p-6">
          {activeTab === 0 && (
            <TableContainer component={Paper} elevation={0} className="border border-slate-200 dark:border-slate-700 dark:bg-slate-800">
              <Table>
                <TableHead className="bg-slate-100/50 dark:bg-slate-700/30">
                  <TableRow>
                    <TableCell className="font-semibold">ISBN</TableCell>
                    <TableCell className="font-semibold">Book Title</TableCell>
                    <TableCell className="font-semibold">Author</TableCell>
                    <TableCell className="font-semibold">Available Copies</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {books.map((b) => (
                    <TableRow key={b.id}>
                      <TableCell className="font-medium text-indigo-500">{b.isbn}</TableCell>
                      <TableCell>{b.title}</TableCell>
                      <TableCell>{b.author}</TableCell>
                      <TableCell>{b.availableCopies} Units</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {activeTab === 1 && (
            <TableContainer component={Paper} elevation={0} className="border border-slate-200 dark:border-slate-700 dark:bg-slate-800">
              <Table>
                <TableHead className="bg-slate-100/50 dark:bg-slate-700/30">
                  <TableRow>
                    <TableCell className="font-semibold">Hostel Name</TableCell>
                    <TableCell className="font-semibold">Hostel Type</TableCell>
                    <TableCell className="font-semibold">Total Capacity</TableCell>
                    <TableCell className="font-semibold">Occupancy Rate</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {hostels.map((h) => (
                    <TableRow key={h.id}>
                      <TableCell className="font-semibold">{h.name}</TableCell>
                      <TableCell>{h.type}</TableCell>
                      <TableCell>{h.capacity} Rooms</TableCell>
                      <TableCell>{h.occupied} / {h.capacity} Occupied</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {activeTab === 2 && (
            <TableContainer component={Paper} elevation={0} className="border border-slate-200 dark:border-slate-700 dark:bg-slate-800">
              <Table>
                <TableHead className="bg-slate-100/50 dark:bg-slate-700/30">
                  <TableRow>
                    <TableCell className="font-semibold">Route Code</TableCell>
                    <TableCell className="font-semibold">Starting Point</TableCell>
                    <TableCell className="font-semibold">Destination</TableCell>
                    <TableCell className="font-semibold">Semester Charge</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {routes.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-medium text-indigo-500">{r.routeNumber}</TableCell>
                      <TableCell>{r.startPoint}</TableCell>
                      <TableCell>{r.endPoint}</TableCell>
                      <TableCell className="font-bold">${r.charge.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* DIALOGS */}
      <Dialog open={openBook} onClose={() => setOpenBook(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add New Book to Library</DialogTitle>
        <DialogContent className="space-y-4 pt-4">
          <TextField 
            fullWidth label="Book Title" 
            value={bookForm.title} 
            onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })} 
          />
          <TextField 
            fullWidth label="Author(s)" 
            value={bookForm.author} 
            onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })} 
          />
          <div className="grid grid-cols-2 gap-4">
            <TextField 
              fullWidth label="ISBN Code" 
              value={bookForm.isbn} 
              onChange={(e) => setBookForm({ ...bookForm, isbn: e.target.value })} 
            />
            <TextField 
              fullWidth label="Number of Copies" type="number"
              value={bookForm.copies} 
              onChange={(e) => setBookForm({ ...bookForm, copies: parseInt(e.target.value) || 1 })} 
            />
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenBook(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddBook} className="bg-indigo-600 hover:bg-indigo-700">Add Book</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openHostel} onClose={() => setOpenHostel(false)} fullWidth maxWidth="sm">
        <DialogTitle>Allocate Hostel Room</DialogTitle>
        <DialogContent className="space-y-4 pt-4">
          <FormControl fullWidth>
            <InputLabel>Student Profile</InputLabel>
            <Select 
              label="Student Profile"
              value={hostelForm.studentId} 
              onChange={(e) => setHostelForm({ ...hostelForm, studentId: Number(e.target.value) })}
            >
              <MenuItem value={1}>Venkata Rao (26CS4081)</MenuItem>
              <MenuItem value={2}>Divya Sri (26EC1003)</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Hostel Block</InputLabel>
            <Select 
              label="Hostel Block"
              value={hostelForm.hostelId} 
              onChange={(e) => setHostelForm({ ...hostelForm, hostelId: e.target.value })}
            >
              {hostels.map((h) => (
                <MenuItem key={h.id} value={h.id}>{h.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField 
            fullWidth label="Room Number" 
            value={hostelForm.roomNumber} 
            onChange={(e) => setHostelForm({ ...hostelForm, roomNumber: e.target.value })} 
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenHostel(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAllocateHostel} className="bg-indigo-600 hover:bg-indigo-700">Allocate</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openRoute} onClose={() => setOpenRoute(false)} fullWidth maxWidth="sm">
        <DialogTitle>Assign Transport Route</DialogTitle>
        <DialogContent className="space-y-4 pt-4">
          <FormControl fullWidth>
            <InputLabel>Student Profile</InputLabel>
            <Select 
              label="Student Profile"
              value={routeForm.studentId} 
              onChange={(e) => setRouteForm({ ...routeForm, studentId: Number(e.target.value) })}
            >
              <MenuItem value={1}>Venkata Rao (26CS4081)</MenuItem>
              <MenuItem value={2}>Divya Sri (26EC1003)</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Bus Route</InputLabel>
            <Select 
              label="Bus Route"
              value={routeForm.routeId} 
              onChange={(e) => setRouteForm({ ...routeForm, routeId: e.target.value })}
            >
              {routes.map((r) => (
                <MenuItem key={r.id} value={r.id}>{r.routeNumber} ({r.startPoint})</MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField 
            fullWidth label="Pickup Point Location" 
            value={routeForm.pickupPoint} 
            onChange={(e) => setRouteForm({ ...routeForm, pickupPoint: e.target.value })} 
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenRoute(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAssignRoute} className="bg-indigo-600 hover:bg-indigo-700">Assign Route</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};
