import { useState } from 'react';
import { ThemeProvider, useTheme } from './components/ThemeContext';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import UsersPage from './pages/UsersPage';
import Chatbot from './components/Chatbot';
import {
  FitnessPage, SleepPage, NutritionPage, WellnessPage,
  DoctorsPage, AppointmentsPage, MedicinesPage,
  AnalyticsPage, NotificationsPage, ToolsPage, ProfilePage
} from './pages/OtherPages';

// ---- NAV CONFIG ----
const NAV_ITEMS = [
  { id: 'dashboard',     label: 'Dashboard',        icon: '🏠' },
  { id: 'users',         label: 'Users',             icon: '👥' },
  { id: 'fitness',       label: 'Fitness',           icon: '🏃' },
  { id: 'nutrition',     label: 'Nutrition',         icon: '🍽️' },
  { id: 'sleep',         label: 'Sleep',             icon: '🌙' },
  { id: 'wellness',      label: 'Mental Wellness',   icon: '🧘' },
  { id: 'doctors',       label: 'Doctors',           icon: '👨‍⚕️' },
  { id: 'appointments',  label: 'Appointments',      icon: '📅' },
  { id: 'medicines',     label: 'Medicines',         icon: '💊' },
  { id: 'analytics',     label: 'Analytics',         icon: '📊' },
  { id: 'notifications', label: 'Notifications',     icon: '🔔', badge: 2 },
  { id: 'tools',         label: 'Health Tools',      icon: '🧮' },
  { id: 'profile',       label: 'My Profile',        icon: '👤' },
];

const PAGE_TITLES = {
  dashboard: 'Dashboard', users: 'Users', fitness: 'Fitness & Activity',
  nutrition: 'Diet & Nutrition', sleep: 'Sleep Tracking', wellness: 'Mental Wellness',
  doctors: 'Doctors & Trainers', appointments: 'Appointments', medicines: 'Medicine Reminders',
  analytics: 'Analytics & Reports', notifications: 'Notifications', tools: 'Health Tools', profile: 'My Profile',
};

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

// ---- EDIT MODAL ----
function EditModal({ open, title, fields, onClose, onSave }) {
  const [vals, setVals] = useState(() => {
    const obj = {};
    fields.forEach(f => { obj[f.key] = f.value; });
    return obj;
  });

  if (!open) return null;

  return (
    <div className="modal-overlay open" onClick={e => e.target.className?.includes?.('modal-overlay') && onClose()}>
      <div className="modal-box">
        <div className="modal-title">
          <span>Edit — {title}</span>
          <button className="modal-close-btn" onClick={onClose}>✕</button>
        </div>
        {fields.map(f => (
          <div className="form-field" key={f.key}>
            <label>{f.label}</label>
            <input
              className="form-input"
              value={vals[f.key] ?? f.value}
              onChange={e => setVals(v => ({ ...v, [f.key]: e.target.value }))}
            />
          </div>
        ))}
        <div className="modal-actions">
          <button className="modal-cancel" onClick={onClose}>Cancel</button>
          <button className="modal-save" onClick={() => { onSave(vals); onClose(); }}>Save Changes</button>
        </div>
      </div>
    </div>
  );
}

