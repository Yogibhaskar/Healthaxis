// ============================================================
// HealthAxis — All Secondary Pages
// ============================================================
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  WORKOUT_DATA, SLEEP_DATA, DIET_DATA, MOOD_DATA, MONTHLY_DATA,
  DOCTORS, APPOINTMENTS, MEDICINE_DATA, NOTIFICATIONS, MOODS,
  WORKOUT_TYPES, MONTHS, getBMIDistribution, getGoalDistribution, USERS
} from '../data/seedData';
import { useState } from 'react';

const TTP = { contentStyle: { background: '#1e293b', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 10, color: '#f1f5f9', fontSize: 12 }, labelStyle: { color: '#94a3b8' } };

function KpiCard({ label, value, sub, color, icon, editKey, onEdit }) {
  return (
    <div className="stat-card" style={{ background: `linear-gradient(135deg,${color}18,${color}05)`, border: `1px solid ${color}30` }}>
      <div className="sc-icon">{icon}</div>
      <div className="sc-label">{label}</div>
      <div className="sc-value">{value}</div>
      {sub && <div className="sc-sub">{sub}</div>}
      {onEdit && <button className="sc-edit" onClick={() => onEdit(label, editKey, value)}>✏️ Edit</button>}
    </div>
  );
}

// ---- FITNESS ----
export function FitnessPage({ onEdit }) {
  return (
    <div>
      <div className="page-header"><div className="page-title">Fitness &amp; Activity</div></div>
      <div className="stat-grid cols-4">
        <KpiCard label="Avg Daily Steps" value="8,432" sub="Platform avg" color="#6366f1" icon="👟" onEdit={onEdit} />
        <KpiCard label="Active Sessions" value="1,240" sub="This month" color="#10b981" icon="🏃" onEdit={onEdit} />
        <KpiCard label="Calories Burned" value="2.1M" sub="Total this month" color="#f59e0b" icon="🔥" onEdit={onEdit} />
        <KpiCard label="Avg Duration" value="47 min" sub="Per session" color="#8b5cf6" icon="⏱️" onEdit={onEdit} />
      </div>
      <div className="grid-2-1">
        <div className="card">
          <div className="card-title">30-Day Steps Trend</div>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={WORKOUT_DATA}>
              <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/><stop offset="95%" stopColor="#6366f1" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="label" stroke="#475569" tick={{ fontSize: 10 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 10 }} />
              <Tooltip {...TTP} />
              <Area type="monotone" dataKey="steps" stroke="#6366f1" fill="url(#sg)" strokeWidth={2} name="Steps" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">Top Workout Types</div>
          {WORKOUT_TYPES.slice(0, 8).map((w, i) => (
            <div key={w} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span style={{ width: 90, fontSize: 12, color: 'var(--text)' }}>{w}</span>
              <div style={{ flex: 1, height: 5, borderRadius: 2, background: 'var(--surface2)', overflow: 'hidden' }}>
                <div style={{ width: `${80 - i * 8}%`, height: '100%', background: `hsl(${240 + i * 20},65%,62%)`, borderRadius: 2 }} />
              </div>
              <span style={{ fontSize: 11, color: 'var(--muted)', minWidth: 28 }}>{500 - i * 55}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <div className="card-title">Workout Log — Last 30 Days</div>
        <table className="data-table">
          <thead><tr>{['Date','Type','Duration','Calories','Steps','Heart Rate'].map(h=><th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {WORKOUT_DATA.slice().reverse().map((w, i) => (
              <tr key={i}>
                <td>{w.date}</td>
                <td><span style={{ fontWeight: 600, color: '#8b5cf6' }}>{w.type}</span></td>
                <td>{w.duration} min</td>
                <td><span style={{ color: '#f59e0b', fontWeight: 600 }}>{w.calories} kcal</span></td>
                <td>{w.steps.toLocaleString()}</td>
                <td><span style={{ color: '#ef4444' }}>{w.heartRate} bpm</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---- SLEEP ----
export function SleepPage({ onEdit }) {
  const qc = { Poor: '#ef4444', Fair: '#f59e0b', Good: '#10b981', Excellent: '#06b6d4' };
  return (
    <div>
      <div className="page-header"><div className="page-title">Sleep Tracking</div></div>
      <div className="stat-grid cols-4">
        <KpiCard label="Avg Sleep" value="7.2h" sub="Last 30 days" color="#8b5cf6" icon="🌙" onEdit={onEdit} />
        <KpiCard label="Best Night" value="9.1h" sub="Last 30 days" color="#10b981" icon="⭐" onEdit={onEdit} />
        <KpiCard label="Sleep Score" value="82" sub="This week avg" color="#06b6d4" icon="💤" onEdit={onEdit} />
        <KpiCard label="Consistency" value="78%" sub="On-time sleep" color="#6366f1" icon="📊" onEdit={onEdit} />
      </div>
      <div className="grid-2">
        <div className="card">
          <div className="card-title">Sleep Hours — 30 Days</div>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={SLEEP_DATA}>
              <defs><linearGradient id="slg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/><stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="label" stroke="#475569" tick={{ fontSize: 10 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 10 }} domain={[3, 10]} />
              <Tooltip {...TTP} />
              <Area type="monotone" dataKey="hours" stroke="#8b5cf6" fill="url(#slg)" strokeWidth={2} name="Hours" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">Sleep Stages (Last 7 Days)</div>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={SLEEP_DATA.slice(-7)}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="label" stroke="#475569" tick={{ fontSize: 10 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 10 }} />
              <Tooltip {...TTP} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
              <Bar dataKey="deep" name="Deep" stackId="a" fill="rgba(79,70,229,.85)" radius={[0,0,0,0]} />
              <Bar dataKey="rem" name="REM" stackId="a" fill="rgba(124,58,237,.85)" />
              <Bar dataKey="light" name="Light" stackId="a" fill="rgba(167,139,250,.8)" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card">
        <div className="card-title">Sleep Report — Last 30 Days</div>
        <table className="data-table">
          <thead><tr>{['Date','Hours','Quality','Deep','REM','Light'].map(h=><th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {SLEEP_DATA.slice().reverse().map((s, i) => (
              <tr key={i}>
                <td>{s.date}</td>
                <td><span style={{ fontWeight: 700, color: '#8b5cf6' }}>{s.hours}h</span></td>
                <td><span className="tag" style={{ background: qc[s.quality] + '20', color: qc[s.quality] }}>{s.quality}</span></td>
                <td>{s.deep}h</td><td>{s.rem}h</td><td>{s.light}h</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---- NUTRITION ----
export function NutritionPage({ onEdit }) {
  return (
    <div>
      <div className="page-header"><div className="page-title">Diet &amp; Nutrition</div></div>
      <div className="stat-grid cols-4">
        <KpiCard label="Avg Calories" value="2,120" sub="Per day" color="#f59e0b" icon="🍽️" onEdit={onEdit} />
        <KpiCard label="Avg Protein" value="82g" sub="Daily intake" color="#10b981" icon="💪" onEdit={onEdit} />
        <KpiCard label="Avg Water" value="2.4L" sub="Daily intake" color="#06b6d4" icon="💧" onEdit={onEdit} />
        <KpiCard label="Healthy Days" value="22/30" sub="This month" color="#6366f1" icon="✅" onEdit={onEdit} />
      </div>
      <div className="grid-2">
        <div className="card">
          <div className="card-title">Calorie Trend (30 Days)</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={DIET_DATA}>
              <defs><linearGradient id="ncg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/><stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="label" stroke="#475569" tick={{ fontSize: 10 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 10 }} />
              <Tooltip {...TTP} />
              <Area type="monotone" dataKey="calories" stroke="#f59e0b" fill="url(#ncg)" strokeWidth={2} name="Calories" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">Macronutrient Split</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={DIET_DATA.slice(-7)}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="label" stroke="#475569" tick={{ fontSize: 10 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 10 }} />
              <Tooltip {...TTP} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
              <Bar dataKey="protein" name="Protein (g)" fill="rgba(99,102,241,.82)" radius={[3,3,0,0]} />
              <Bar dataKey="carbs" name="Carbs (g)" fill="rgba(245,158,11,.82)" radius={[3,3,0,0]} />
              <Bar dataKey="fat" name="Fat (g)" fill="rgba(239,68,68,.75)" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card">
        <div className="card-title">Daily Meal Log</div>
        <table className="data-table">
          <thead><tr>{['Date','Breakfast','Lunch','Dinner','Calories','Protein','Water'].map(h=><th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {DIET_DATA.slice().reverse().map((d, i) => (
              <tr key={i}>
                <td>{d.date}</td>
                <td style={{ fontSize: 12 }}>{d.breakfast}</td>
                <td style={{ fontSize: 12 }}>{d.lunch}</td>
                <td style={{ fontSize: 12 }}>{d.dinner}</td>
                <td><span style={{ color: '#f59e0b', fontWeight: 600 }}>{d.calories}</span></td>
                <td>{d.protein}g</td>
                <td><span style={{ color: '#06b6d4' }}>{d.water}L</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---- WELLNESS ----
export function WellnessPage({ onEdit }) {
  const moodColors = ['#10b981','#06b6d4','#ef4444','#ef4444','#6366f1','#8b5cf6','#6366f1','#f59e0b'];
  return (
    <div>
      <div className="page-header"><div className="page-title">Mental Wellness</div></div>
      <div className="stat-grid cols-4">
        <KpiCard label="Avg Mood" value="7.2/10" sub="This week" color="#10b981" icon="😊" onEdit={onEdit} />
        <KpiCard label="Avg Stress" value="4.5/10" sub="Lower is better" color="#ef4444" icon="🧘" onEdit={onEdit} />
        <KpiCard label="Meditation Streak" value="12 days" sub="Current" color="#8b5cf6" icon="🕉️" onEdit={onEdit} />
        <KpiCard label="Sessions" value="89" sub="This month" color="#06b6d4" icon="🧠" onEdit={onEdit} />
      </div>
      <div className="grid-2-1">
        <div className="card">
          <div className="card-title">Stress &amp; Energy Trends (30 Days)</div>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={MOOD_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="label" stroke="#475569" tick={{ fontSize: 10 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 10 }} domain={[0, 10]} />
              <Tooltip {...TTP} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
              <Line type="monotone" dataKey="stress" stroke="#ef4444" strokeWidth={2} dot={false} name="Stress" />
              <Line type="monotone" dataKey="energy" stroke="#10b981" strokeWidth={2} dot={false} name="Energy" />
              <Line type="monotone" dataKey="meditation" stroke="#8b5cf6" strokeWidth={1} dot={false} name="Meditation(min)" strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">Mood Distribution</div>
          <div style={{ marginTop: 8 }}>
            {MOODS.slice(0, 8).map((m, i) => {
              const cnt = MOOD_DATA.filter(d => d.mood === m).length;
              return (
                <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <span style={{ width: 68, fontSize: 12, color: 'var(--text)' }}>{m}</span>
                  <div style={{ flex: 1, height: 6, borderRadius: 3, background: 'var(--surface2)', overflow: 'hidden' }}>
                    <div style={{ width: `${Math.max(cnt * 10, 8)}%`, height: '100%', background: moodColors[i], borderRadius: 3 }} />
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--muted)', minWidth: 22 }}>{cnt}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---- DOCTORS ----
export function DoctorsPage() {
  const [search, setSearch] = useState('');
  const [spec, setSpec] = useState('all');
  const specs = [...new Set(DOCTORS.map(d => d.specialization))];
  const filtered = DOCTORS.filter(d =>
    (search === '' || d.name.toLowerCase().includes(search.toLowerCase())) &&
    (spec === 'all' || d.specialization === spec)
  );

  return (
    <div>
      <div className="page-header">
        <div><div className="page-title">Doctors &amp; Trainers</div><div className="page-sub">50 specialists · 20 departments</div></div>
        <button className="btn-primary">+ Add Doctor</button>
      </div>
      <div className="search-row">
        <input className="search-input" placeholder="🔍 Search doctors…" value={search} onChange={e => setSearch(e.target.value)} />
        <select className="filter-select" value={spec} onChange={e => setSpec(e.target.value)}>
          <option value="all">All Specializations</option>
          {specs.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="doc-grid">
        {filtered.map(doc => (
          <div className="doc-card" key={doc.id}>
            <div className="dc-bar" style={{ background: `linear-gradient(90deg,${doc.color},${doc.color}80)` }} />
            <div style={{ display: 'flex', gap: 11, alignItems: 'flex-start', marginTop: 5 }}>
              <div className="avatar" style={{ width: 46, height: 46, fontSize: 14, background: doc.color }}>{doc.initials}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13.5 }}>{doc.name}</div>
                <div style={{ fontSize: 12, color: '#8b5cf6', fontWeight: 500 }}>{doc.specialization}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)' }}>{doc.hospital}</div>
              </div>
              <span className="tag" style={{ background: doc.available ? 'rgba(16,185,129,.14)' : 'rgba(239,68,68,.14)', color: doc.available ? '#10b981' : '#ef4444', whiteSpace: 'nowrap' }}>{doc.available ? 'Available' : 'Busy'}</span>
            </div>
            <div className="dc-meta">
              <div className="dc-meta-item"><div className="dv">{doc.experience}y</div><div className="dl">Exp</div></div>
              <div className="dc-meta-item"><div className="dv">⭐{doc.rating}</div><div className="dl">Rating</div></div>
              <div className="dc-meta-item"><div className="dv">{doc.consultations}</div><div className="dl">Patients</div></div>
            </div>
            <div style={{ display: 'flex', gap: 7 }}>
              <button style={{ flex: 1, padding: '7px', background: 'linear-gradient(90deg,#6366f1,#8b5cf6)', border: 'none', borderRadius: 7, color: '#fff', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>Book Now</button>
              <button style={{ padding: '7px 11px', background: 'rgba(99,102,241,.1)', border: '1px solid var(--border)', borderRadius: 7, color: 'var(--text2)', fontSize: 12, cursor: 'pointer' }}>₹{doc.fee}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- APPOINTMENTS ----
export function AppointmentsPage() {
  const [statusFilter, setStatusFilter] = useState('all');
  const sc = { Completed: '#10b981', Upcoming: '#6366f1', Cancelled: '#ef4444', Rescheduled: '#f59e0b' };
  const counts = {};
  APPOINTMENTS.forEach(a => counts[a.status] = (counts[a.status] || 0) + 1);
  const filtered = statusFilter === 'all' ? APPOINTMENTS : APPOINTMENTS.filter(a => a.status === statusFilter);

  return (
    <div>
      <div className="page-header"><div className="page-title">Appointments</div><button className="btn-primary">+ New Appointment</button></div>
      <div className="stat-grid cols-4" style={{ marginBottom: 16 }}>
        {Object.entries(counts).map(([s, c]) => (
          <div key={s} style={{ background: sc[s] + '12', border: `1px solid ${sc[s]}30`, borderRadius: 12, padding: '13px 15px', cursor: 'pointer', outline: statusFilter === s ? `2px solid ${sc[s]}` : 'none' }} onClick={() => setStatusFilter(statusFilter === s ? 'all' : s)}>
            <div style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase' }}>{s}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: sc[s], marginTop: 4 }}>{c}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <table className="data-table">
          <thead><tr>{['Patient','Doctor','Specialization','Date & Time','Type','Status','Fee'].map(h=><th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id}>
                <td style={{ fontWeight: 600 }}>{a.user}</td>
                <td style={{ color: '#8b5cf6' }}>{a.doctor}</td>
                <td style={{ fontSize: 12, color: 'var(--muted)' }}>{a.specialization}</td>
                <td style={{ fontSize: 12 }}>{a.date} <span style={{ color: '#6366f1' }}>{a.time}</span></td>
                <td><span className="tag" style={{ background: 'rgba(6,182,212,.15)', color: '#06b6d4' }}>{a.type}</span></td>
                <td><span className="tag" style={{ background: sc[a.status] + '20', color: sc[a.status] }}>{a.status}</span></td>
                <td style={{ fontWeight: 600 }}>₹{a.fee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---- MEDICINES ----
export function MedicinesPage({ onEdit }) {
  const taken = MEDICINE_DATA.filter(m => m.taken).length;
  return (
    <div>
      <div className="page-header"><div className="page-title">Medicine Reminders</div><button className="btn-primary">+ Add Reminder</button></div>
      <div className="stat-grid cols-4">
        <KpiCard label="Active Reminders" value={MEDICINE_DATA.length} sub="Across platform" color="#6366f1" icon="💊" onEdit={onEdit} />
        <KpiCard label="Taken Today" value={taken} sub="On time" color="#10b981" icon="✅" />
        <KpiCard label="Missed" value={MEDICINE_DATA.length - taken} sub="Need attention" color="#ef4444" icon="⚠️" />
        <KpiCard label="Adherence Rate" value="76%" sub="This week" color="#f59e0b" icon="📊" onEdit={onEdit} />
      </div>
      <div className="card">
        <table className="data-table">
          <thead><tr>{['Patient','Medicine','Dosage','Timing','Frequency','Status'].map(h=><th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {MEDICINE_DATA.map(m => (
              <tr key={m.id}>
                <td style={{ fontWeight: 600 }}>{m.user}</td>
                <td><span style={{ color: '#8b5cf6', fontWeight: 600 }}>💊 {m.medicine}</span></td>
                <td>{m.dosage}</td><td>{m.timing}</td><td>{m.frequency}</td>
                <td><span className="tag" style={{ background: m.taken ? 'rgba(16,185,129,.15)' : 'rgba(239,68,68,.15)', color: m.taken ? '#10b981' : '#ef4444' }}>{m.taken ? 'Taken' : 'Pending'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---- ANALYTICS ----
export function AnalyticsPage({ onEdit }) {
  const bmiDist = getBMIDistribution();
  const goalDist = getGoalDistribution();
  const sleepQ = [
    { name: 'Excellent', value: SLEEP_DATA.filter(s => s.quality === 'Excellent').length, color: '#10b981' },
    { name: 'Good', value: SLEEP_DATA.filter(s => s.quality === 'Good').length, color: '#6366f1' },
    { name: 'Fair', value: SLEEP_DATA.filter(s => s.quality === 'Fair').length, color: '#f59e0b' },
    { name: 'Poor', value: SLEEP_DATA.filter(s => s.quality === 'Poor').length, color: '#ef4444' },
  ];
  const metrics = [
    { l: 'Avg BMI', v: '24.8', c: '#10b981' }, { l: 'Avg Age', v: '36.4y', c: '#6366f1' },
    { l: 'Male/Female', v: '50/50%', c: '#8b5cf6' }, { l: 'Avg Sleep', v: '7.2h', c: '#06b6d4' },
    { l: 'Avg Steps', v: '8,432', c: '#f59e0b' }, { l: 'App Rating', v: '4.6/5', c: '#10b981' },
  ];

  return (
    <div>
      <div className="page-header"><div className="page-title">Analytics &amp; Reports</div><button className="btn-primary">📥 Export Report</button></div>
      <div className="stat-grid cols-4">
        <KpiCard label="Total Records" value="500+" sub="User profiles" color="#6366f1" icon="📊" onEdit={onEdit} />
        <KpiCard label="Health Events" value="24.8K" sub="This month" color="#10b981" icon="🏃" onEdit={onEdit} />
        <KpiCard label="Avg Health Score" value="74" sub="Platform-wide" color="#f59e0b" icon="❤️" onEdit={onEdit} />
        <KpiCard label="Reports Generated" value="1,250" sub="This month" color="#8b5cf6" icon="📋" onEdit={onEdit} />
      </div>
      <div className="grid-2">
        <div className="card">
          <div className="card-title">Users by Fitness Goal</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={goalDist} layout="vertical">
              <XAxis type="number" stroke="#475569" tick={{ fontSize: 10 }} />
              <YAxis dataKey="goal" type="category" stroke="#475569" tick={{ fontSize: 10 }} width={90} />
              <Tooltip {...TTP} />
              <Bar dataKey="count" name="Users" fill="rgba(99,102,241,.78)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">Monthly New Users</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MONTHLY_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="month" stroke="#475569" tick={{ fontSize: 10 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 10 }} />
              <Tooltip {...TTP} />
              <Bar dataKey="newUsers" name="New Users" fill="rgba(16,185,129,.78)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid-3">
        <div className="card">
          <div className="card-title">Sleep Quality</div>
          <ResponsiveContainer width="100%" height={175}>
            <PieChart><Pie data={sleepQ} cx="50%" cy="50%" outerRadius={70} dataKey="value" paddingAngle={3}>{sleepQ.map((d, i) => <Cell key={i} fill={d.color} />)}</Pie><Tooltip {...TTP} /></PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">BMI Categories</div>
          <ResponsiveContainer width="100%" height={175}>
            <PieChart><Pie data={bmiDist} cx="50%" cy="50%" outerRadius={70} dataKey="value" paddingAngle={3}>{bmiDist.map((d, i) => <Cell key={i} fill={d.color} />)}</Pie><Tooltip {...TTP} /></PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">Platform Metrics</div>
          {metrics.map(m => (
            <div key={m.l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid var(--border2)' }}>
              <span style={{ fontSize: 13, color: 'var(--muted)' }}>{m.l}</span>
              <span style={{ fontWeight: 700, color: m.c }}>{m.v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---- NOTIFICATIONS ----
export function NotificationsPage() {
  const [notifs, setNotifs] = useState([...NOTIFICATIONS]);
  const icons = { appointment: '📅', medicine: '💊', wellness: '🧘', fitness: '🏃', health: '❤️' };
  const cols  = { appointment: '#6366f1', medicine: '#10b981', wellness: '#8b5cf6', fitness: '#f59e0b', health: '#ef4444' };

  function markAll() { setNotifs(ns => ns.map(n => ({ ...n, read: true }))); }

  return (
    <div>
      <div className="page-header"><div className="page-title">Notifications</div><button className="btn-primary" onClick={markAll}>✓ Mark All Read</button></div>
      {notifs.map(n => (
        <div className={`notif-item ${!n.read ? 'unread' : ''}`} key={n.id}>
          <div className="nicon" style={{ fontSize: 21, flexShrink: 0 }}>{icons[n.type] || '🔔'}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: n.read ? 400 : 600, color: 'var(--text)', lineHeight: 1.45 }}>{n.msg}</div>
            <div style={{ fontSize: 11, color: 'var(--muted2)', marginTop: 3 }}>{n.time}</div>
          </div>
          {!n.read && <span className="tag" style={{ background: cols[n.type] + '20', color: cols[n.type], whiteSpace: 'nowrap' }}>New</span>}
        </div>
      ))}
    </div>
  );
}

// ---- HEALTH TOOLS ----
export function ToolsPage() {
  const [bmi, setBmi] = useState({ ht: '', wt: '', result: null });
  const [bmr, setBmr] = useState({ ht: '', wt: '', age: '', gender: 'Male', act: '1.55', result: null });
  const [water, setWater] = useState({ wt: '', act: '35', result: null });
  const [hr, setHr] = useState({ age: '', result: null });

  function calcBMI() {
    const h = +bmi.ht, w = +bmi.wt;
    if (!h || !w) return;
    const v = parseFloat((w / ((h / 100) ** 2)).toFixed(1));
    const cat = v < 18.5 ? 'Underweight' : v < 25 ? 'Normal' : v < 30 ? 'Overweight' : 'Obese';
    const col = { Underweight: '#06b6d4', Normal: '#10b981', Overweight: '#f59e0b', Obese: '#ef4444' }[cat];
    const tip = { Underweight: 'Consider increasing calorie intake with nutrient-rich foods.', Normal: 'Great! Maintain your healthy lifestyle with balanced diet and exercise.', Overweight: 'Consider moderate calorie reduction and increasing physical activity.', Obese: 'Consult a healthcare provider for a personalised weight management plan.' }[cat];
    const pct = Math.min(Math.max((v - 10) / 30 * 100, 2), 96);
    setBmi(s => ({ ...s, result: { v, cat, col, tip, pct } }));
  }

  function calcBMR() {
    const h = +bmr.ht, w = +bmr.wt, a = +bmr.age, act = +bmr.act;
    if (!h || !w || !a) return;
    const base = bmr.gender === 'Male' ? 10 * w + 6.25 * h - 5 * a + 5 : 10 * w + 6.25 * h - 5 * a - 161;
    const tdee = Math.round(base * act);
    setBmr(s => ({ ...s, result: { base: Math.round(base), tdee } }));
  }

  function calcWater() {
    const w = +water.wt, act = +water.act;
    if (!w) return;
    const L = ((w * act) / 1000).toFixed(1);
    setWater(s => ({ ...s, result: { L, glasses: Math.round((w * act) / 250) } }));
  }

  function calcHR() {
    const a = +hr.age;
    if (!a) return;
    const max = 220 - a;
    const zones = [
      { l: 'Warm-up',   min: 50, max: 60, c: '#06b6d4' },
      { l: 'Fat Burn',  min: 60, max: 70, c: '#10b981' },
      { l: 'Aerobic',   min: 70, max: 80, c: '#f59e0b' },
      { l: 'Anaerobic', min: 80, max: 90, c: '#ef4444' },
      { l: 'Max',       min: 90, max: 100, c: '#dc2626' },
    ].map(z => ({ ...z, lo: Math.round(max * z.min / 100), hi: Math.round(max * z.max / 100) }));
    setHr(s => ({ ...s, result: { max, zones } }));
  }

  const fi = { width: '100%', padding: '10px 13px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 14, outline: 'none', marginTop: 5 };
  const lbl = { display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 };

  return (
    <div>
      <div className="page-header"><div className="page-title">🧮 Health Tools</div></div>
      <div className="grid-2">
        {/* BMI */}
        <div className="card">
          <div className="card-title">BMI Calculator</div>
          <label style={lbl}>Height (cm)<input style={fi} type="number" placeholder="170" value={bmi.ht} onChange={e => setBmi(s => ({ ...s, ht: e.target.value }))} onInput={calcBMI} /></label>
          <label style={lbl}>Weight (kg)<input style={fi} type="number" placeholder="70" value={bmi.wt} onChange={e => { setBmi(s => ({ ...s, wt: e.target.value })); setTimeout(calcBMI, 0); }} /></label>
          <button className="btn-primary" style={{ width: '100%' }} onClick={calcBMI}>Calculate BMI</button>
          {bmi.result && (
            <div>
              <div className="bmi-gradient-bar"><div className="bmi-pointer" style={{ left: bmi.result.pct + '%' }} /></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--muted)', marginBottom: 12 }}>
                <span>Underweight</span><span>Normal</span><span>Overweight</span><span>Obese</span>
              </div>
              <div className="bmi-result-box" style={{ background: bmi.result.col + '15', border: `1px solid ${bmi.result.col}35` }}>
                <div className="bmi-big-num" style={{ color: bmi.result.col }}>{bmi.result.v}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: bmi.result.col, marginTop: 4 }}>{bmi.result.cat}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 8 }}>{bmi.result.tip}</div>
              </div>
            </div>
          )}
        </div>

        {/* BMR */}
        <div className="card">
          <div className="card-title">Daily Calorie Needs (BMR/TDEE)</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <label style={lbl}>Height (cm)<input style={fi} type="number" placeholder="170" value={bmr.ht} onChange={e => setBmr(s => ({ ...s, ht: e.target.value }))} /></label>
            <label style={lbl}>Weight (kg)<input style={fi} type="number" placeholder="70" value={bmr.wt} onChange={e => setBmr(s => ({ ...s, wt: e.target.value }))} /></label>
            <label style={lbl}>Age<input style={fi} type="number" placeholder="25" value={bmr.age} onChange={e => setBmr(s => ({ ...s, age: e.target.value }))} /></label>
            <label style={lbl}>Gender<select style={fi} value={bmr.gender} onChange={e => setBmr(s => ({ ...s, gender: e.target.value }))}><option>Male</option><option>Female</option></select></label>
          </div>
          <label style={lbl}>Activity Level
            <select style={fi} value={bmr.act} onChange={e => setBmr(s => ({ ...s, act: e.target.value }))}>
              <option value="1.2">Sedentary</option><option value="1.375">Light (1–3d/wk)</option><option value="1.55">Moderate (3–5d/wk)</option><option value="1.725">Active (6–7d/wk)</option><option value="1.9">Very Active</option>
            </select>
          </label>
          <button className="btn-primary" style={{ width: '100%' }} onClick={calcBMR}>Calculate</button>
          {bmr.result && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
              {[{ l: 'BMR (Base)', v: bmr.result.base, c: '#6366f1' }, { l: 'TDEE (With Activity)', v: bmr.result.tdee, c: '#10b981' }].map(r => (
                <div key={r.l} style={{ background: r.c + '12', border: `1px solid ${r.c}25`, borderRadius: 10, padding: 14, textAlign: 'center' }}>
                  <div style={{ fontSize: 10, color: 'var(--muted)' }}>{r.l}</div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: r.c, marginTop: 4 }}>{r.v}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>kcal/day</div>
                </div>
              ))}
              {[{ l: 'Weight Loss', v: bmr.result.tdee - 500, c: '#ef4444' }, { l: 'Maintain', v: bmr.result.tdee, c: '#10b981' }, { l: 'Muscle Gain', v: bmr.result.tdee + 300, c: '#6366f1' }].map(g => (
                <div key={g.l} style={{ background: g.c + '10', border: `1px solid ${g.c}22`, borderRadius: 9, padding: '10px', textAlign: 'center' }}>
                  <div style={{ fontSize: 10, color: 'var(--muted)' }}>{g.l}</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: g.c }}>{g.v}</div>
                  <div style={{ fontSize: 10, color: 'var(--muted)' }}>kcal</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid-2">
        {/* Water */}
        <div className="card">
          <div className="card-title">💧 Daily Water Intake Calculator</div>
          <label style={lbl}>Weight (kg)<input style={fi} type="number" placeholder="70" value={water.wt} onChange={e => setWater(s => ({ ...s, wt: e.target.value }))} /></label>
          <label style={lbl}>Activity Level
            <select style={fi} value={water.act} onChange={e => setWater(s => ({ ...s, act: e.target.value }))}>
              <option value="30">Sedentary</option><option value="35">Light Activity</option><option value="40">Moderate</option><option value="45">Active</option><option value="50">Very Active</option>
            </select>
          </label>
          <button className="btn-primary" style={{ width: '100%' }} onClick={calcWater}>Calculate</button>
          {water.result && (
            <div style={{ textAlign: 'center', marginTop: 18 }}>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 6 }}>Recommended Daily Water Intake</div>
              <div style={{ fontSize: 52, fontWeight: 900, color: '#06b6d4', lineHeight: 1 }}>{water.result.L}<span style={{ fontSize: 22 }}>L</span></div>
              <div style={{ fontSize: 14, color: 'var(--muted)', marginTop: 8 }}>≈ {water.result.glasses} glasses per day</div>
            </div>
          )}
        </div>

        {/* Heart Rate */}
        <div className="card">
          <div className="card-title">💓 Max Heart Rate &amp; Training Zones</div>
          <label style={lbl}>Age<input style={fi} type="number" placeholder="30" value={hr.age} onChange={e => setHr(s => ({ ...s, age: e.target.value }))} /></label>
          <button className="btn-primary" style={{ width: '100%' }} onClick={calcHR}>Calculate</button>
          {hr.result && (
            <div style={{ marginTop: 16 }}>
              <div style={{ textAlign: 'center', marginBottom: 14 }}>
                <div style={{ fontSize: 13, color: 'var(--muted)' }}>Max Heart Rate</div>
                <div style={{ fontSize: 48, fontWeight: 900, color: '#ef4444', lineHeight: 1 }}>{hr.result.max} <span style={{ fontSize: 18 }}>bpm</span></div>
              </div>
              {hr.result.zones.map(z => (
                <div key={z.l} style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 8 }}>
                  <span style={{ width: 80, fontSize: 12, color: 'var(--text)' }}>{z.l}</span>
                  <div style={{ flex: 1, height: 6, borderRadius: 3, background: z.c + '25', overflow: 'hidden' }}>
                    <div style={{ width: `${z.max - z.min + 20}%`, height: '100%', background: z.c, borderRadius: 3 }} />
                  </div>
                  <span style={{ fontSize: 12, minWidth: 90, color: z.c, fontWeight: 600 }}>{z.lo}–{z.hi} bpm</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- PROFILE ----
export function ProfilePage({ user }) {
  const [profile, setProfile] = useState({ age: 28, gender: 'Male', height: 172, weight: 70, goal: 'General Fitness', activity: 'Moderate', blood: 'O+', steps: 8432, water: 2.4 });
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ ...profile });

  function save() { setProfile(draft); setEditing(false); }

  const bmi = profile.height && profile.weight ? parseFloat((profile.weight / ((profile.height / 100) ** 2)).toFixed(1)) : 0;
  const bmiCat = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';

  return (
    <div>
      <div className="page-header"><div className="page-title">My Profile</div><button className="btn-primary" onClick={() => setEditing(true)}>✏️ Edit Profile</button></div>
      <div className="grid-2-1">
        <div className="card">
          <div style={{ textAlign: 'center', paddingBottom: 18, borderBottom: '1px solid var(--border)' }}>
            <div className="profile-avatar" style={{ background: user.color }}>{user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}</div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{user.name}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 3 }}>{user.email}</div>
            <span className="tag" style={{ background: 'rgba(99,102,241,.2)', color: '#818cf8', marginTop: 8, fontSize: 12 }}>{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</span>
          </div>
          <div className="profile-grid">
            {[
              ['Age', profile.age ? profile.age + ' years' : '—'],
              ['Gender', profile.gender || '—'],
              ['Height', profile.height ? profile.height + ' cm' : '—'],
              ['Weight', profile.weight ? profile.weight + ' kg' : '—'],
              ['BMI', bmi ? `${bmi} (${bmiCat})` : '—'],
              ['Blood Group', profile.blood || '—'],
              ['Fitness Goal', profile.goal || '—'],
              ['Activity Level', profile.activity || '—'],
            ].map(([l, v]) => (
              <div className="profile-field" key={l}><div className="pf-label">{l}</div><div className="pf-value">{v}</div></div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card">
            <div className="card-title">Today's Summary</div>
            {[['👟 Steps', profile.steps?.toLocaleString(), '#6366f1', 'rgba(99,102,241,.08)'],
              ['🔥 Calories', '412 kcal', '#f59e0b', 'rgba(245,158,11,.08)'],
              ['🌙 Sleep', '7.2h', '#8b5cf6', 'rgba(139,92,246,.08)'],
              ['💧 Water', profile.water + 'L', '#06b6d4', 'rgba(6,182,212,.08)'],
              ['😊 Mood', '7.2/10', '#10b981', 'rgba(16,185,129,.08)']].map(([l, v, c, bg]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 10, background: bg, borderRadius: 9, marginBottom: 8 }}>
                <span style={{ fontSize: 13 }}>{l}</span>
                <span style={{ fontWeight: 700, color: c }}>{v}</span>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-title">Quick Actions</div>
            {[['🧮 Calculate my BMI', 'tools'], ['🏃 Log a workout', 'fitness'], ['📅 Book appointment', 'appointments'], ['🤖 Ask AI Assistant', null]].map(([l]) => (
              <button key={l} style={{ display: 'block', width: '100%', padding: '10px 14px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 9, color: 'var(--text2)', fontSize: 13, fontWeight: 600, textAlign: 'left', marginBottom: 8, cursor: 'pointer' }}>{l}</button>
            ))}
          </div>
        </div>
      </div>

      {editing && (
        <div className="modal-overlay open" onClick={e => e.target.className.includes('modal-overlay') && setEditing(false)}>
          <div className="modal-box">
            <div className="modal-title">Edit My Profile <button className="modal-close-btn" onClick={() => setEditing(false)}>✕</button></div>
            <div className="form-row">
              <div className="form-field"><label>Age</label><input className="form-input" type="number" value={draft.age} onChange={e => setDraft(s => ({ ...s, age: +e.target.value }))} /></div>
              <div className="form-field"><label>Gender</label><select className="form-input" value={draft.gender} onChange={e => setDraft(s => ({ ...s, gender: e.target.value }))}><option>Male</option><option>Female</option><option>Other</option></select></div>
            </div>
            <div className="form-row">
              <div className="form-field"><label>Height (cm)</label><input className="form-input" type="number" value={draft.height} onChange={e => setDraft(s => ({ ...s, height: +e.target.value }))} /></div>
              <div className="form-field"><label>Weight (kg)</label><input className="form-input" type="number" value={draft.weight} onChange={e => setDraft(s => ({ ...s, weight: +e.target.value }))} /></div>
            </div>
            <div className="form-field"><label>Fitness Goal</label><select className="form-input" value={draft.goal} onChange={e => setDraft(s => ({ ...s, goal: e.target.value }))}>{['Weight Loss','Muscle Gain','Endurance','Flexibility','General Fitness','Stress Relief','Maintain Weight'].map(g => <option key={g}>{g}</option>)}</select></div>
            <div className="form-field"><label>Activity Level</label><select className="form-input" value={draft.activity} onChange={e => setDraft(s => ({ ...s, activity: e.target.value }))}>{['Sedentary','Light','Moderate','Active','Very Active'].map(a => <option key={a}>{a}</option>)}</select></div>
            <div className="form-row">
              <div className="form-field"><label>Blood Group</label><select className="form-input" value={draft.blood} onChange={e => setDraft(s => ({ ...s, blood: e.target.value }))}>{['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(b => <option key={b}>{b}</option>)}</select></div>
              <div className="form-field"><label>Today's Steps</label><input className="form-input" type="number" value={draft.steps} onChange={e => setDraft(s => ({ ...s, steps: +e.target.value }))} /></div>
            </div>
            <div className="form-field"><label>Water Intake (L)</label><input className="form-input" type="number" step="0.1" value={draft.water} onChange={e => setDraft(s => ({ ...s, water: +e.target.value }))} /></div>
            <div className="modal-actions"><button className="modal-cancel" onClick={() => setEditing(false)}>Cancel</button><button className="modal-save" onClick={save}>Save Profile</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
