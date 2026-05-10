import { useState, useMemo } from 'react';
import { USERS, getInitials, getAvatarColor } from '../data/seedData';

const BMI_COLOR = { Underweight: '#06b6d4', Normal: '#10b981', Overweight: '#f59e0b', Obese: '#ef4444' };
const ACT_COLOR = { Sedentary: '#94a3b8', Light: '#06b6d4', Moderate: '#6366f1', Active: '#10b981', 'Very Active': '#f59e0b' };

function UserRow({ u }) {
  return (
    <tr>
      <td>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div className="avatar" style={{ width: 30, height: 30, fontSize: 10, background: u.color }}>{u.initials}</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text)' }}>{u.name}</div>
            <div style={{ fontSize: 11, color: 'var(--muted2)' }}>{u.email}</div>
          </div>
        </div>
      </td>
      <td>{u.age} / {u.gender[0]}</td>
      <td>
        <span style={{ fontWeight: 700, color: BMI_COLOR[u.bmiCategory], marginRight: 6 }}>{u.bmi}</span>
        <span className="tag" style={{ background: BMI_COLOR[u.bmiCategory] + '20', color: BMI_COLOR[u.bmiCategory] }}>{u.bmiCategory}</span>
      </td>
      <td style={{ fontSize: 12, color: 'var(--muted)' }}>{u.goal}</td>
      <td>{u.steps.toLocaleString()}</td>
      <td><span className="tag" style={{ background: ACT_COLOR[u.activityLevel] + '20', color: ACT_COLOR[u.activityLevel] }}>{u.activityLevel}</span></td>
      <td><span className="tag" style={{ background: 'rgba(99,102,241,.15)', color: '#818cf8' }}>{u.bloodGroup}</span></td>
    </tr>
  );
}

const PER_PAGE = 12;

