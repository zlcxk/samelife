export default function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <section className="page placeholder" aria-labelledby="placeholder-title">
      <p className="eyebrow">In progress</p>
      <h1 id="placeholder-title">{title}</h1>
      <p>{description}</p>
      <a className="text-link" href="#/">
        Back to the home page
      </a>
    </section>
  );
}