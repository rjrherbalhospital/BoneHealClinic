import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-contact-page-title">
              Get In Touch
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-contact-page-description">
              We're here to help. Reach out to schedule an appointment or ask any questions about our services.
            </p>
          </div>
        </div>

        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6" data-testid="text-contact-form-title">
                  Send Us a Message
                </h2>
                <p className="text-muted-foreground mb-8" data-testid="text-contact-form-description">
                  Fill out the form below and we'll get back to you within 24 hours. For urgent matters, please call us directly.
                </p>
                <ContactForm />
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6" data-testid="text-contact-info-title">
                    Contact Information
                  </h2>
                </div>

                <Card className="p-6" data-testid="card-contact-phone">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Phone</h3>
                      <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-contact-phone">
                        (123) 456-7890
                      </a>
                      <p className="text-sm text-muted-foreground mt-1">Mon-Fri: 8 AM - 6 PM</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6" data-testid="card-contact-email">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Email</h3>
                      <a href="mailto:info@elitebone.com" className="text-muted-foreground hover:text-accent transition-colors" data-testid="link-contact-email">
                        info@elitebone.com
                      </a>
                      <p className="text-sm text-muted-foreground mt-1">We'll respond within 24 hours</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6" data-testid="card-contact-address">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Address</h3>
                      <p className="text-muted-foreground" data-testid="text-contact-address">
                        123 Medical Plaza, Suite 100<br />
                        Healthcare City, HC 12345
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6" data-testid="card-contact-hours">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Office Hours</h3>
                      <div className="text-muted-foreground space-y-1" data-testid="text-contact-hours">
                        <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                        <p>Saturday: 9:00 AM - 3:00 PM</p>
                        <p>Sunday: Closed</p>
                        <p className="text-primary font-medium mt-2">Emergency Services: 24/7</p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-0 overflow-hidden" data-testid="card-contact-map">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316e7ffca7%3A0xc889234bc07c42ee!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Hospital Location"
                    data-testid="iframe-google-maps"
                  ></iframe>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-destructive/5 border-y border-destructive/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-destructive/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1" data-testid="text-emergency-title">
                    Medical Emergency?
                  </h3>
                  <p className="text-muted-foreground text-sm" data-testid="text-emergency-description">
                    For life-threatening emergencies, call 911 or go to the nearest emergency room immediately.
                  </p>
                </div>
              </div>
              <a
                href="tel:911"
                className="px-6 py-3 bg-destructive text-destructive-foreground rounded-lg font-semibold hover-elevate active-elevate-2 transition-all"
                data-testid="button-emergency-call"
              >
                Call 911
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