// ---- INNER APP (needs theme hook) ----
function InnerApp() {
  const { theme, toggleTheme } = useTheme();
  const [currentUser, setCurrentUser] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [chatOpen, setChatOpen] = useState(false);
  const [notifCount, setNotifCount] = useState(2);

  // Global editable stats
  const [stats, setStats] = useState({});

  // Edit modal state
  const [editModal, setEditModal] = useState({ open: false, title: '', fields: [] });

  function openEditStat(label, key, value) {
    setEditModal({
      open: true,
      title: label,
      fields: [{ label, key, value: stats[key] ?? value }],
    });
  }

  function handleEditSave(vals) {
    setStats(s => ({ ...s, ...vals }));
  }

  function navTo(id) {
    setActivePage(id);
    if (id === 'notifications') setNotifCount(0);
  }

  if (!currentUser) {
    return <AuthPage onLogin={user => { setCurrentUser(user); }} />;
  }

  const roleColors = { admin: '#818cf8', doctor: '#34d399', user: '#fbbf24' };
  const roleBgs    = { admin: 'rgba(99,102,241,.2)', doctor: 'rgba(16,185,129,.2)', user: 'rgba(245,158,11,.2)' };

  return (
    <div className="app-shell">
      {/* ---- SIDEBAR ---- */}
      <div className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-row">
            <span style={{ fontSize: 24 }}>⚕️</span>
            <div>
              <div className="logo-name">HealthAxis</div>
              <div className="logo-role">{currentUser.role} portal</div>
            </div>
          </div>
        </div>

        <nav className="nav-list">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => navTo(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              {item.id === 'notifications' && notifCount > 0 && (
                <span className="nav-badge">{notifCount}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-user">
          <div className="u-row">
            <div
              className="avatar"
              style={{ width: 32, height: 32, fontSize: 11, background: currentUser.color }}
            >
              {getInitials(currentUser.name)}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="u-name">{currentUser.name}</div>
              <div className="u-email">{currentUser.email}</div>
            </div>
            <button className="logout-btn" title="Logout" onClick={() => setCurrentUser(null)}>⏏</button>
          </div>
        </div>
      </div>

      {/* ---- MAIN AREA ---- */}
      <div className="main-area">

        {/* TOP BAR */}
        <div className="topbar">
          <div>
            <div className="tb-title">{PAGE_TITLES[activePage] || 'Dashboard'}</div>
            <div className="tb-sub">
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>

          <div className="tb-actions">
            {/* Theme Toggle */}
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            {/* Notifications */}
            <button className="icon-btn" onClick={() => navTo('notifications')}>
              🔔
              {notifCount > 0 && <span className="notif-dot">{notifCount}</span>}
            </button>

            {/* Tools */}
            <button className="icon-btn" onClick={() => navTo('tools')} title="Health Tools">🧮</button>

            {/* AI Chat */}
            <button className="icon-btn" onClick={() => setChatOpen(o => !o)} title="AI Health Assistant">🤖</button>

            {/* Profile */}
            <button className="icon-btn" onClick={() => navTo('profile')} title="My Profile">👤</button>

            {/* User chip */}
            <div className="user-chip">
              <div
                className="avatar"
                style={{ width: 24, height: 24, fontSize: 9, background: currentUser.color }}
              >
                {getInitials(currentUser.name)}
              </div>
              <span className="chip-name">{currentUser.name.split(' ')[0]}</span>
              <span
                className="tag"
                style={{ background: roleBgs[currentUser.role], color: roleColors[currentUser.role], fontSize: 10 }}
              >
                {currentUser.role}
              </span>
            </div>
          </div>
        </div>

        {/* PAGE CONTENT */}
        <div className="content-area">

          <div className={`page ${activePage === 'dashboard' ? 'active' : ''}`}>
            <Dashboard user={currentUser} stats={stats} onEditStat={openEditStat} />
          </div>

          <div className={`page ${activePage === 'users' ? 'active' : ''}`}>
            <UsersPage />
          </div>

          <div className={`page ${activePage === 'fitness' ? 'active' : ''}`}>
            <FitnessPage onEdit={openEditStat} />
          </div>

          <div className={`page ${activePage === 'nutrition' ? 'active' : ''}`}>
            <NutritionPage onEdit={openEditStat} />
          </div>

          <div className={`page ${activePage === 'sleep' ? 'active' : ''}`}>
            <SleepPage onEdit={openEditStat} />
          </div>

          <div className={`page ${activePage === 'wellness' ? 'active' : ''}`}>
            <WellnessPage onEdit={openEditStat} />
          </div>

          <div className={`page ${activePage === 'doctors' ? 'active' : ''}`}>
            <DoctorsPage />
          </div>

          <div className={`page ${activePage === 'appointments' ? 'active' : ''}`}>
            <AppointmentsPage />
          </div>

          <div className={`page ${activePage === 'medicines' ? 'active' : ''}`}>
            <MedicinesPage onEdit={openEditStat} />
          </div>

          <div className={`page ${activePage === 'analytics' ? 'active' : ''}`}>
            <AnalyticsPage onEdit={openEditStat} />
          </div>

          <div className={`page ${activePage === 'notifications' ? 'active' : ''}`}>
            <NotificationsPage />
          </div>

          <div className={`page ${activePage === 'tools' ? 'active' : ''}`}>
            <ToolsPage />
          </div>

          <div className={`page ${activePage === 'profile' ? 'active' : ''}`}>
            <ProfilePage user={currentUser} />
          </div>

        </div>
      </div>

      {/* ---- CHATBOT ---- */}
      <Chatbot open={chatOpen} onToggle={() => setChatOpen(o => !o)} />

      {/* ---- EDIT MODAL ---- */}
      <EditModal
        open={editModal.open}
        title={editModal.title}
        fields={editModal.fields}
        onClose={() => setEditModal(m => ({ ...m, open: false }))}
        onSave={handleEditSave}
      />
    </div>
  );
}

// ---- ROOT ----
export default function App() {
  return (
    <ThemeProvider>
      <InnerApp />
    </ThemeProvider>
  );
}
