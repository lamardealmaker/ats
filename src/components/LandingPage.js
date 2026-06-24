import React from 'react';
import { Link } from 'react-router-dom';

const outcomeStats = [
  { value: '2x', label: 'weekly new starts reported by customers' },
  { value: '24/7', label: 'always-on signal monitoring across every role' },
  { value: '1', label: 'operating layer from source to scheduled start' },
];

const capabilityCards = [
  {
    eyebrow: 'Signal mesh',
    title: 'Every market signal becomes recruiting intelligence.',
    text:
      'SharpATS continuously reads resumes, job intent, engagement, availability, and fit patterns so teams stop operating from stale pipelines.',
  },
  {
    eyebrow: 'Agentic workflows',
    title: 'AI coordinates the work between intake and start date.',
    text:
      'Autonomous recruiting agents rank, route, follow up, and surface next-best actions before momentum disappears.',
  },
  {
    eyebrow: 'Outcome memory',
    title: 'The system learns from starts, not just submissions.',
    text:
      'Every placement, rejection, no-show, and redeploy signal feeds the model so recommendations keep tightening around business outcomes.',
  },
];

const operatingLayers = [
  'Role demand translated into hiring-market vectors',
  'Candidate fit scored across skill, intent, speed, and redeployability',
  'Recruiter action queues generated from live probability shifts',
  'Client reporting centered on starts, fill velocity, and capacity impact',
];

const automationRows = [
  { name: 'Signal capture', status: 'Live', width: '92%' },
  { name: 'Fit routing', status: 'Optimizing', width: '76%' },
  { name: 'Interview lift', status: 'Active', width: '84%' },
  { name: 'Start feedback', status: 'Learning', width: '68%' },
];

const LandingPage = () => (
  <main className="sharp-site">
    <header className="site-header" aria-label="SharpATS navigation">
      <a className="brand" href="#top" aria-label="SharpATS home">
        <span className="brand-mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="brand-word">SharpATS</span>
      </a>

      <nav className="nav-links" aria-label="Main navigation">
        <a href="#outcomes">Outcomes</a>
        <a href="#technology">Technology</a>
        <a href="#model">Model</a>
      </nav>

      <Link className="nav-tool" to="/tool">
        Internal tool
      </Link>
    </header>

    <section className="hero-section" id="top">
      <div className="hero-copy">
        <div className="hero-kicker">
          <span className="kicker-dot" aria-hidden="true" />
          Outcome-based recruiting intelligence
        </div>
        <h1>Turn recruiting signals into weekly new starts.</h1>
        <p>
          SharpATS is the AI operating layer for staffing teams that want
          recruiting to behave like a live growth system: sensing demand,
          activating talent, and compounding every outcome into the next hire.
        </p>
        <div className="hero-actions">
          <a href="#outcomes" className="primary-action">
            See the outcome layer
          </a>
          <a href="#technology" className="secondary-action">
            Explore the tech
          </a>
        </div>
      </div>

      <div className="hero-visual" aria-label="SharpATS outcome cockpit preview">
        <div className="visual-topbar">
          <span />
          <span />
          <span />
          <strong>Start Velocity Cockpit</strong>
        </div>
        <div className="metric-grid">
          <div className="metric-tile metric-tile-primary">
            <span>Weekly starts</span>
            <strong>+104%</strong>
            <small>Reported lift</small>
          </div>
          <div className="metric-tile">
            <span>Ready-now talent</span>
            <strong>2,418</strong>
            <small>Scored this cycle</small>
          </div>
          <div className="metric-tile">
            <span>Time to action</span>
            <strong>14m</strong>
            <small>Median signal route</small>
          </div>
        </div>

        <div className="cockpit-panel">
          <div>
            <span className="panel-label">Autonomous queue</span>
            <strong>7 high-fit starts projected</strong>
          </div>
          <span className="panel-badge">Live</span>
        </div>

        <div className="automation-list">
          {automationRows.map((row) => (
            <div className="automation-row" key={row.name}>
              <div className="automation-row-head">
                <span>{row.name}</span>
                <small>{row.status}</small>
              </div>
              <div className="signal-track">
                <span style={{ width: row.width }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="stat-strip" id="outcomes" aria-label="SharpATS outcomes">
      {outcomeStats.map((stat) => (
        <div className="stat-item" key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </section>

    <section className="section-grid" id="technology">
      <div className="section-intro">
        <span className="section-kicker">Post-ATS architecture</span>
        <h2>The system is built for outcome acceleration, not database maintenance.</h2>
        <p>
          Clients should feel the difference immediately: less waiting on
          manual sorting, more confidence in who to call next, and a recruiting
          engine that adapts as the market moves.
        </p>
      </div>

      <div className="capability-grid">
        {capabilityCards.map((card) => (
          <article className="capability-card" key={card.title}>
            <span>{card.eyebrow}</span>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </div>
    </section>

    <section className="operating-model" id="model">
      <div className="model-copy">
        <span className="section-kicker">2028-ready recruiting ops</span>
        <h2>SharpATS turns recruiting into a learning loop.</h2>
        <p>
          The platform connects every step that matters: source quality,
          recruiter action, client feedback, interviews, offers, starts, and
          retention signals. The result is a tool that optimizes around the
          outcome your clients actually buy.
        </p>
      </div>

      <div className="model-board">
        {operatingLayers.map((layer, index) => (
          <div className="model-step" key={layer}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{layer}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="closing-band">
      <div>
        <span className="section-kicker">Built for clients who measure starts</span>
        <h2>Make the site feel like the technology behind your recruiting advantage.</h2>
      </div>
      <a href="mailto:hello@sharpats.com" className="primary-action">
        Request outcome brief
      </a>
    </section>
  </main>
);

export default LandingPage;
