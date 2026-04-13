import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "When does Drake Hotel & Adventure Park open?",
    answer: "Drake Hotel & Adventure Park Ethiopia is currently in development in Mekelle, Tigray. We are targeting our grand opening in the near future. Register your interest via our Contact page for priority updates, pre-opening offers, and investor information."
  },
  {
    question: "Where exactly is Drake Hotel located?",
    answer: "Drake Hotel & Adventure Park is located in Mekelle, the capital city of the Tigray Region in northern Ethiopia. Mekelle is accessible by air via Mekelle Airport (MQX) with daily flights from Addis Ababa, and by road from major Ethiopian cities."
  },
  {
    question: "What makes this destination unique in Ethiopia?",
    answer: "Drake Hotel & Adventure Park is Ethiopia's first fully integrated luxury hotel and adventure park complex. It features the country's first major roller coaster, a wave pool, Ethiopia's largest entertainment venue, world-class five-star accommodations, and multiple dining and retail experiences — all in one iconic destination."
  },
  {
    question: "How do I book a room or enquire about rates?",
    answer: "You can submit a booking inquiry via our Contact page. Our reservations team will respond within 24 hours to confirm availability, rates, and any special requests. Pre-opening reservations will be honored at priority rates."
  },
  {
    question: "What types of rides and attractions are available at the park?",
    answer: "Our adventure park features Ethiopia's first roller coasters, a 50-meter observation wheel, a family river ride, a massive 1,000 sq meter wave pool, a children's splash zone and mini rides, and a lazy river with VIP cabanas — spanning four distinct themed zones."
  },
  {
    question: "Are there options for private events and weddings?",
    answer: "Absolutely. Drake Hotel features a Grand Ballroom (capacity 800 guests), intimate meeting suites, and outdoor garden venues perfect for weddings, corporate retreats, and large-scale celebrations. Our dedicated events team handles every detail from florals to catering."
  },
  {
    question: "Are there investment or partnership opportunities?",
    answer: "Yes. Drake Hotel & Adventure Park Ethiopia welcomes serious investment and partnership inquiries. Please contact us directly via our Contact page or email to discuss opportunities, and our development team will arrange a formal presentation."
  },
];

export default function FAQSection() {
  return (
    <section className="py-14 md:py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-8 bg-primary" />
            <span className="text-primary tracking-[0.3em] uppercase text-[10px] font-bold">FAQs</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
              Frequently Asked<br /><span className="text-primary italic">Questions</span>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Can't find what you need? Our team is always available to help with any specific questions.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-0">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-white/8 last:border-b-0"
              >
                <AccordionTrigger className="text-left text-base md:text-lg font-serif text-white hover:text-primary hover:no-underline py-7 transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-7">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
