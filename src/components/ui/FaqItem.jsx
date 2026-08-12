import { Plus } from "lucide-react";

export default function FaqItem({ question, children }) {
  return (
    <details className="group border-b border-border">
      <summary className="flex list-none items-center justify-between gap-4 py-sp-5 font-body text-[1.02rem] font-semibold text-navy marker:content-none [&::-webkit-details-marker]:hidden">
        {question}
        <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center text-bronze transition-transform duration-200 ease-premium group-open:rotate-45">
          <Plus />
        </span>
      </summary>
      <p className="max-w-[62ch] pb-sp-5 text-[0.98rem]">{children}</p>
    </details>
  );
}
