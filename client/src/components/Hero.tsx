import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Award, Users, Clock } from "lucide-react";

export function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(204,0,0,0.05),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(253,173,20,0.05),transparent_50%)]"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium" data-testid="text-hero-badge">
              <Award className="w-4 h-4" />
              Board Certified Specialists
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight" data-testid="text-hero-title">
              Expert Bone Setting &<br />
              Orthopedic Care
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl" data-testid="text-hero-description">
              Compassionate, specialized treatment for fractures, joint injuries, and orthopedic conditions. 
              Our experienced team is dedicated to your complete recovery.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <Button size="lg" className="text-base px-8" data-testid="button-hero-primary">
                  Book Appointment
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="text-base px-8" data-testid="button-hero-secondary">
                  Our Services
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t">
              {[
                { icon: Clock, label: "25+ Years", sublabel: "Experience" },
                { icon: Users, label: "10,000+", sublabel: "Patients Treated" },
                { icon: Award, label: "Board", sublabel: "Certified" },
                { icon: CheckCircle2, label: "Same-Day", sublabel: "Appointments" },
              ].map((stat, index) => (
                <div key={index} className="flex flex-col items-center text-center" data-testid={`stat-${index}`}>
                  <stat.icon className="w-8 h-8 text-primary mb-2" />
                  <div className="font-bold text-lg text-foreground">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.sublabel}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative hidden lg:block">
            <div className="relative aspect-square max-w-xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl transform rotate-6"></div>
              <div className="relative bg-card border rounded-3xl shadow-2xl p-8 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-7 h-7 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Expert Diagnosis</div>
                      <div className="text-sm text-muted-foreground">Advanced imaging & assessment</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-accent/10 rounded-xl">
                    <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-7 h-7 text-accent-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Fast Treatment</div>
                      <div className="text-sm text-muted-foreground">Same-day appointments available</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-7 h-7 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Compassionate Care</div>
                      <div className="text-sm text-muted-foreground">Patient-focused approach</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
