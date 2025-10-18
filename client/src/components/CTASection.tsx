import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary via-primary to-accent relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(255,255,255,0.1),transparent_50%)]"></div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6" data-testid="text-cta-title">
          Ready to Start Your Recovery Journey?
        </h2>
        <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto" data-testid="text-cta-description">
          Our experienced team is here to help you heal. Book your appointment today or call us for immediate assistance.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/contact">
            <Button size="lg" variant="outline" className="bg-background text-foreground border-background hover:bg-background/90 px-8" data-testid="button-cta-book">
              <Calendar className="mr-2 h-5 w-5" />
              Book Appointment
            </Button>
          </Link>
          <a href="tel:+1234567890">
            <Button size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10 px-8" data-testid="button-cta-call">
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </Button>
          </a>
        </div>
        
        <p className="text-sm text-primary-foreground/80 mt-6" data-testid="text-cta-note">
          Same-day appointments available for urgent cases
        </p>
      </div>
    </section>
  );
}
