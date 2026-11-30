import type { PostcardConfig } from '../domain/types';

export function PostcardFront({ config }: { config: PostcardConfig }) {
  return (
    <article className="postcard-card postcard-card--front" data-testid="postcard-front">
      <div className="postcard-front__top">
        <span className="postcard-brand">SAME LIFE</span>
        <span className="postcard-rule" aria-hidden="true" />
        <span className="postcard-country">CHINA</span>
      </div>
      <div className="postcard-front__copy">
        <h2>
          SAME LIFE
          <span>in China</span>
        </h2>
        <p>Different lives. A shared country.</p>
      </div>
      {config.imageUrl ? (
        <img
          className="postcard-front__image"
          src={config.imageUrl}
          alt={config.imageAlt}
          loading="lazy"
        />
      ) : (
        <div className="postcard-front__image postcard-front__image--fallback" role="img" aria-label={config.imageAlt} />
      )}
    </article>
  );
}

export function PostcardBack({ config }: { config: PostcardConfig }) {
  const selected = config.modules.filter((module) =>
    config.selectedModuleIds.includes(module.id),
  );

  return (
    <article className="postcard-card postcard-card--back" data-testid="postcard-back">
      <div className="postcard-back__top">
        <div>
          <h2>{config.title}</h2>
          <p className="postcard-back__zh" lang="zh-CN">
            {config.nameZh}
          </p>
        </div>
        <div className="postcard-stamp" aria-hidden="true">
          <span>SAME LIFE</span>
          <small>CHINA</small>
        </div>
      </div>
      <p className="postcard-back__summary">{config.summary}</p>
      <ul className="postcard-modules">
        {selected.map((module) => (
          <li key={module.id} data-testid={`postcard-module-${module.id}`}>
            <span className="postcard-module__dot" aria-hidden="true" />
            <strong>{module.label}</strong>
            <span>{module.detail}</span>
          </li>
        ))}
      </ul>
      <div className="postcard-back__footer">
        <p>{config.exploratoryNote}</p>
        <span className="postcard-back__brand">SAME LIFE</span>
      </div>
    </article>
  );
}