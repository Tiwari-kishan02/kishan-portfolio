interface BadgeProps {
  status?: "Learning";
}

export default function Badge({ status }: BadgeProps) {
  if (status !== "Learning") return null;

  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold tracking-wide bg-amber-950/60 text-amber-300 border border-amber-700/50">
      Learning
    </span>
  );
}
