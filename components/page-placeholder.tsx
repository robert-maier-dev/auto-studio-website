type PagePlaceholderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PagePlaceholder({
  eyebrow,
  title,
  description,
}: PagePlaceholderProps) {
  return (
    <section className="placeholder page-container" aria-labelledby="page-title">
      <div className="placeholder__content">
        <p className="placeholder__eyebrow">{eyebrow}</p>
        <h1 className="placeholder__title" id="page-title">
          {title}
        </h1>
        <p className="placeholder__description">{description}</p>
      </div>
    </section>
  );
}
