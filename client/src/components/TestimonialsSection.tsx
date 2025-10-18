import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    condition: "Ankle Fracture Treatment",
    image: "SJ",
    rating: 5,
    text: "The care I received was exceptional. Dr. Smith and his team guided me through every step of my recovery. I'm back to running again!",
  },
  {
    name: "Michael Chen",
    condition: "Sports Injury Rehabilitation",
    image: "MC",
    rating: 5,
    text: "As an athlete, I needed the best care possible. The rehabilitation program was tailored to my needs and got me back on the field faster than expected.",
  },
  {
    name: "Emily Rodriguez",
    condition: "Pediatric Fracture Care",
    image: "ER",
    rating: 5,
    text: "My daughter was scared after her arm injury, but the staff made her feel so comfortable. The treatment was gentle and effective. Thank you!",
  },
  {
    name: "David Thompson",
    condition: "Spine Treatment",
    image: "DT",
    rating: 5,
    text: "After years of back pain, I finally found relief. The team's expertise and compassionate approach made all the difference in my recovery journey.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-testimonials-title">
            Patient Success Stories
          </h2>
          <p className="text-lg text-muted-foreground" data-testid="text-testimonials-description">
            Read what our patients have to say about their experience with our care team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6" data-testid={`card-testimonial-${index}`}>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-lg flex-shrink-0" data-testid={`avatar-${index}`}>
                  {testimonial.image}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-foreground mb-1" data-testid={`text-testimonial-name-${index}`}>
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground mb-2" data-testid={`text-testimonial-condition-${index}`}>
                    {testimonial.condition}
                  </div>
                  <div className="flex gap-1" data-testid={`rating-${index}`}>
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground italic" data-testid={`text-testimonial-content-${index}`}>
                "{testimonial.text}"
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
