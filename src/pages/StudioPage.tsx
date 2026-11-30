import { useState } from 'react';
import { analytics, studio } from '../app/services';
import { Button } from '../ui/interaction';
import { useDocumentMeta } from '../ui/meta';

export default function StudioPage() {
  const [tasks, setTasks] = useState(() => studio.getReviewTasks());
  const [message, setMessage] = useState<string | null>(null);
  const records = studio.getRecords();
  const sources = studio.getSources();
  const costs = studio.getCosts();
  const funnel = analytics.funnel();
  const quality = analytics.qualityReport();

  useDocumentMeta({
    title: 'Content studio — SAME LIFE',
    description: 'Prototype evidence, review, version, dependency and analytics view.',
  });

  return (
    <section className="page studio" data-testid="studio" aria-labelledby="studio-title">
      <p className="eyebrow">Prototype operations</p>
      <h1 id="studio-title">Content studio</h1>
      <p className="notice">
        This is an in-browser sample workflow. It is not a multi-user production CMS.
      </p>

      <section aria-labelledby="sources-title" data-testid="studio-sources">
        <h2 id="sources-title">Sources</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Source</th>
                <th>License</th>
                <th>Reference year</th>
                <th>Last verified</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((source) => (
                <tr key={source.id}>
                  <td>{source.title}</td>
                  <td>{source.license}</td>
                  <td>{source.referenceYear}</td>
                  <td>{source.lastVerified}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="records-title" data-testid="studio-records">
        <h2 id="records-title">Content records</h2>
        <ul className="record-list">
          {records.map((record) => (
            <li key={record.id} data-testid={`studio-record-${record.id}`}>
              <strong>{record.title}</strong> · {record.state} · v{record.version} ·{' '}
              {record.evidenceIds.length} evidence items · {record.dependencies.length} dependencies
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="dependency-title">
        <h2 id="dependency-title">Dependency checks</h2>
        <p>Trigger a synthetic source update and inspect the review tasks it creates.</p>
        <Button
          onClick={() => {
            setTasks(studio.handleSourceUpdate('source-nbs-2024'));
            setMessage('Source update queued review tasks.');
          }}
          data-testid="studio-check-source"
        >
          Check source updates
        </Button>
        {message ? <p role="status">{message}</p> : null}
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              {task.sourceId} → {task.recordId} · {task.status}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="feedback-title">
        <h2 id="feedback-title">Feedback queue</h2>
        <ul>
          {studio.getFeedback().length === 0 ? <li>No feedback yet.</li> : null}
          {studio.getFeedback().map((item) => (
            <li key={item.id}>
              {item.category} → {item.targetId} · {item.status}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cost-title">
        <h2 id="cost-title">Production cost samples</h2>
        <ul>
          {costs.map((cost) => (
            <li key={cost.id}>
              {cost.stage}: {cost.hours} hours · ${cost.cash}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="funnel-title" data-testid="studio-funnel">
        <h2 id="funnel-title">Analytics funnel</h2>
        <ol className="funnel-list">
          {funnel.map((step) => (
            <li key={step.name}>
              {step.label}: <strong>{step.count}</strong>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="quality-title" data-testid="studio-quality">
        <h2 id="quality-title">Quality report</h2>
        <ul>
          <li>Feedback items: {quality.totalFeedback}</li>
          <li>Result misunderstanding rate: {quality.misunderstandingRate}%</li>
          <li>Correction rate: {quality.correctionRate}%</li>
          <li>Result understanding rate: {quality.resultUnderstandingRate}%</li>
          <li>Explanation comprehension rate: {quality.explanationComprehensionRate}%</li>
          <li>Source trust score: {quality.sourceTrustScore}</li>
          <li>Stale content count: {quality.staleContentCount}</li>
          <li>Dual-review coverage: {quality.dualReviewCoverage}</li>
          <li>Model error variation: {quality.modelErrorVariation}</li>
          <li>Share regret requests: {quality.shareRegretCount}</li>
        </ul>
      </section>
    </section>
  );
}