export default function UsersPage() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('id');
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [showAdd, setShowAdd] = useState(false);
  const [newUser, setNewUser] = useState({ fn: '', ln: '', age: '', gender: 'Male', height: '', weight: '', goal: 'General Fitness', blood: 'O+' });

  const allUsers = useMemo(() => [...USERS], []);

  const filtered = useMemo(() => {
    let u = allUsers;
    if (search) u = u.filter(x => x.name.toLowerCase().includes(search.toLowerCase()) || x.email.toLowerCase().includes(search.toLowerCase()));
    if (filter !== 'all') u = u.filter(x => x.bmiCategory === filter || x.activityLevel === filter);
    return [...u].sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : sort === 'age' ? a.age - b.age : sort === 'bmi' ? a.bmi - b.bmi : a.id - b.id);
  }, [search, sort, filter, allUsers]);

  const pages = Math.ceil(filtered.length / PER_PAGE);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  function addUser() {
    if (!newUser.fn || !newUser.ln) { alert('Enter first and last name'); return; }
    const name = `${newUser.fn} ${newUser.ln}`;
    const ht = +newUser.height || 170, wt = +newUser.weight || 70;
    const bmi = parseFloat((wt / ((ht / 100) ** 2)).toFixed(1));
    USERS.unshift({ id: USERS.length + 1, name, age: +newUser.age || 25, gender: newUser.gender, email: `${name.toLowerCase().replace(/ /g, '.')}@health.com`, phone: '', height: ht, weight: wt, bmi, bmiCategory: bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese', goal: newUser.goal, steps: 8000, calories: 2000, sleepHours: 7, mood: 'Calm', activityLevel: 'Moderate', bloodGroup: newUser.blood, joinDate: new Date().toISOString().split('T')[0], color: getAvatarColor(name), initials: getInitials(name) });
    setShowAdd(false);
    setNewUser({ fn: '', ln: '', age: '', gender: 'Male', height: '', weight: '', goal: 'General Fitness', blood: 'O+' });
  }

  const stats = [
    { l: 'Total', v: USERS.length, c: '#6366f1' },
    { l: 'Normal BMI', v: USERS.filter(u => u.bmiCategory === 'Normal').length, c: '#10b981' },
    { l: 'Overweight', v: USERS.filter(u => u.bmiCategory === 'Overweight').length, c: '#f59e0b' },
    { l: 'Very Active', v: USERS.filter(u => u.activityLevel === 'Very Active').length, c: '#06b6d4' },
    { l: 'New This Week', v: 34, c: '#8b5cf6' },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Users <span className="tag" style={{ background: 'rgba(99,102,241,.2)', color: '#818cf8', fontSize: 13, marginLeft: 8 }}>{USERS.length}</span></div>
          <div className="page-sub">Manage all 500+ registered health platform users</div>
        </div>
        <button className="btn-primary" onClick={() => setShowAdd(true)}>+ Add User</button>
      </div>

      {/* Stat row */}
      <div className="stat-grid cols-5" style={{ marginBottom: 16 }}>
        {stats.map(s => (
          <div key={s.l} style={{ background: s.c + '12', border: `1px solid ${s.c}30`, borderRadius: 12, padding: '13px 15px' }}>
            <div style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.06em' }}>{s.l}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: s.c, marginTop: 4 }}>{s.v}</div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="search-row">
        <input className="search-input" placeholder="🔍 Search by name or email…" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
        <select className="filter-select" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="id">Sort: ID</option><option value="name">Sort: Name</option><option value="age">Sort: Age</option><option value="bmi">Sort: BMI</option>
        </select>
        <select className="filter-select" value={filter} onChange={e => { setFilter(e.target.value); setPage(1); }}>
          <option value="all">All Users</option><option value="Normal">Normal BMI</option><option value="Overweight">Overweight</option><option value="Obese">Obese</option><option value="Very Active">Very Active</option><option value="Sedentary">Sedentary</option>
        </select>
      </div>

      <div className="card">
        <table className="data-table">
          <thead><tr>{['User', 'Age/Gender', 'BMI', 'Goal', 'Steps', 'Activity', 'Blood'].map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{paged.map(u => <UserRow key={u.id} u={u} />)}</tbody>
        </table>
        <div className="pager">
          <span className="pager-info">Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}</span>
          <div className="pager-btns">
            <button className="page-btn" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
            {Array.from({ length: Math.min(5, pages) }, (_, i) => { const p = Math.max(1, page - 2) + i; return p <= pages ? <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button> : null; })}
            <button className="page-btn" disabled={page >= pages} onClick={() => setPage(p => p + 1)}>Next →</button>
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      {showAdd && (
        <div className="modal-overlay open" onClick={e => e.target.className.includes('modal-overlay') && setShowAdd(false)}>
          <div className="modal-box">
            <div className="modal-title">Add New User <button className="modal-close-btn" onClick={() => setShowAdd(false)}>✕</button></div>
            <div className="form-row">
              <div className="form-field"><label>First Name</label><input className="form-input" value={newUser.fn} onChange={e => setNewUser(s => ({ ...s, fn: e.target.value }))} placeholder="Aarav" /></div>
              <div className="form-field"><label>Last Name</label><input className="form-input" value={newUser.ln} onChange={e => setNewUser(s => ({ ...s, ln: e.target.value }))} placeholder="Shah" /></div>
            </div>
            <div className="form-row">
              <div className="form-field"><label>Age</label><input className="form-input" type="number" value={newUser.age} onChange={e => setNewUser(s => ({ ...s, age: e.target.value }))} placeholder="25" /></div>
              <div className="form-field"><label>Gender</label><select className="form-input" value={newUser.gender} onChange={e => setNewUser(s => ({ ...s, gender: e.target.value }))}><option>Male</option><option>Female</option><option>Other</option></select></div>
            </div>
            <div className="form-row">
              <div className="form-field"><label>Height (cm)</label><input className="form-input" type="number" value={newUser.height} onChange={e => setNewUser(s => ({ ...s, height: e.target.value }))} placeholder="170" /></div>
              <div className="form-field"><label>Weight (kg)</label><input className="form-input" type="number" value={newUser.weight} onChange={e => setNewUser(s => ({ ...s, weight: e.target.value }))} placeholder="70" /></div>
            </div>
            <div className="form-field"><label>Fitness Goal</label><select className="form-input" value={newUser.goal} onChange={e => setNewUser(s => ({ ...s, goal: e.target.value }))}>{['Weight Loss','Muscle Gain','Endurance','General Fitness','Stress Relief'].map(g => <option key={g}>{g}</option>)}</select></div>
            <div className="form-field"><label>Blood Group</label><select className="form-input" value={newUser.blood} onChange={e => setNewUser(s => ({ ...s, blood: e.target.value }))}>{['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(b => <option key={b}>{b}</option>)}</select></div>
            <div className="modal-actions"><button className="modal-cancel" onClick={() => setShowAdd(false)}>Cancel</button><button className="modal-save" onClick={addUser}>Add User</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
