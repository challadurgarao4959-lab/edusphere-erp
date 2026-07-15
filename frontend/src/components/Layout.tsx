import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useAppTheme } from '../context/ThemeContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, Users, DollarSign, Award, LogOut, Sun, Moon, 
  Bell, Menu, BookOpen, Building2, ClipboardList
} from 'lucide-react';
import { 
  AppBar, Toolbar, IconButton, Typography, Badge, Avatar, 
  Menu as MuiMenu, MenuItem, Tooltip, Drawer 
} from '@mui/material';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const { mode, toggleColorMode } = useAppTheme();
  const navigate = useNavigate();
  const location = useLocation();
  
  // States for menus and toggles
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [notiAnchorEl, setNotiAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Notifications state
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Tuition fee invoice generated for Semester V ($1500.00)', unread: true },
    { id: 2, text: 'Advanced Java Programming Exam scheduled for tomorrow at 10:00 AM', unread: true },
    { id: 3, text: 'Library book "Introduction to Algorithms" is due in 3 days', unread: true }
  ]);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNotiOpen = (event: React.MouseEvent<HTMLElement>) => {
    setNotiAnchorEl(event.currentTarget);
  };

  const handleNotiClose = () => {
    setNotiAnchorEl(null);
  };

  const handleClearNotifications = () => {
    setNotifications([]);
    handleNotiClose();
  };

  const handleLogout = async () => {
    handleMenuClose();
    await logout();
    navigate('/login');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: Home, roles: ['SUPER_ADMIN', 'COLLEGE_ADMIN', 'HOD', 'FACULTY', 'STUDENT'] },
    { name: 'Academics', path: '/academics', icon: Building2, roles: ['SUPER_ADMIN', 'COLLEGE_ADMIN'] },
    { name: 'Faculty', path: '/faculty', icon: Users, roles: ['SUPER_ADMIN', 'COLLEGE_ADMIN', 'HOD'] },
    { name: 'Students', path: '/students', icon: Users, roles: ['SUPER_ADMIN', 'COLLEGE_ADMIN', 'HOD', 'FACULTY'] },
    { name: 'Attendance', path: '/attendance', icon: ClipboardList, roles: ['SUPER_ADMIN', 'COLLEGE_ADMIN', 'FACULTY', 'STUDENT'] },
    { name: 'Finance & Fees', path: '/fees', icon: DollarSign, roles: ['SUPER_ADMIN', 'COLLEGE_ADMIN', 'ACCOUNTANT', 'STUDENT'] },
    { name: 'Exams & Grades', path: '/exams', icon: Award, roles: ['SUPER_ADMIN', 'COLLEGE_ADMIN', 'EXAM_CELL', 'FACULTY', 'STUDENT'] },
    { name: 'Campus Services', path: '/campus', icon: BookOpen, roles: ['SUPER_ADMIN', 'COLLEGE_ADMIN', 'LIBRARIAN', 'STUDENT'] },
  ];

  const filteredMenu = menuItems.filter(item => user && item.roles.includes(user.role));
  const drawerWidth = 240;

  const sidebarContent = (
    <div className="h-full flex flex-col bg-slate-900 text-white font-medium">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="h-9 w-9 rounded-lg bg-indigo-500 flex items-center justify-center font-bold text-lg">E</div>
        <span className="text-xl font-bold tracking-wider bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">EduSphere</span>
      </div>
      <div className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {filteredMenu.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.name}
              onClick={() => {
                navigate(item.path);
                setMobileOpen(false);
              }}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-sm transition-all duration-150 ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>
      <div className="p-4 border-t border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar sx={{ bgcolor: 'primary.main', width: 36, height: 36 }}>
            {user?.firstName?.charAt(0)}
          </Avatar>
          <div className="truncate w-32">
            <p className="text-xs font-semibold text-white truncate">{user?.firstName} {user?.lastName}</p>
            <p className="text-[10px] text-slate-500 capitalize">{user?.role?.toLowerCase()?.replace('_', ' ')}</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      {/* Sidebar for Desktop */}
      {sidebarOpen && (
        <aside className="hidden lg:block w-[240px] shrink-0 border-r border-slate-200 dark:border-slate-800">
          {sidebarContent}
        </aside>
      )}

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
        }}
      >
        {sidebarContent}
      </Drawer>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <AppBar 
          position="sticky" 
          elevation={0}
          sx={{ 
            bgcolor: 'background.paper', 
            borderBottom: 1, 
            borderColor: 'divider',
            color: 'text.primary'
          }}
        >
          <Toolbar className="flex justify-between px-6">
            <div className="flex items-center gap-2">
              <IconButton
                color="inherit"
                edge="start"
                onClick={() => {
                  setSidebarOpen(!sidebarOpen);
                  setMobileOpen(!mobileOpen);
                }}
              >
                <Menu size={20} />
              </IconButton>
              <Typography variant="h6" className="font-semibold text-slate-700 dark:text-slate-200 hidden sm:block">
                Welcome back, {user?.firstName}
              </Typography>
            </div>

            <div className="flex items-center gap-3">
              {/* Color Mode Toggle */}
              <IconButton onClick={toggleColorMode} color="inherit">
                {mode === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </IconButton>

              {/* Notifications */}
              <IconButton color="inherit" onClick={handleNotiOpen}>
                <Badge badgeContent={notifications.length} color="secondary">
                  <Bell size={20} />
                </Badge>
              </IconButton>

              <MuiMenu
                anchorEl={notiAnchorEl}
                open={Boolean(notiAnchorEl)}
                onClose={handleNotiClose}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                slotProps={{
                  paper: {
                    style: { width: '320px', maxHeight: '350px' }
                  }
                }}
              >
                <div className="px-4 py-2 font-bold text-sm text-slate-700 dark:text-slate-200 border-b border-slate-100 flex justify-between items-center">
                  <span>Notifications</span>
                  {notifications.length > 0 && (
                    <button className="text-xs text-indigo-500 font-semibold hover:underline" onClick={handleClearNotifications}>
                      Clear All
                    </button>
                  )}
                </div>
                {notifications.length > 0 ? (
                  notifications.map((n) => (
                    <MenuItem key={n.id} onClick={handleNotiClose} style={{ whiteSpace: 'normal', fontSize: '12px', padding: '12px 16px' }}>
                      {n.text}
                    </MenuItem>
                  ))
                ) : (
                  <div className="py-8 text-center text-xs text-slate-400">No new notifications.</div>
                )}
              </MuiMenu>

              {/* Profile Menu */}
              <Tooltip title="Account settings">
                <IconButton onClick={handleMenuOpen}>
                  <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                    {user?.firstName?.charAt(0)}
                  </Avatar>
                </IconButton>
              </Tooltip>

              <MuiMenu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              >
                <MenuItem onClick={handleMenuClose}>My Profile</MenuItem>
                <MenuItem onClick={handleMenuClose}>Settings</MenuItem>
                <MenuItem onClick={handleLogout} className="text-red-500 flex gap-2">
                  <LogOut size={16} />
                  <span>Logout</span>
                </MenuItem>
              </MuiMenu>
            </div>
          </Toolbar>
        </AppBar>

        <main className="flex-1 p-6 md:p-8 bg-slate-50 dark:bg-slate-900 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
