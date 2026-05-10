import { useState, useRef, useEffect } from 'react';

const BOT_RESPONSES = {
  bmi: () => `Your BMI is **24.8** — Normal range (18.5–24.9) 🎉\n\nTips to maintain it:\n• 30 min exercise daily\n• Balanced Indian meals — dal, roti, sabzi\n• Drink 2.5–3L water daily\n• 7–8 hours of sleep\n\nUse the 🧮 Health Tools tab to calculate your exact BMI!`,
  diet: () => `Indian diet plan for you:\n\n🌅 **Breakfast:** Idli Sambar or Poha + green tea\n☀️ **Lunch:** Dal Tadka + 2 Rotis + Sabzi + Salad\n🍵 **Evening:** Handful of nuts or fruit\n🌙 **Dinner:** Khichdi or Roti + Palak Paneer\n\n💧 Drink 8–10 glasses of water\n🚫 Avoid processed foods & sugary drinks`,
  sleep: () => `Tips to improve your sleep:\n\n😴 Sleep by 10 PM, wake by 6 AM\n📵 No screens 1 hour before bed\n🍵 Chamomile or warm turmeric milk at night\n🧘 10-min meditation before sleeping\n❄️ Keep room cool (18–22°C)\n☕ No caffeine after 3 PM\n\nYour current sleep score: **82/100** — almost excellent!`,
  summary: () => `📊 **Your Health Dashboard:**\n\n👟 Steps: 8,432 / 10,000 (84%)\n🔥 Calories Burned: 412 kcal\n💊 Medicines Taken: 23/30 (76%)\n🌙 Sleep: 7.2h (Score: 82/100)\n😊 Mood: 7.2/10\n💓 Heart Rate: 72 bpm\n💧 Water: 2.4L / 3L\n\n🏆 Overall Health Score: **87/100** — Keep it up!`,
  stress: () => `Stress management techniques:\n\n🧘 **4-7-8 breathing:** Inhale 4s → Hold 7s → Exhale 8s\n🚶 Walk 20 min — reduces cortisol by 26%\n📝 Journal 3 gratitudes every morning\n🎵 Listen to classical or nature sounds\n🌿 Try Ashwagandha (consult your doctor first)\n\nYour current stress: 4.5/10 — manageable!`,
  steps: () => `You have **8,432 steps** today! Just 1,568 more to hit 10,000 🎯\n\n🏃 A 15-min walk = ~1,500 steps\n🛗 Take stairs instead of elevator\n📞 Walk during phone calls\n🅿️ Park farther from entrance`,
  workout: () => `Recommended workouts for today:\n\n🏃 **Running** — 30 min (~350 kcal)\n🧘 **Yoga** — 20 min (flexibility & stress)\n🚴 **Cycling** — 25 min (great cardio)\n🏋️ **Weight training** — 35 min (builds muscle)\n\nStart with a 10-min warm-up! Morning workouts are most effective.`,
  water: () => `Hydration status 💧\n\nYou've had **2.4L** today — goal is 3L. Only 600ml more!\n\n• Set hourly reminders ⏰\n• Keep a 1L bottle on your desk\n• Add lemon or mint for flavour\n• Drink 1 glass before every meal\n\nUse 🧮 Health Tools to calculate your exact daily need!`,
  doctor: () => `We have **50 specialist doctors** on HealthAxis:\n\n👨‍⚕️ Cardiologists, Neurologists, Psychiatrists\n🧘 Fitness Trainers, Yoga Instructors\n🥗 Nutritionists, Dietitians\n\nGo to the 📅 Appointments tab to book!\nVideo, phone, and in-person options available.`,
  default: (m) => `Thanks for asking about "${m}"! 🤖\n\nI can help you with:\n• 📊 BMI & weight analysis\n• 🍽️ Diet & nutrition plans\n• 😴 Sleep improvement tips\n• 🏃 Workout recommendations\n• 🧘 Stress & mental wellness\n• 💊 Medicine reminders\n• 👨‍⚕️ Finding doctors\n\nTry asking something specific about your health!`,
};

