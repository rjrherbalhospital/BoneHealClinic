import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FAQSection } from "@/components/FAQSection";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const allServices = [
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Fracture Treatment",
    description: "Expert care for all types of bone fractures using advanced techniques and personalized treatment plans. We handle simple to complex fractures with minimally invasive procedures.",
    features: ["X-ray and CT imaging", "Cast and splint application", "Surgical fixation when needed", "Post-fracture rehabilitation"],
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
    title: "Joint Rehabilitation",
    description: "Comprehensive rehabilitation programs to restore mobility and strength after joint injuries or surgery. Our physical therapists work closely with you throughout recovery.",
    features: ["Individualized therapy plans", "Range of motion exercises", "Strength building programs", "Pain management techniques"],
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Sports Injuries",
    description: "Specialized treatment for athletic injuries including sprains, strains, and stress fractures. We help athletes return to peak performance safely.",
    features: ["Sports medicine specialists", "Performance optimization", "Injury prevention strategies", "Return-to-play protocols"],
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Spine Care",
    description: "Advanced diagnosis and treatment for spinal conditions, including back pain and vertebral injuries. We offer both non-surgical and surgical interventions.",
    features: ["Spinal assessments", "Pain management", "Surgical correction", "Physical therapy integration"],
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Pediatric Orthopedics",
    description: "Gentle, specialized care for children's bone and joint conditions with family-centered approach. We understand the unique needs of growing bodies.",
    features: ["Child-friendly environment", "Growth plate management", "Developmental assessments", "Family education"],
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Urgent Care",
    description: "Walk-in services for immediate orthopedic needs with minimal wait times. Available for acute injuries requiring prompt attention.",
    features: ["No appointment needed", "Fast diagnosis", "On-site imaging", "Immediate treatment"],
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    title: "Post-Surgical Care",
    description: "Comprehensive follow-up care after orthopedic surgery to ensure optimal healing and recovery. We monitor your progress every step of the way.",
    features: ["Regular check-ups", "Wound care", "Complication prevention", "Recovery tracking"],
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: "Diagnostic Imaging",
    description: "State-of-the-art imaging technology for accurate diagnosis. Our radiology department provides quick results to guide treatment decisions.",
    features: ["Digital X-rays", "CT scans", "MRI available", "Same-day results"],
  },
];

const treatmentProcess = [
  {
    step: "1",
    title: "Initial Consultation",
    description: "Comprehensive examination and medical history review to understand your condition.",
  },
  {
    step: "2",
    title: "Diagnosis",
    description: "Advanced imaging and testing to accurately identify the problem.",
  },
  {
    step: "3",
    title: "Treatment Plan",
    description: "Customized treatment strategy developed specifically for your needs.",
  },
  {
    step: "4",
    title: "Recovery & Follow-up",
    description: "Ongoing support and monitoring throughout your healing journey.",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="text-services-page-title">
              Our Specialized Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-services-page-description">
              Comprehensive orthopedic and bone setting care delivered by board-certified specialists with decades of combined experience.
            </p>
          </div>
        </div>

        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allServices.map((service, index) => (
                <Card
                  key={index}
                  className="p-8 hover-elevate transition-all duration-300 group"
                  data-testid={`card-service-detail-${index}`}
                >
                  <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-3" data-testid={`text-service-detail-title-${index}`}>
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6" data-testid={`text-service-detail-description-${index}`}>
                    {service.description}
                  </p>
                  <ul className="space-y-2" data-testid={`list-service-features-${index}`}>
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-sm">
                        <ArrowRight className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-process-title">
                Our Treatment Process
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-process-description">
                A streamlined approach to get you on the path to recovery as quickly as possible.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {treatmentProcess.map((item, index) => (
                <div key={index} className="relative" data-testid={`card-process-${index}`}>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mb-4" data-testid={`number-process-${index}`}>
                      {item.step}
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2" data-testid={`text-process-step-title-${index}`}>
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground" data-testid={`text-process-step-description-${index}`}>
                      {item.description}
                    </p>
                  </div>
                  {index < treatmentProcess.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-border -translate-x-1/2"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <FAQSection />

        <section className="py-16 md:py-20 bg-primary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-services-cta-title">
              Ready to Begin Treatment?
            </h2>
            <p className="text-lg text-muted-foreground mb-8" data-testid="text-services-cta-description">
              Schedule your consultation today and take the first step toward recovery.
            </p>
            <Link href="/contact">
              <Button size="lg" className="px-8" data-testid="button-services-cta">
                Book Your Appointment
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
