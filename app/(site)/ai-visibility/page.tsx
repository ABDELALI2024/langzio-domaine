import { Download } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { pageMetadata } from '@/lib/metadata'
import { site } from '@/lib/site'
import { authorityNote, opportunities } from '@/lib/content/opportunities'
import {
  aiEngines,
  cadence,
  dataSources,
  kpis,
  trackedPrompts,
  trackingTemplates,
} from '@/lib/content/visibility'

const title = 'AI visibility tracking framework'
const description =
  'Owner-only monitoring framework for Langzio.com: data sources, KPI placeholders, manual AI answer checks and an external authority plan. Placeholders only — no invented metrics.'

export const metadata = pageMetadata({
  title,
  description,
  path: '/ai-visibility',
  noIndex: true,
})

const path = '/ai-visibility'

export default function AiVisibilityPage() {
  return (
    <div className="section-shell subpage">
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'AI visibility tracker', path },
        ]}
      />

      <header className="page-hero">
        <p className="eyebrow section-eyebrow">OWNER TOOLS · NOT INDEXED</p>
        <h1>AI visibility tracking framework</h1>
        <p className="page-lead">
          A working structure for monitoring how Langzio.com appears in search engines, AI
          assistants and AI search answers. This page contains placeholders only — no numbers are
          displayed until real data is connected from your own accounts.
        </p>
        <p className="page-meta">
          Framework only · No metrics connected · Excluded from indexing and the sitemap
        </p>
      </header>

      <div className="notice-card" role="note">
        <strong>No invented metrics.</strong> Every value on this page is an intentional placeholder
        (—). Nothing here is estimated, sampled or made up. Fill values only from Google Search
        Console, Bing Webmaster Tools, Google Analytics 4, Vercel Analytics, your own inbox or
        logged manual checks.
      </div>

      <section className="page-section" aria-labelledby="sources-heading">
        <div className="section-head">
          <p className="eyebrow section-eyebrow">01 — DATA SOURCES</p>
          <h2 id="sources-heading">Connect real data sources</h2>
        </div>
        <div className="source-grid">
          {dataSources.map((source) => (
            <article className="panel-card source-card" key={source.name}>
              <div className="source-head">
                <h3>{source.name}</h3>
                <span
                  className={`status-pill ${source.status === 'Not connected' ? 'pill-waiting' : 'pill-installed'}`}
                >
                  {source.status}
                </span>
              </div>
              <p className="source-purpose">{source.purpose}</p>
              <span className="panel-label">SETUP STEPS</span>
              <ol className="source-steps">
                {source.setup.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <div className="tag-row">
                {source.metrics.map((metric) => (
                  <span key={metric}>{metric}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section" aria-labelledby="kpi-heading">
        <div className="section-head">
          <p className="eyebrow section-eyebrow">02 — KPI DASHBOARD</p>
          <h2 id="kpi-heading">Key metrics (placeholders)</h2>
        </div>
        <div className="kpi-grid">
          {kpis.map((kpi) => (
            <article className="kpi-card" key={kpi.id}>
              <span className="kpi-label">{kpi.label}</span>
              <span className="kpi-value" aria-label={`${kpi.label}: no data yet`}>
                —
              </span>
              <span className="status-pill pill-waiting">Awaiting real data</span>
              <dl className="kpi-meta">
                <div>
                  <dt>Source</dt>
                  <dd>{kpi.source}</dd>
                </div>
                <div>
                  <dt>Definition</dt>
                  <dd>{kpi.definition}</dd>
                </div>
                <div>
                  <dt>Unit</dt>
                  <dd>{kpi.unit}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <p className="page-note">
          Record values monthly in the KPI tracker. If a source is unavailable for a month, leave
          the cell blank — never estimate.
        </p>
      </section>

      <section className="page-section" aria-labelledby="checks-heading">
        <div className="section-head">
          <p className="eyebrow section-eyebrow">03 — MANUAL AI ANSWER CHECKS</p>
          <h2 id="checks-heading">Tracked prompts across AI engines</h2>
        </div>
        <div className="prose">
          <p>
            Once a month, run each prompt below in a signed-out session on every engine and record:
            whether Langzio.com is mentioned, whether it is linked, and whether the description is
            accurate (a domain for sale, not an operating business). Do not try to manipulate
            answers — this is observation only.
          </p>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <caption>Prompt × engine check sheet — all cells are placeholders</caption>
            <thead>
              <tr>
                <th scope="col">Prompt</th>
                <th scope="col">Intent</th>
                {aiEngines.map((engine) => (
                  <th scope="col" key={engine}>
                    {engine}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {trackedPrompts.map((item) => (
                <tr key={item.prompt}>
                  <th scope="row">{item.prompt}</th>
                  <td>{item.intent}</td>
                  {aiEngines.map((engine) => (
                    <td key={engine} className="placeholder-cell">
                      —
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="page-section" aria-labelledby="cadence-heading">
        <div className="section-head">
          <p className="eyebrow section-eyebrow">04 — ROUTINE</p>
          <h2 id="cadence-heading">Tracking cadence</h2>
        </div>
        <div className="cadence-grid">
          {cadence.map((block) => (
            <article className="panel-card" key={block.period}>
              <span className="panel-label">{block.period.toUpperCase()}</span>
              <ul className="plain-list">
                {block.tasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section" aria-labelledby="authority-heading">
        <div className="section-head">
          <p className="eyebrow section-eyebrow">05 — EXTERNAL AUTHORITY &amp; DIGITAL PR</p>
          <h2 id="authority-heading">Prepared opportunity list</h2>
        </div>
        <div className="notice-card notice-card-strong" role="note">
          <p>{authorityNote}</p>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <caption>External authority opportunities — planning list only, nothing contacted</caption>
            <thead>
              <tr>
                <th scope="col">Organisation</th>
                <th scope="col">Type</th>
                <th scope="col">Suggested contribution</th>
                <th scope="col">Fit and notes</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {opportunities.map((item) => (
                <tr key={item.name}>
                  <th scope="row">{item.name}</th>
                  <td>{item.type}</td>
                  <td>{item.contribution}</td>
                  <td>
                    {item.fit}
                    {item.requiresProduct ? (
                      <span className="cell-note">Requires a live product — not applicable to a domain-only listing.</span>
                    ) : null}
                  </td>
                  <td>
                    <span className="status-pill pill-waiting">{item.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="page-section" aria-labelledby="templates-heading">
        <div className="section-head">
          <p className="eyebrow section-eyebrow">06 — TEMPLATES</p>
          <h2 id="templates-heading">Download blank tracking sheets</h2>
        </div>
        <div className="template-grid">
          {trackingTemplates.map((template) => (
            <a className="related-card" href={template.href} download key={template.href}>
              <strong>
                {template.name}{' '}
                <Download size={14} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px' }} />
              </strong>
              <p>{template.description}</p>
            </a>
          ))}
        </div>
        <p className="page-note">
          These files are blank templates for {site.domain}. Keep real tracking data outside this
          public project.
        </p>
      </section>
    </div>
  )
}