function getBotResponse(msg) {
  const l = msg.toLowerCase();
  if (l.includes('bmi') || l.includes('weight')) return BOT_RESPONSES.bmi();
  if (l.includes('diet') || l.includes('food') || l.includes('meal') || l.includes('eat')) return BOT_RESPONSES.diet();
  if (l.includes('sleep')) return BOT_RESPONSES.sleep();
  if (l.includes('summary') || l.includes('overview') || l.includes('health status')) return BOT_RESPONSES.summary();
  if (l.includes('stress') || l.includes('anxiety') || l.includes('mental')) return BOT_RESPONSES.stress();
  if (l.includes('step') || l.includes('walk')) return BOT_RESPONSES.steps();
  if (l.includes('workout') || l.includes('exercise') || l.includes('gym')) return BOT_RESPONSES.workout();
  if (l.includes('water') || l.includes('hydrat')) return BOT_RESPONSES.water();
  if (l.includes('doctor') || l.includes('appointment') || l.includes('consult')) return BOT_RESPONSES.doctor();
  return BOT_RESPONSES.default(msg);
}

function now() {
  return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

const QUICK_CHIPS = [
  'What is my BMI?', 'Give me a diet plan', 'How to improve sleep?',
  'Show my health summary', 'Best workout for weight loss?', 'How to reduce stress?',
];

export default function Chatbot({ open, onToggle }) {
  const [messages, setMessages] = useState([
    { id: 1, role: 'bot', text: "Hello! 👋 I'm **HealthAxis AI** — your personal health assistant.\n\nI can help with BMI analysis, diet plans, sleep tips, workout suggestions, and more.\n\nWhat would you like to know about your health today?", time: now() },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const msgsRef = useRef();

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
  }, [messages, typing]);

  function send(msg) {
    const text = (msg || input).trim();
    if (!text) return;
    setMessages(m => [...m, { id: Date.now(), role: 'user', text, time: now() }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(m => [...m, { id: Date.now() + 1, role: 'bot', text: getBotResponse(text), time: now() }]);
    }, 700 + Math.random() * 500);
  }

  function renderText(txt) {
    return txt
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br/>');
  }

  return (
    <>
      <button id="chatbot-btn" onClick={onToggle} style={{ display: 'flex' }}>🤖</button>
      <div id="chatbot-panel" className={open ? 'open' : ''}>
        <div className="chat-header">
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, flexShrink: 0 }}>🤖</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: '#fff' }}>HealthAxis AI</div>
            <div style={{ fontSize: 11, opacity: .8, color: '#fff' }}>🟢 Online · Health Assistant</div>
          </div>
          <button onClick={onToggle} style={{ marginLeft: 'auto', background: 'rgba(255,255,255,.15)', border: 'none', color: '#fff', borderRadius: 6, padding: '3px 9px', fontSize: 13, cursor: 'pointer' }}>✕</button>
        </div>

        <div className="chat-messages" ref={msgsRef}>
          {messages.map(m => (
            <div key={m.id} className={`chat-msg ${m.role}`}>
              <span dangerouslySetInnerHTML={{ __html: renderText(m.text) }} />
              <div className="msg-time">{m.time}</div>
            </div>
          ))}
          {typing && <div className="chat-msg bot" style={{ opacity: .6 }}><em>HealthAxis AI is typing…</em></div>}
        </div>

        <div className="chat-quick">
          {QUICK_CHIPS.map(c => <span key={c} className="quick-chip" onClick={() => send(c)}>{c}</span>)}
        </div>

        <div className="chat-input-row">
          <input
            className="chat-text-input"
            placeholder="Ask about your health…"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
          />
          <button className="chat-send-btn" onClick={() => send()}>➤</button>
        </div>
      </div>
    </>
  );
}
