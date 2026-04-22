import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FAQ } from "@/types";

export default function FAQAccordion({ items }: { items: FAQ[] }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white overflow-hidden">
      <Accordion type="single" collapsible className="w-full">
        {items.map((item, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-200 last:border-b-0">
            <AccordionTrigger className="px-5 py-4 text-left text-sm font-medium text-gray-900 hover:no-underline hover:bg-gray-50 transition-colors [&>svg]:text-gray-400 [&[data-state=open]>svg]:text-primary">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="px-5 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
