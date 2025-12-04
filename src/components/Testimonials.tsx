import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Food Critic",
      content: "An absolutely transcendent dining experience. Every dish was a masterpiece, and the service was impeccable. Lumière sets a new standard for fine dining.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Restaurant Reviewer",
      content: "The attention to detail is extraordinary. From the ambiance to the presentation of each course, everything exceeded expectations. A true culinary gem.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Dining Enthusiast",
      content: "This is what fine dining should be. Innovative, flavorful, and beautifully executed. The chef's tasting menu was a journey through culinary excellence.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-4">
            What Our Guests Say
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from those who have experienced Lumière
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-lg border border-border hover:border-primary transition-all duration-300 hover-lift"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              <div>
                <div className="font-semibold text-foreground">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
