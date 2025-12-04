import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dish3 from "@/assets/dish-3.jpg";

const SignatureDishes = () => {
  const dishes = [
    {
      name: "Seared Scallops Trilogy",
      description: "Three perfectly seared scallops with truffle foam and microgreens",
      image: dish1,
      chef: "Chef's Signature",
    },
    {
      name: "Wagyu Excellence",
      description: "Prime wagyu beef with foie gras butter and seasonal truffle",
      image: dish2,
      chef: "House Specialty",
    },
    {
      name: "Golden Delight",
      description: "Deconstructed lemon tart with edible gold and vanilla cream",
      image: dish3,
      chef: "Award Winner",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-4">
            Signature Creations
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our most celebrated dishes that define culinary artistry
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg bg-background hover-lift"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="text-xs text-primary font-semibold mb-2 tracking-wider uppercase">
                  {dish.chef}
                </div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                  {dish.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureDishes;
