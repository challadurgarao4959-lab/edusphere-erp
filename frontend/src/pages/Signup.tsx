import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, User, Phone } from 'lucide-react';
import { TextField, Button, Alert, Card, CardContent, MenuItem } from '@mui/material';
import api from '../services/api';

export const Signup: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('STUDENT');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await api.post('/auth/register', {
        email,
        password,
        firstName,
        lastName,
        phone,
        role,
      });

      await login({ email, password });
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-radial from-slate-900 via-indigo-950 to-slate-950 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="border border-slate-800 bg-slate-900/60 backdrop-blur-xl text-white">
          <CardContent className="p-8">
            <div className="flex flex-col items-center mb-8">
              <div className="h-12 w-12 rounded-xl bg-indigo-500 flex items-center justify-center font-bold text-2xl text-white shadow-lg shadow-indigo-500/30 mb-3">
                E
              </div>
              <h2 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
                EduSphere ERP
              </h2>
              <p className="text-slate-400 text-xs mt-1">Create a new account for your university portal</p>
            </div>

            {error && (
              <Alert severity="error" className="mb-6 rounded-lg bg-red-950/20 text-red-400 border border-red-900/30">
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <TextField
                  fullWidth
                  label="First Name"
                  variant="outlined"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  slotProps={{
                    input: {
                      startAdornment: <User size={18} className="text-slate-500 mr-2" />,
                    }
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '& .MuiInputBase-input': { color: 'white' },
                      '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                      '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                      '&.Mui-focused fieldset': { borderColor: '#6366f1' },
                    },
                    '& .MuiInputLabel-root': { color: '#64748b' },
                    '& .MuiInputLabel-root.Mui-focused': { color: '#6366f1' }
                  }}
                />
                <TextField
                  fullWidth
                  label="Last Name"
                  variant="outlined"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  slotProps={{
                    input: {
                      startAdornment: <User size={18} className="text-slate-500 mr-2" />,
                    }
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '& .MuiInputBase-input': { color: 'white' },
                      '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                      '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                      '&.Mui-focused fieldset': { borderColor: '#6366f1' },
                    },
                    '& .MuiInputLabel-root': { color: '#64748b' },
                    '& .MuiInputLabel-root.Mui-focused': { color: '#6366f1' }
                  }}
                />
              </div>

              <TextField
                fullWidth
                label="Email Address"
                variant="outlined"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                slotProps={{
                  input: {
                    startAdornment: <Mail size={18} className="text-slate-500 mr-2" />,
                  }
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& .MuiInputBase-input': { color: 'white' },
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                    '&.Mui-focused fieldset': { borderColor: '#6366f1' },
                  },
                  '& .MuiInputLabel-root': { color: '#64748b' },
                  '& .MuiInputLabel-root.Mui-focused': { color: '#6366f1' }
                }}
              />

              <TextField
                fullWidth
                label="Password"
                variant="outlined"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                slotProps={{
                  input: {
                    startAdornment: <Lock size={18} className="text-slate-500 mr-2" />,
                  }
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& .MuiInputBase-input': { color: 'white' },
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                    '&.Mui-focused fieldset': { borderColor: '#6366f1' },
                  },
                  '& .MuiInputLabel-root': { color: '#64748b' },
                  '& .MuiInputLabel-root.Mui-focused': { color: '#6366f1' }
                }}
              />

              <TextField
                fullWidth
                label="Phone"
                variant="outlined"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: <Phone size={18} className="text-slate-500 mr-2" />,
                  }
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& .MuiInputBase-input': { color: 'white' },
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                    '&.Mui-focused fieldset': { borderColor: '#6366f1' },
                  },
                  '& .MuiInputLabel-root': { color: '#64748b' },
                  '& .MuiInputLabel-root.Mui-focused': { color: '#6366f1' }
                }}
              />

              <TextField
                select
                fullWidth
                label="Role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                variant="outlined"
                required
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '& .MuiInputBase-input': { color: 'white' },
                    '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2)' },
                    '&.Mui-focused fieldset': { borderColor: '#6366f1' },
                  },
                  '& .MuiInputLabel-root': { color: '#64748b' },
                  '& .MuiInputLabel-root.Mui-focused': { color: '#6366f1' }
                }}
              >
                <MenuItem value="STUDENT">Student</MenuItem>
                <MenuItem value="FACULTY">Faculty</MenuItem>
              </TextField>

              <Button
                fullWidth
                size="large"
                variant="contained"
                type="submit"
                disabled={submitting}
                className="bg-indigo-600 hover:bg-indigo-700 font-semibold shadow-lg shadow-indigo-600/30 py-3 rounded-lg"
              >
                {submitting ? 'Creating account...' : 'Sign Up'}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-400">
              Already have an account?{' '}
              <Link to="/login" className="text-indigo-400 hover:underline">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
