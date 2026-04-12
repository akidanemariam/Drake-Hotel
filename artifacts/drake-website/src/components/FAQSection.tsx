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
    answer: "Drake Hotel & Adventure Park Ethiopia is currently in development in Mekelle, Tigray. We are targeting our grand opening in the near future. Register your interest via our Contact page for priority updates and pre-opening offers."
  },
  {
    question: "Where exactly is Drake Hotel located?",
    answer: "Drake Hotel & Adventure Park is located in Mekelle, the capital city of the Tigray Region in northern Ethiopia. Mekelle is accessible by air via Mekelle Airport (MQX), with daily flights from Addis Ababa."
  },
  {
    question: "What makes this destination unique in Ethiopia?",
    answer: "Drake Hotel & Adventure Park is Ethiopia's first fully integrated luxury hotel and adventure park complex. It features the country's first major roller coaster, a wave pool, Ethiopia's largest entertainment venue, and world-class five-star accommodations — all in a single destination."
  },
  {
    question: "How do I book a room?",
    answer: "You can submit a booking inquiry via our Contact page. Our reservations team will respond within 24 hours to confirm availability, rates, and any special requests for your stay."
  },
  {
    question: "What types of rides are available?",
    answer: "Our park features Ethiopia's first major roller coasters, family-friendly rides, a dedicated kids' zone, water attractions, and a giant observation wheel offering panoramic views of Mekelle."
  },
  {
    question: "Are there dining options for specific dietary requirements?",
    answer: "Absolutely. Our diverse range of restaurants — from fine dining to our global food court — caters to all dietary preferences including vegan, vegetarian, gluten-free, and Halal."
  },
  {
    question: "Can I host a private event or wedding?",
    answer: "Yes, Drake Hotel features grand ballrooms, intimate meeting spaces, and outdoor venues perfect for weddings, corporate retreats, and large-scale celebrations. Our dedicated events team will ensure your occasion is flawless."
  }
];

export default function FAQSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-primary mb-4">Frequently Asked Questions</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-white/10">
                <AccordionTrigger className="text-left text-lg font-serif hover:text-primary hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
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
