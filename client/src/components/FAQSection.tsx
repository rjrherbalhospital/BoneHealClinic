import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What should I bring to my first appointment?",
    answer: "Please bring a valid ID, insurance card, list of current medications, and any relevant medical records or imaging results from previous treatments. If you're experiencing acute pain, we can often accommodate same-day appointments.",
  },
  {
    question: "Do you accept insurance?",
    answer: "Yes, we accept most major insurance plans including Medicare and Medicaid. Our billing department can verify your coverage and explain your benefits before your appointment. We also offer flexible payment plans for out-of-pocket expenses.",
  },
  {
    question: "How long does a typical treatment take?",
    answer: "Treatment duration varies depending on your condition. Initial consultations typically last 45-60 minutes, including examination and diagnosis. Follow-up appointments are usually 20-30 minutes. Rehabilitation sessions are scheduled for 45 minutes to an hour.",
  },
  {
    question: "What is bone setting?",
    answer: "Bone setting is a specialized technique for treating fractures and joint dislocations. Our board-certified specialists use both traditional and modern methods to properly align and stabilize bones, ensuring optimal healing and recovery.",
  },
  {
    question: "Do you offer physical therapy?",
    answer: "Yes, we have an in-house physical therapy department staffed with licensed therapists. Our integrated approach allows for seamless coordination between your orthopedic treatment and rehabilitation program.",
  },
  {
    question: "Can I get same-day appointments?",
    answer: "We strive to accommodate urgent cases with same-day appointments whenever possible. For acute injuries or severe pain, please call us directly at (123) 456-7890, and our scheduling team will do their best to see you promptly.",
  },
  {
    question: "What ages do you treat?",
    answer: "We provide orthopedic care for all ages, from pediatric patients to seniors. Our specialists have specific training in age-appropriate treatments, ensuring the best care for children, adults, and elderly patients.",
  },
  {
    question: "How do I prepare for surgery?",
    answer: "If surgery is recommended, our team will provide detailed pre-operative instructions including dietary restrictions, medication guidelines, and what to expect during recovery. We'll schedule a pre-surgical consultation to answer all your questions and ensure you feel prepared.",
  },
];

export function FAQSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-faq-title">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground" data-testid="text-faq-description">
            Find answers to common questions about our services and what to expect.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border rounded-lg px-6 bg-card"
              data-testid={`accordion-item-${index}`}
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline py-4" data-testid={`accordion-trigger-${index}`}>
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4" data-testid={`accordion-content-${index}`}>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
