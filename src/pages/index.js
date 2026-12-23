import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const WEEKS = [
  {
    n: 1,
    topic: 'Flutter Foundations',
    tag: 'Setup and Milestone 1: App Shell',
    milestone: 'App Shell',
  },
  {
    n: 2,
    topic: 'Layouts and Widgets',
    tag: 'Rows, columns, and Milestone 2: Dashboard Layout',
    milestone: 'Dashboard Layout',
  },
  {
    n: 3,
    topic: 'State and Interactivity',
    tag: 'StatefulWidget, setState, and Milestone 3: Focus Tracker',
    milestone: 'Focus Tracker',
  },
  {
    n: 4,
    topic: 'Navigation and Multiple Screens',
    tag: 'Moving between pages and Milestone 4: Multiple Screens',
    milestone: 'Multiple Screens',
  },
  {
    n: 5,
    topic: 'Lists, Forms, and Validation',
    tag: 'ListView, models, and Milestone 5: Task Manager',
    milestone: 'Task Manager',
  },
  {
    n: 6,
    topic: 'Data, JSON, and APIs',
    tag: 'Async Dart, HTTP, and Milestone 6: Study Resources',
    milestone: 'Study Resources',
  },
  {
    n: 7,
    topic: 'Local Storage and Publishing',
    tag: 'Save data, polish, and Milestone 7: Final Release',
    milestone: 'Final Release',
  },
];

const weekUrl = (n, page = '') =>
  `/docs/course/week${String(n).padStart(2, '0')}/${page}`;

