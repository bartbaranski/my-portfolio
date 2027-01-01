import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page-content home-page">
      <h2>About me</h2>
      <p className="profile-lead">AML analyst with a background in computer science.</p>
      <div className="profile-columns">
        <div>
          <p>I work as an Associate Analyst I at AML RightSource in Kraków. My work includes KYC reviews, customer due diligence and investigating AML alerts.</p>
          <p>I study for a master's degree in law at Jagiellonian University. I am interested in how legal requirements are applied in financial crime prevention, and where technology can support that work.</p>
          <p>Before moving into AML, I worked on AI output evaluation at Keywords Studios and Python backup automation during an internship. My computer science research covers feature selection and attribute weighting in stylometry.</p>
          <Link className="text-link" to="/experience">Read my experience →</Link>
        </div>
        <aside className="profile-note">
          <h3>Research</h3>
          <p>Hierarchical Approach to Attribute Weighting</p>
          <p className="note-meta">Beata Zielosko, Urszula Stańczyk &amp; Bartłomiej Barański · 2025</p>
          <p>I worked on implementing the ranking method, running experiments and visualising the results.</p>
          <Link className="text-link" to="/publications">Publications &amp; posters →</Link>
        </aside>
      </div>
      <div className="home-details">
        <section>
          <h3>Technical background</h3>
          <p>Python, SQL, PL/SQL and R. Project work with PyTorch, PostgreSQL, JavaScript and React.</p>
          <Link className="text-link" to="/projects">Browse projects →</Link>
        </section>
        <section>
          <h3>Continuing education</h3>
          <p>Machine Learning Specialization</p>
          <p className="note-meta">Stanford University &amp; DeepLearning.AI</p>
        </section>
      </div>
    </div>
  );
}
