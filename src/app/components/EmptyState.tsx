type EmptyStateProps = {
  title: string;
  description: string;
};

export default function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="u-empty">
      <p className="u-empty__title">{title}</p>
      <p className="u-empty__text">{description}</p>
    </div>
  );
}