function Phone() {
  return (
    <div className="fd-phone" aria-hidden="true">
      <div className="fd-screen">
        <div className="fd-bar" />
        <div className="fd-p-title">StudyTrack</div>
        <div className="fd-p-sub">3 open tasks · 15 focus points</div>
        <div className="fd-p-card"><strong>Calculus</strong><br />Review derivatives</div>
        <div className="fd-p-card"><strong>Programming</strong><br />Build the dashboard</div>
        <div className="fd-p-card"><strong>Writing</strong><br />Draft the intro</div>
        <div className="fd-p-btn">+ Add task</div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Layout
      title="Android Development with Flutter"
      description="A project-based 7-week program that teaches Dart, Flutter widgets, state, navigation, data, and release by building one app, StudyTrack."
    >
      <header className="fd-hero">
        <div className="fd-wrap fd-hero-grid">
          <div>
            <p className="fd-kicker">Android Development with Flutter</p>
            <h1>Build a real Android app, one project milestone at a time.</h1>
            <p className="fd-lede">
              A project-based 7-week program. You learn Dart, Flutter widgets,
              state, navigation, data, and release while you build one app,
              StudyTrack, from an empty project to a release APK. Every concept
              has full explanations, code, checkpoints, and troubleshooting, and
              every week ends with a real feature and a rubric.
            </p>
            <div className="fd-actions">
              <Link className="fd-btn fd-btn-primary" to={weekUrl(1)}>
                Start Week 01
              </Link>
              <Link className="fd-btn fd-btn-ghost" to="/docs/course/">
                See the course outline
              </Link>
            </div>
          </div>
          <Phone />
        </div>
      </header>

      <section className="fd-section" id="project">
        <div className="fd-wrap">
          <h2>One project: StudyTrack</h2>
          <p className="fd-lede">
            The whole course builds one study planner for students. Each week
            adds one working milestone to the same app: subjects, tasks, focus
            points, study resources, and saved settings. The final milestone is
            a release APK of your own app.
          </p>
          <div className="fd-grid fd-grid-3">
            <article className="fd-card">
              <span className="fd-num">1</span>
              <h3>Project first</h3>
              <p>
                Start each week with the project brief, the acceptance criteria,
                and the rubric, then learn the concepts you need to meet them.
              </p>
            </article>
            <article className="fd-card">
              <span className="fd-num">2</span>
              <h3>Comprehensive activities</h3>
              <p>
                Every activity explains the concept, shows line-by-line code,
                gives checkpoints, and lists common errors with fixes.
              </p>
            </article>
            <article className="fd-card">
              <span className="fd-num">3</span>
              <h3>Prove it works</h3>
              <p>
                Each milestone ends with tests on the Android emulator, edge
                cases, screenshots, and a release-ready feature.
              </p>
            </article>
          </div>
          <p>
            <Link to="/docs/course/project-track">
              Read the full project brief →
            </Link>
          </p>
        </div>
      </section>

      <section className="fd-section">
        <div className="fd-wrap">
          <h2>How each week works</h2>
          <p className="fd-lede">
            The program uses one course, MOB 210, with seven weekly modules.
            Every week follows the same six-step cycle so you always know what
            to do next.
          </p>
          <div className="fd-grid fd-grid-3">
            <article className="fd-card">
              <span className="fd-num">1</span>
              <h3>Getting started</h3>
              <p>
                Read the week overview and the AI policy. Check your tools.
                Then do the two learning activities. Each activity teaches one
                concept in the context of the project, with code and self-checks.
              </p>
            </article>
            <article className="fd-card">
              <span className="fd-num">2</span>
              <h3>Middle of the week</h3>
              <p>
                Check your understanding with an 8-question quiz with explained
                answers. Then join the code-along and build a small complete app
                with guided steps.
              </p>
            </article>
            <article className="fd-card">
              <span className="fd-num">3</span>
              <h3>End of the week</h3>
              <p>
                Build the week's StudyTrack milestone with acceptance criteria
                and a rubric. Finish with a short reflection in your own words.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="fd-section" id="paths">
        <div className="fd-wrap">
          <h2>Certificates and Learning Paths</h2>
          <p className="fd-lede">
            The program is split into three certificates. Each certificate
            builds on the one before it, and each one adds features to the same
            StudyTrack app.
          </p>
          <div className="fd-grid fd-grid-3">
            <article className="fd-card">
              <p className="fd-kicker">1st Certificate</p>
              <h3>Flutter Foundations</h3>
              <p className="fd-muted">
                Weeks 1 to 3. Tools, layouts, and state. Milestones: App Shell,
                Dashboard Layout, Focus Tracker.
              </p>
              <p>
                <Link to={weekUrl(1)}>Start</Link> ·{' '}
                <Link to="/docs/course/">Overview</Link>
              </p>
            </article>
            <article className="fd-card">
              <p className="fd-kicker">2nd Certificate</p>
              <h3>Mobile App Development</h3>
              <p className="fd-muted">
                Weeks 4 to 6. Navigation, lists and forms, and data from APIs.
                Milestones: Multiple Screens, Task Manager, Study Resources.
              </p>
              <p>
                <Link to={weekUrl(4)}>Start</Link> ·{' '}
                <Link to="/docs/course/">Overview</Link>
              </p>
            </article>
            <article className="fd-card">
              <p className="fd-kicker">3rd Certificate</p>
              <h3>Applied Android Development</h3>
              <p className="fd-muted">
                Week 7. Local storage, polish, release APK, and the final
                StudyTrack submission.
              </p>
              <p>
                <Link to={weekUrl(7)}>Start</Link> ·{' '}
                <Link to="/docs/course/">Overview</Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="fd-section" id="courses">
        <div className="fd-wrap">
          <h2>Courses</h2>
          <h3>MOB 210 – Android Development with Flutter</h3>
          <ul className="fd-list">
            {WEEKS.map((w) => (
              <li key={w.n}>
                <Link to={weekUrl(w.n)}>
                  Week {String(w.n).padStart(2, '0')}
                </Link>{' '}
                – {w.topic} · Milestone {w.n}: {w.milestone}
              </li>
            ))}
          </ul>
          <p>
            <Link to="/docs/course/">Open the full course outline →</Link>
          </p>
        </div>
      </section>

      <section className="fd-section" id="weeks">
        <div className="fd-wrap">
          <h2>Weekly modules</h2>
          <div className="fd-week-grid">
            {WEEKS.map((w) => (
              <Link className="fd-week-card" key={w.n} to={weekUrl(w.n)}>
                <span className="fd-wk">Week {String(w.n).padStart(2, '0')}</span>
                <h3>{w.topic}</h3>
                <p>{w.tag}</p>
                <span className="fd-meta">
                  2 activities · quiz · code-along · Milestone {w.n} · reflection
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="fd-section">
        <div className="fd-wrap">
          <h2>Start here</h2>
          <div className="fd-grid fd-grid-2">
            <article className="fd-card">
              <h3>New student?</h3>
              <p>
                Read the <Link to="/docs/course/project-track">project brief</Link> and the{' '}
                <Link to="/docs/student/ai-policy">AI policy</Link>, then
                install your <Link to="/docs/student/tools">tools</Link>. Finish
                with the{' '}
                <Link to={weekUrl(1, 'setup')}>Week 01 setup guide</Link>.
              </p>
            </article>
            <article className="fd-card">
              <h3>Need help?</h3>
              <p>
                Visit <Link to="/docs/student/support">Support</Link> for
                official documentation, common errors, and community links. Visit{' '}
                <Link to="/docs/student/resources">Resources</Link> for extra
                guides and practice APIs.
              </p>
            </article>
          </div>
        </div>
      </section>
    </Layout>
  );
}
