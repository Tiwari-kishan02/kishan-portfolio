export type DsaTopicStatus = "Completed" | "In Progress" | "Upcoming";

export function getDsaTopicStatus(solved: number, total: number): DsaTopicStatus {
  if (total <= 0) return "Upcoming";
  const percentage = Math.round((solved / total) * 100);
  if (percentage >= 100) return "Completed";
  if (percentage > 0) return "In Progress";
  return "Upcoming";
}
