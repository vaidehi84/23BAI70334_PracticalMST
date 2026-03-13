import { Link } from 'react-router-dom'

const skills = [
  { name: 'Machine Learning', level: 85, color: '#a78bfa' },
  { name: 'Python & Data Science', level: 90, color: '#818cf8' },
  { name: 'Deep Learning / Neural Nets', level: 78, color: '#c084fc' },
  { name: 'React & JavaScript', level: 72, color: '#34d399' },
  { name: 'Computer Vision (OpenCV)', level: 70, color: '#60a5fa' },
  { name: 'SQL & Databases', level: 65, color: '#f472b6' },
]

const concepts = [
  { term: 'BrowserRouter', desc: 'Provides routing context to the app using the HTML5 history API.' },
  { term: 'Routes', desc: 'Renders the first <Route> that matches the current URL path.' },
  { term: 'Route', desc: 'Maps a URL path to a specific React component to render.' },
  { term: 'Link', desc: 'Navigates between pages without a full browser reload.' },
  { term: 'useLocation', desc: 'Hook that returns the current URL — used here for active nav links.' },
  { term: 'useNavigate', desc: 'Hook for programmatic navigation after events like form submission.' },
]

const interests = [
  { icon: '🧠', label: 'Deep Learning' },
  { icon: '👁️', label: 'Computer Vision' },
  { icon: '💬', label: 'NLP' },
  { icon: '📈', label: 'Data Analysis' },
  { icon: '🤖', label: 'Generative AI' },
  { icon: '☁️', label: 'MLOps' },
]

export default function About() {
  return (
    <main className="page">

      {/* Bio */}
      <section className="about-hero">
        <div className="avatar">V</div>
        <div className="about-intro">
          <div className="hero-tag">About Me 🌸</div>
          <h1>Vaidehi <span className="hero-highlight">Sharma</span></h1>
          <p className="about-desc">
            I'm a Computer Science student specialising in <strong>Artificial Intelligence &amp; Machine Learning</strong>.
            I love building models that learn, predict, and create — from sentiment analysis to image classifiers.
            When I'm not training models, I'm building clean web UIs with React.
          </p>
          <div className="about-badges">
            <span className="badge badge-purple">📍 India</span>
            <span className="badge badge-blue">🎓 CSE — AI &amp; ML</span>
            <span className="badge badge-green">🤖 ML Enthusiast</span>
            <span className="badge badge-pink">🌸 Open to Internships</span>
          </div>
        </div>
      </section>

      {/* Interests */}
      <section className="section">
        <h2 className="section-title">Areas of Interest</h2>
        <div className="interests-grid">
          {interests.map((item, i) => (
            <div className="interest-card" key={i}>
              <span className="interest-icon">{item.icon}</span>
              <span className="interest-label">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Skill bars */}
      <section className="section">
        <h2 className="section-title">Skills &amp; Tech Stack 💻</h2>
        <div className="skills-bars">
          {skills.map(s => (
            <div className="skill-bar-row" key={s.name}>
              <div className="skill-bar-label">
                <span>{s.name}</span>
                <span className="skill-percent">{s.level}%</span>
              </div>
              <div className="skill-bar-track">
                <div className="skill-bar-fill"
                  style={{ width: `${s.level}%`, background: s.color }}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* React Router concepts */}
      <section className="section">
        <h2 className="section-title">React Router — Concepts Used ⚛️</h2>
        <p className="section-sub">How this SPA is wired together</p>
        <div className="concepts-grid">
          {concepts.map((c, i) => (
            <div className="concept-card" key={i}>
              <code className="concept-term">{c.term}</code>
              <p className="concept-desc">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="contact-section">
        <h2>Let's Connect! 🤝</h2>
        <p>Looking for internships, ML collaborations, and cool projects to contribute to.</p>
        <div className="contact-links">
          <a href="mailto:vaidehi@example.com" className="contact-btn">✉️ vaidehi@example.com</a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="contact-btn">🐙 GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="contact-btn">💼 LinkedIn</a>
          <a href="https://kaggle.com" target="_blank" rel="noreferrer" className="contact-btn">📊 Kaggle</a>
        </div>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>← Back to Home</Link>
      </section>

    </main>
  )
}
