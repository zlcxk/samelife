import { useEffect } from 'react';
import { MODEL_CARD, SYNTHETIC_NOTICE } from '../data/synthetic';
import { analytics } from '../app/services';
import { useDocumentMeta } from '../ui/meta';

export default function ModelCardPage() {
  useEffect(() => {
    analytics.record('model_card_open');
  }, []);

  useDocumentMeta({
    title: 'Model card — SAME LIFE',
    description: 'Purpose, data, variables, weights, limits and versions for the prototype mapping.',
  });

  return (
    <article className="page model-card" data-testid="model-card">
      <p className="eyebrow">Method and limits</p>
      <h1>Model card</h1>
      <p className="notice">{SYNTHETIC_NOTICE}</p>

      <section>
        <h2>Purpose</h2>
        <p>{MODEL_CARD.purpose}</p>
      </section>
      <section>
        <h2>Data</h2>
        <p>{MODEL_CARD.data}</p>
        <p>Data time: {MODEL_CARD.dataTime}</p>
      </section>
      <section>
        <h2>Variables</h2>
        <ul>
          {MODEL_CARD.variables.map((variable) => (
            <li key={variable}>{variable}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Exclusions</h2>
        <ul>
          {MODEL_CARD.exclusions.map((exclusion) => (
            <li key={exclusion}>{exclusion}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Weights</h2>
        <ul>
          {Object.entries(MODEL_CARD.weights).map(([key, value]) => (
            <li key={key}>
              {key}: {value}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Distance and missing data</h2>
        <p>{MODEL_CARD.distance}</p>
        <p>{MODEL_CARD.missingHandling}</p>
      </section>
      <section>
        <h2>Applicable population</h2>
        <p>{MODEL_CARD.applicablePopulation}</p>
      </section>
      <section>
        <h2>Limitations</h2>
        <ul>
          {MODEL_CARD.limitations.map((limitation) => (
            <li key={limitation}>{limitation}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Validation and fairness</h2>
        <p>{MODEL_CARD.validation}</p>
        <p>{MODEL_CARD.fairness}</p>
      </section>
      <section>
        <h2>Change log</h2>
        <ul>
          {MODEL_CARD.changeLog.map((entry) => (
            <li key={entry}>{entry}</li>
          ))}
        </ul>
      </section>
      <a className="text-link" href="#/result">
        Back to your result
      </a>
    </article>
  );
}