import { venueFacts } from "../config/venueFacts";

type DeliveryLinksProps = {
  layout?: "row" | "col";
  className?: string;
  /** Light text for dark backgrounds (e.g. footer bar) */
  tone?: "light" | "dark";
  /** @deprecated size no longer used; kept for call-site compatibility */
  size?: "sm" | "md";
};

export default function DeliveryLinks({
  layout = "row",
  className = "",
  tone = "light",
}: DeliveryLinksProps) {
  const { grab, foodpanda } = venueFacts.delivery;
  const alignClass =
    layout === "col" ? "justify-start text-left" : "justify-center text-center";
  const textClass = tone === "dark" ? "text-stone-300" : "text-stone-600";

  return (
    <p className={`text-sm sm:text-base leading-relaxed ${alignClass} ${textClass} ${className}`}>
      Order via{" "}
      <a
        href={grab.url}
        target="_blank"
        rel="noreferrer noopener"
        className="font-semibold text-[#00B14F] hover:opacity-80 underline underline-offset-2"
      >
        Grab
      </a>{" "}
      or{" "}
      <a
        href={foodpanda.url}
        target="_blank"
        rel="noreferrer noopener"
        className="font-semibold text-[#D70F64] hover:opacity-80 underline underline-offset-2"
      >
        foodpanda
      </a>
    </p>
  );
}
