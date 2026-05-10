import { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { WORKOUT_DATA, SLEEP_DATA, MOOD_DATA, DIET_DATA, MONTHLY_DATA, getBMIDistribution } from '../data/seedData';

const TTP = { contentStyle: { background: '#1e293b', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 10, color: '#f1f5f9', fontSize: 12 }, labelStyle: { color: '#94a3b8' } };

function StatCard({ label, value, sub, color, icon, editKey, onEdit }) {
  return (
    <div className="stat-card" style={{ background: `linear-gradient(135deg,${color}18,${color}05)`, border: `1px solid ${color}30` }}>
      <div className="sc-icon">{icon}</div>
      <div className="sc-label">{label}</div>
      <div className="sc-value" id={editKey}>{value}</div>
      <div className="sc-sub">{sub}</div>
      {onEdit && <button className="sc-edit" onClick={() => onEdit(label, editKey, value)}>✏️ Edit</button>}
    </div>
  );
}

export default function Dashboard({ user, stats, onEditStat }) {
  const bmiDist = getBMIDistribution();
  const weekWk = WORKOUT_DATA.slice(-7);
  const weekSl = SLEEP_DATA.slice(-7);
  const weekMd = MOOD_DATA.slice(-7);
  const weekDt = DIET_DATA.slice(-7);

  return (
    <div>
      {/* Welcome banner */}
      <div className="welcome-banner">
        <div>
          <div style={{ fontSize: 21, fontWeight: 800, marginBottom: 3 }}>Welcome back, {user.name.split(' ')[0]} 👋</div>
          <div style={{ fontSize: 13, color: 'var(--muted)' }}>Platform health summary · {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 2 }}>Health Score</div>
          <div className="score-value">{stats['wb-score'] || 87}</div>
          <div style={{ fontSize: 12, color: '#10b981' }}>↑ 3 pts this week</div>
        </div>
      </div>

      {/* Row 1 */}
      <div className="stat-grid cols-4">
        <StatCard label="Total Users" value={stats['d-users'] || '500+'} sub={stats['d-users-s'] || '420 active today'} color="#6366f1" icon="👥" editKey="d-users" onEdit={onEditStat} />
        <StatCard label="Today's Steps" value={stats['d-steps'] || '8,432'} sub={stats['d-steps-s'] || 'Goal: 10,000'} color="#10b981" icon="👟" editKey="d-steps" onEdit={onEditStat} />
        <StatCard label="Calories Burned" value={stats['d-cal'] || '412'} sub={stats['d-cal-s'] || 'kcal today'} color="#f59e0b" icon="🔥" editKey="d-cal" onEdit={onEditStat} />
        <StatCard label="Appointments" value={stats['d-appt'] || '14'} sub={stats['d-appt-s'] || 'Upcoming today'} color="#06b6d4" icon="📅" editKey="d-appt" onEdit={onEditStat} />
      </div>

      {/* Row 2 */}
      <div className="stat-grid cols-4">
        <StatCard label="Medicines Taken" value={stats['d-med'] || '23/30'} sub={stats['d-med-s'] || '76% adherence'} color="#8b5cf6" icon="💊" editKey="d-med" onEdit={onEditStat} />
        <StatCard label="Avg Sleep" value={stats['d-sleep'] || '7.2h'} sub={stats['d-sleep-s'] || 'Score: 82/100'} color="#10b981" icon="🌙" editKey="d-sleep" onEdit={onEditStat} />
        <StatCard label="Heart Rate" value={stats['d-hr'] || '72'} sub={stats['d-hr-s'] || 'bpm resting'} color="#ef4444" icon="💓" editKey="d-hr" onEdit={onEditStat} />
        <StatCard label="Water Intake" value={stats['d-water'] || '2.4L'} sub={stats['d-water-s'] || 'Goal: 3L'} color="#06b6d4" icon="💧" editKey="d-water" onEdit={onEditStat} />
      </div>

      {/* Row 3 */}
      <div className="stat-grid cols-4">
        <StatCard label="Daily Calories" value={stats['d-dcal'] || '2,120'} sub="kcal consumed" color="#f59e0b" icon="🍽️" editKey="d-dcal" onEdit={onEditStat} />
        <StatCard label="Meditation Streak" value={stats['d-streak'] || '12 days'} sub="Current streak" color="#6366f1" icon="🧘" editKey="d-streak" onEdit={onEditStat} />
        <StatCard label="Mood Score" value={stats['d-mood'] || '7.2/10'} sub="Today's rating" color="#10b981" icon="😊" editKey="d-mood" onEdit={onEditStat} />
        <StatCard label="Overall BMI" value={stats['d-bmi'] || '24.8'} sub="Normal range" color="#8b5cf6" icon="📊" editKey="d-bmi" onEdit={onEditStat} />
      </div>

      {/* Charts row 1 */}
      <div className="grid-2-1">
        <div className="card">
          <div className="card-title">Weekly Activity — Calories &amp; Duration</div>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={weekWk}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/><stop offset="95%" stopColor="#6366f1" stopOpacity={0}/></linearGradient>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="label" stroke="#475569" tick={{ fontSize: 11 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
              <Tooltip {...TTP} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
              <Area type="monotone" dataKey="calories" stroke="#6366f1" fill="url(#g1)" name="Calories" strokeWidth={2} />
              <Area type="monotone" dataKey="duration" stroke="#10b981" fill="url(#g2)" name="Duration (min)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">BMI Distribution</div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={bmiDist} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                {bmiDist.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip {...TTP} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, marginTop: 8 }}>
            {bmiDist.map(d => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: d.color, flexShrink: 0, display: 'inline-block' }} />
                <span style={{ color: 'var(--muted)' }}>{d.name}: <strong style={{ color: 'var(--text)' }}>{d.value}</strong></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid-3">
        <div className="card">
          <div className="card-title">Sleep This Week</div>
          <ResponsiveContainer width="100%" height={155}>
            <BarChart data={weekSl}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="label" stroke="#475569" tick={{ fontSize: 10 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 10 }} domain={[0, 10]} />
              <Tooltip {...TTP} />
              <Bar dataKey="hours" name="Hours" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">Stress &amp; Energy</div>
          <ResponsiveContainer width="100%" height={155}>
            <LineChart data={weekMd}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="label" stroke="#475569" tick={{ fontSize: 10 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 10 }} domain={[0, 10]} />
              <Tooltip {...TTP} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
              <Line type="monotone" dataKey="stress" stroke="#ef4444" dot={false} strokeWidth={2} name="Stress" />
              <Line type="monotone" dataKey="energy" stroke="#10b981" dot={false} strokeWidth={2} name="Energy" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-title">Nutrition Breakdown</div>
          <ResponsiveContainer width="100%" height={155}>
            <BarChart data={weekDt}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="label" stroke="#475569" tick={{ fontSize: 10 }} />
              <YAxis stroke="#475569" tick={{ fontSize: 10 }} />
              <Tooltip {...TTP} />
              <Bar dataKey="protein" name="Protein" stackId="a" fill="#6366f1" />
              <Bar dataKey="carbs" name="Carbs" stackId="a" fill="#f59e0b" />
              <Bar dataKey="fat" name="Fat" stackId="a" fill="#ef4444" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly growth */}
      <div className="card">
        <div className="card-title">Monthly Platform Growth</div>
        <ResponsiveContainer width="100%" height={190}>
          <LineChart data={MONTHLY_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
            <XAxis dataKey="month" stroke="#475569" tick={{ fontSize: 11 }} />
            <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
            <Tooltip {...TTP} />
            <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8' }} />
            <Line type="monotone" dataKey="activeUsers" stroke="#6366f1" strokeWidth={2} dot={false} name="Active Users" />
            <Line type="monotone" dataKey="appointments" stroke="#10b981" strokeWidth={2} dot={false} name="Appointments" />
            <Line type="monotone" dataKey="newUsers" stroke="#f59e0b" strokeWidth={2} dot={false} name="New Users" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
