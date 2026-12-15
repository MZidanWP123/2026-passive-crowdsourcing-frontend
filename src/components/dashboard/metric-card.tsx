type MetricCardProps = {
  label: string;
  value: string | number;
  note: string;
  pill?: string;
  alert?: boolean;
};

export function MetricCard({ label, value, note, pill, alert = false }: MetricCardProps) {
  return (
    <article className="metric-card">
      <p>{label}</p>
      <div className="metric-value-row">
        <strong>{value}</strong>
        {pill && <span className={alert ? "alert-pill" : "change-pill"}>{pill}</span>}
      </div>
      <small>{note}</small>
    </article>
  );
}
