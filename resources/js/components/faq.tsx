import React from "react"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion" // Adjust the import path based on where you saved the file.

const FaqsData = [
  {
    question: "Are they any rules or restrictions when visiting tourist spots?",
    answer: "Environmental Rules – No littering, picking plants/corals, or disturbing wildlife."
  },
  {
    question: "What is the best time to visit Surigao Del Sur?",
    answer: "Summer Time it falls in the month of April & May"
  },
  {
    question: "What are the top tourist destinations in Surigao Del Sur?",
    answer: "Enchanted River (Hinatuan), Tinuy-an Falls (Bislig City), Britania Group of Islands (San Agustin), Laswitan Lagoon (Cortes), Lanuza Surfing Spot (Lanuza), Cagwait White Beach (Cagwait), Magkawas Falls (Lanuza), Blue Lagoon (Cantilan), Ayoke Island (Cantilan), Turtle Island (Barobo)"
  },
  {
    question: "What emergency number should I know in Surigao Del Sur?",
    answer: "211-3947(Province of Tourism Office) and (Provincial Disaster Risk Reduction and Management Office (PDRRMO): (+63) 86-826-5065)"
  },
  {
    question: "Are there areas that tourist should avoid for safety reasons?",
    answer: "Remote or Isolated Areas – Some remote mountains, forests, and far-flung coastal villages may have limited police presence and weak mobile signals."
  },
  {
    question: "What are the main languages spoken in Surigao Del Sur?",
    answer: "Logical Dialect - Cantilanon(waya-waya), Tandaganon, Kamayo"
  },
  {
    question: "Are people in Surigao Del Sur are friendly to tourists?",
    answer: "Yes! People in Surigao del Sur are known for their warmth and hospitality toward tourists. Locals are generally welcoming, helpful, and take pride in sharing their province’s beauty."
  },
  {
    question: "What are the must try-try local dishes in Surigao Del Sur?",
    answer: "Seafoods"
  },
];

const FAQAccordion = () => {
  return (
    <Accordion type="single" collapsible>
      {FaqsData.map((faq, index) => (
        <AccordionItem key={index} value={`item-${index + 1}`}>
          <AccordionTrigger className="text-lg font-bold">{faq.question}</AccordionTrigger>
          <AccordionContent className="text-lg">{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export default FAQAccordion
