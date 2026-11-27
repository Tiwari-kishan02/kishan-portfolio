interface BadgeProps {
  status: "Proficient" | "Intermediate" | "Basic" | "Learning";
}

const statusMap: Record<BadgeProps["status"], string> = {
  Proficient:   "badge-proficient",
  Intermediate: "badge-intermediate",
  Basic:        "badge-basic",
  Learning:     "badge-learning",
};

export default function Badge({ status }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${statusMap[status]}`}>
      {status}
    </span>
  );
}
