import { venueFacts } from "../config/venueFacts";

type DeliveryLinksProps = {
  layout?: "row" | "col";
  className?: string;
  size?: "sm" | "md";
};

export default function DeliveryLinks({
  layout = "row",
  className = "",
  size = "md",
}: DeliveryLinksProps) {
  const { grab, foodpanda } = venueFacts.delivery;
  const layoutClass =
    layout === "col" ? "flex flex-col items-stretch" : "flex flex-col sm:flex-row items-stretch sm:items-center justify-center";
  const pad = size === "sm" ? "px-5 py-2.5 text-sm" : "px-8 py-3.5 text-sm sm:text-base";

  return (
    <div className={`${layoutClass} gap-3 ${className}`}>
      <a
        href={grab.url}
        target="_blank"
        rel="noreferrer noopener"
        className={`inline-flex items-center justify-center gap-2 bg-[#00B14F] hover:bg-[#009a45] text-white font-bold rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-[#00B14F]/25 ${pad}`}
      >
        {grab.label}
      </a>
      <a
        href={foodpanda.url}
        target="_blank"
        rel="noreferrer noopener"
        className={`inline-flex items-center justify-center gap-2 bg-[#D70F64] hover:bg-[#bf0d58] text-white font-bold rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-[#D70F64]/25 ${pad}`}
      >
        {foodpanda.label}
      </a>
    </div>
  );
}
