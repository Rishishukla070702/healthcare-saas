interface Props {
  status: string;
}

const statusStyles: Record<string, { bg: string; color: string }> = {
  Active: { bg: '#dcfce7', color: '#16a34a' },
  Recovered: { bg: '#dbeafe', color: '#2563eb' },
  Critical: { bg: '#fee2e2', color: '#dc2626' },
  'Under Observation': { bg: '#fef3c7', color: '#d97706' },
};

export default function StatusBadge({ status }: Props) {
  const style = statusStyles[status] || { bg: '#f3f4f6', color: '#6b7280' };
  return (
    <span
      className="status-badge"
      style={{ backgroundColor: style.bg, color: style.color }}
    >
      {status}
    </span>
  );
}
