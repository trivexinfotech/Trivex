import { Check } from "lucide-react";

export function SectionHeading({
  index,
  title,
  headingId,
  barColorClass = "bg-blue",
  indexColorClass = "text-blue-ink",
  titleColorClass = "text-ink",
  description,
  descriptionClassName = "mt-4 text-[17px] leading-relaxed text-body",
}) {
  return (
    <div>
      <div className={`flex items-center gap-3 text-sm font-semibold mb-3 ${indexColorClass}`}>
        <span
          className={`inline-block h-4 w-1.5 ${barColorClass}`}
          style={{ transform: "skewX(-30deg)" }}
          aria-hidden="true"
        />
        <span>{index}</span>
      </div>
      <h2
        id={headingId}
        className={`font-display-wide text-3xl sm:text-4xl font-bold leading-tight ${titleColorClass}`}
      >
        {title}
      </h2>
      {description ? <p className={descriptionClassName}>{description}</p> : null}
    </div>
  );
}

export function CheckList({
  items,
  iconColor,
  iconClassName = "",
  itemClassName = "text-sm text-ink",
  className = "space-y-2.5",
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-2.5 ${itemClassName}`}>
          <Check
            className={`h-4 w-4 mt-0.5 shrink-0 ${iconClassName}`}
            style={iconColor ? { color: iconColor } : undefined}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
