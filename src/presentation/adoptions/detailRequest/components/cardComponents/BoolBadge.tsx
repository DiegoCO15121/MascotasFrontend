import Badge from "./Badge";

export default function BoolBadge({
  value,
  trueLabel = "Sí",
  falseLabel = "No",
  trueIcon = "check-circle",
  falseIcon = "cancel",
}: {
  value: boolean | null;
  trueLabel?: string;
  falseLabel?: string;
  trueIcon?: string;
  falseIcon?: string;
}) {
  if (value === null || value === undefined) {
    return <Badge label="Sin especificar" icon="remove" variant="neutral" />;
  }
  return value ? (
    <Badge label={trueLabel} icon={trueIcon} variant="yes" />
  ) : (
    <Badge label={falseLabel} icon={falseIcon} variant="no" />
  );
}
