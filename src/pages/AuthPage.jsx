import { useState } from 'react';
import { DEMO_ACCOUNTS } from '../data/seedData';

export default function AuthPage({ onLogin }) {
  const [tab, setTab] = useState('signin');
  const [siEmail, setSiEmail] = useState('');
  const [siPwd, setSiPwd]   = useState('');
  const [siErr, setSiErr]   = useState('');
  const [siOk, setSiOk]     = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  // Sign-up fields
  const [su, setSu] = useState({ fn:'', ln:'', email:'', pwd:'', cpwd:'', age:'', gender:'', height:'', weight:'', goal:'', blood:'', terms:false });
  const [suErr, setSuErr] = useState('');
  const [suOk, setSuOk]   = useState('');
  const [pwdStr, setPwdStr] = useState({ pct:0, color:'#ef4444', label:'' });
  const [createdAccounts] = useState({});

  function fill(e, p) { setSiEmail(e); setSiPwd(p); }
  function flash(setFn, msg, delay = 3500) { setFn(msg); setTimeout(() => setFn(''), delay); }

  function pwdStrength(v) {
    let s = 0;
    if (v.length >= 6) s += 25;
    if (v.length >= 8) s += 25;
    if (/[A-Z]/.test(v) && /[0-9]/.test(v)) s += 25;
    if (/[^A-Za-z0-9]/.test(v)) s += 25;
    const color = s >= 75 ? '#10b981' : s >= 50 ? '#f59e0b' : '#ef4444';
    const label = s >= 75 ? 'Strong' : s >= 50 ? 'Medium' : v.length > 0 ? 'Weak' : '';
    setPwdStr({ pct: s, color, label });
  }

  function doLogin() {
    if (!siEmail || !siPwd) { flash(setSiErr, 'Please enter your email and password.'); return; }
    setLoading(true);
    setTimeout(() => {
      const acc = DEMO_ACCOUNTS[siEmail] || createdAccounts[siEmail];
      if (acc && (acc.password || acc.pwd) === siPwd) {
        onLogin({ email: siEmail, name: acc.name, role: acc.role, color: acc.color });
      } else {
        flash(setSiErr, 'Invalid credentials. Try the demo accounts below.');
        setLoading(false);
      }
    }, 700);
  }

  function doSignUp() {
    if (!su.fn || !su.ln || !su.email || !su.pwd) { flash(setSuErr, 'Please fill in all required fields.'); return; }
    if (su.pwd.length < 6) { flash(setSuErr, 'Password must be at least 6 characters.'); return; }
    if (su.pwd !== su.cpwd) { flash(setSuErr, 'Passwords do not match.'); return; }
    if (!su.terms) { flash(setSuErr, 'Please accept the Terms of Service.'); return; }
    if (DEMO_ACCOUNTS[su.email]) { flash(setSuErr, 'An account with this email already exists.'); return; }
    createdAccounts[su.email] = { pwd: su.pwd, name: `${su.fn} ${su.ln}`, role: 'user', color: '#f59e0b' };
    flash(setSuOk, `Account created for ${su.fn}! You can now sign in.`, 3000);
    setTimeout(() => { setTab('signin'); setSiEmail(su.email); }, 1500);
  }

  const inputCls = 'form-input';
  const labelCls = 'form-field';

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Header */}
        <div className="auth-top">
          <div style={{ fontSize: 46, marginBottom: 8 }}>⚕️</div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>HealthAxis</h1>
          <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 5 }}>Your complete wellness &amp; healthcare platform</p>
        </div>

        {/* Tabs */}
        <div className="auth-tabs">
          <button className={`auth-tab ${tab === 'signin' ? 'active' : ''}`} onClick={() => setTab('signin')}>Sign In</button>
          <button className={`auth-tab ${tab === 'signup' ? 'active' : ''}`} onClick={() => setTab('signup')}>Create Account</button>
        </div>

        <div className="auth-body">
          {/* ---- SIGN IN ---- */}
          {tab === 'signin' && (
            <div>
              {siErr && <div className="msg-error" style={{ display: 'block' }}>{siErr}</div>}
              {siOk  && <div className="msg-success" style={{ display: 'block' }}>{siOk}</div>}

              <div className={labelCls}><label>Email Address</label>
                <input className={inputCls} type="email" placeholder="your@email.com" value={siEmail} onChange={e => setSiEmail(e.target.value)} onKeyDown={e => e.key === 'Enter' && doLogin()} />
              </div>

              <div className={labelCls}><label>Password</label>
                <div style={{ position: 'relative' }}>
                  <input className={inputCls} type={showPwd ? 'text' : 'password'} placeholder="Enter password" value={siPwd} onChange={e => setSiPwd(e.target.value)} onKeyDown={e => e.key === 'Enter' && doLogin()} style={{ paddingRight: 40 }} />
                  <button onClick={() => setShowPwd(p => !p)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--muted)', fontSize: 16, cursor: 'pointer' }}>{showPwd ? '🙈' : '👁️'}</button>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--muted)', cursor: 'pointer' }}>
                  <input type="checkbox" style={{ accentColor: 'var(--primary)' }} /> Remember me
                </label>
                <span style={{ fontSize: 12, color: 'var(--primary)', cursor: 'pointer' }} onClick={() => flash(setSiOk, 'Password reset link sent! (Demo: use demo accounts below)')}>Forgot password?</span>
              </div>

              <button className="btn-primary" style={{ width: '100%', padding: '13px', fontSize: 15 }} disabled={loading} onClick={doLogin}>
                {loading ? 'Signing in…' : 'Sign In to HealthAxis'}
              </button>

              <div className="divider">or sign in with</div>
              <div className="social-row">
                <button className="social-btn" onClick={() => flash(setSiErr, 'Social login is demo-only. Use email/password.')}>🔵 Google</button>
                <button className="social-btn" onClick={() => flash(setSiErr, 'Social login is demo-only. Use email/password.')}>🍎 Apple</button>
              </div>

              {/* Demo accounts */}
              <div className="demo-box">
                <h5 style={{ fontSize: 10, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8 }}>🎯 Demo Accounts — Click to autofill</h5>
                {Object.entries(DEMO_ACCOUNTS).map(([email, acc]) => (
                  <div className="demo-row" key={email} onClick={() => fill(email, acc.password)}>
                    <span>{email} · {acc.password}</span>
                    <span className="tag" style={{ background: acc.role === 'admin' ? 'rgba(99,102,241,.2)' : acc.role === 'doctor' ? 'rgba(16,185,129,.2)' : 'rgba(245,158,11,.2)', color: acc.role === 'admin' ? '#818cf8' : acc.role === 'doctor' ? '#34d399' : '#fbbf24' }}>{acc.role}</span>
                  </div>
                ))}
                <p style={{ fontSize: 11, color: 'var(--muted2)', marginTop: 8 }}>💡 Click any row to auto-fill credentials</p>
              </div>
            </div>
          )}

          {/* ---- SIGN UP ---- */}
          {tab === 'signup' && (
            <div>
              {suErr && <div className="msg-error" style={{ display: 'block' }}>{suErr}</div>}
              {suOk  && <div className="msg-success" style={{ display: 'block' }}>{suOk}</div>}

              <div className="form-row">
                <div className={labelCls}><label>First Name</label><input className={inputCls} placeholder="Aarav" value={su.fn} onChange={e => setSu(s => ({ ...s, fn: e.target.value }))} /></div>
                <div className={labelCls}><label>Last Name</label><input className={inputCls} placeholder="Shah" value={su.ln} onChange={e => setSu(s => ({ ...s, ln: e.target.value }))} /></div>
              </div>
              <div className={labelCls}><label>Email Address</label><input className={inputCls} type="email" placeholder="aarav@example.com" value={su.email} onChange={e => setSu(s => ({ ...s, email: e.target.value }))} /></div>
              <div className="form-row">
                <div className={labelCls}><label>Password</label>
                  <input className={inputCls} type="password" placeholder="Min 6 chars" value={su.pwd} onChange={e => { setSu(s => ({ ...s, pwd: e.target.value })); pwdStrength(e.target.value); }} />
                  {su.pwd.length > 0 && (<><div className="strength-bar"><div className="strength-fill" style={{ width: pwdStr.pct + '%', background: pwdStr.color }} /></div><div style={{ fontSize: 11, color: pwdStr.color, marginTop: 3 }}>{pwdStr.label}</div></>)}
                </div>
                <div className={labelCls}><label>Confirm Password</label><input className={inputCls} type="password" placeholder="Repeat password" value={su.cpwd} onChange={e => setSu(s => ({ ...s, cpwd: e.target.value }))} /></div>
              </div>
              <div className="form-row">
                <div className={labelCls}><label>Age</label><input className={inputCls} type="number" placeholder="25" value={su.age} onChange={e => setSu(s => ({ ...s, age: e.target.value }))} /></div>
                <div className={labelCls}><label>Gender</label>
                  <select className={inputCls} value={su.gender} onChange={e => setSu(s => ({ ...s, gender: e.target.value }))}>
                    <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className={labelCls}><label>Height (cm)</label><input className={inputCls} type="number" placeholder="170" value={su.height} onChange={e => setSu(s => ({ ...s, height: e.target.value }))} /></div>
                <div className={labelCls}><label>Weight (kg)</label><input className={inputCls} type="number" placeholder="70" value={su.weight} onChange={e => setSu(s => ({ ...s, weight: e.target.value }))} /></div>
              </div>
              <div className={labelCls}><label>Fitness Goal</label>
                <select className={inputCls} value={su.goal} onChange={e => setSu(s => ({ ...s, goal: e.target.value }))}>
                  <option value="">Select goal</option>
                  {['Weight Loss','Muscle Gain','Endurance','Flexibility','General Fitness','Stress Relief','Maintain Weight'].map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
              <div className={labelCls}><label>Blood Group</label>
                <select className={inputCls} value={su.blood} onChange={e => setSu(s => ({ ...s, blood: e.target.value }))}>
                  <option value="">Select</option>
                  {['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12, color: 'var(--muted)', cursor: 'pointer' }}>
                  <input type="checkbox" style={{ accentColor: 'var(--primary)', marginTop: 2 }} checked={su.terms} onChange={e => setSu(s => ({ ...s, terms: e.target.checked }))} />
                  I agree to HealthAxis <span style={{ color: 'var(--primary)' }}>&nbsp;Terms of Service&nbsp;</span> and <span style={{ color: 'var(--primary)' }}>&nbsp;Privacy Policy</span>
                </label>
              </div>
              <button className="btn-primary" style={{ width: '100%', padding: '13px', fontSize: 15 }} onClick={doSignUp}>Create My HealthAxis Account</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
