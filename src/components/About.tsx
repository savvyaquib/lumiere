import chefImage from "@/assets/chef.jpg";

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground">
              Our Story
            </h2>
            <div className="w-20 h-1 bg-primary"></div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded in 2015, Lumière has been at the forefront of culinary innovation, 
              blending traditional techniques with modern gastronomy. Our award-winning 
              chef brings decades of experience from Michelin-starred kitchens across Europe.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every dish tells a story, crafted with locally-sourced ingredients and 
              an unwavering commitment to excellence. We believe dining is an art form, 
              and each plate is our canvas.
            </p>
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-4xl font-serif font-bold text-primary">2</div>
                <div className="text-sm text-muted-foreground">Michelin Stars</div>
              </div>
              <div>
                <div className="text-4xl font-serif font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Awards Won</div>
              </div>
              <div>
                <div className="text-4xl font-serif font-bold text-primary">9</div>
                <div className="text-sm text-muted-foreground">Years Excellence</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-lg transform rotate-3"></div>
            <img
              src={chefImage}
              alt="Our Chef"
              className="relative rounded-lg shadow-2xl w-full h-auto object-cover hover-lift"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
