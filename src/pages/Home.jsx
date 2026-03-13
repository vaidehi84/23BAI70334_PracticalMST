import { Link } from 'react-router-dom'

const projects = [
  {
    emoji: '🤖',
    title: 'Sentiment Analyser',
    desc: 'NLP model that classifies product reviews as positive, negative or neutral using LSTM.',
    tags: ['Python', 'TensorFlow', 'NLP'],
    color: '#fdf4ff',
    border: '#e9d5ff',
  },
  {
    emoji: '🧠',
    title: 'Brain Tumour Detection',
    desc: 'CNN-based image classifier detecting tumours in MRI scans with 94% accuracy.',
    tags: ['PyTorch', 'OpenCV', 'CNN'],
    color: '#eff6ff',
    border: '#bfdbfe',
  },
  {
    emoji: '📊',
    title: 'Student Score Predictor',
    desc: 'ML regression model predicting academic scores from study habits and attendance data.',
    tags: ['Scikit-learn', 'Pandas', 'React'],
    color: '#f0fdf4',
    border: '#bbf7d0',
  },
]

export default function Home() {
  return (
    <main className="page">

      {/* Hero */}
      <section className="hero">
        <div className="hero-tag">👩‍💻 CSE — Artificial Intelligence &amp; Machine Learning</div>
        <h1 className="hero-name">
          Hi, I'm <span className="hero-highlight">Vaidehi Sharma</span> 🌸
        </h1>
        <p className="hero-role">AI / ML Engineer &amp; Full-Stack Developer</p>
        <p className="hero-bio">
          Passionate about building intelligent systems that solve real-world problems.
          I love exploring deep learning, computer vision, and turning data into decisions.
        </p>
        <div className="hero-actions">
          <Link to="/about" className="btn btn-primary">Know More About Me →</Link>
          <a href="mailto:vaidehi@example.com" className="btn btn-outline">✉️ Say Hello</a>
        </div>

        <div className="hero-stats">
          <div className="stat"><span className="stat-num">10+</span><span className="stat-label">ML Projects</span></div>
          <div className="stat-divider"></div>
          <div className="stat"><span className="stat-num">CSE</span><span className="stat-label">AI &amp; ML</span></div>
          <div className="stat-divider"></div>
          <div className="stat"><span className="stat-num">94%</span><span className="stat-label">Best Accuracy</span></div>
          <div className="stat-divider"></div>
          <div className="stat"><span className="stat-num">∞</span><span className="stat-label">Curiosity</span></div>
        </div>
      </section>

      {/* Projects */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Featured Projects 🚀</h2>
          <p className="section-sub">AI/ML work I'm proud of</p>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div className="project-card" key={i}
              style={{ '--card-bg': p.color, '--card-border': p.border }}>
              <div className="project-emoji">{p.emoji}</div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tags">
                {p.tags.map(t => <span className="tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tech strip */}
      <section className="skills-strip">
        {['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'NumPy', 'Pandas',
          'React', 'JavaScript', 'SQL', 'Git', 'OpenCV', 'Jupyter'].map(s => (
          <span className="skill-pill" key={s}>{s}</span>
        ))}
      </section>

    </main>
  )
}
