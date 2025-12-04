import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Menu = () => {
  const menuCategories = {
    starters: [
      { name: "Seared Scallops", description: "Pan-seared scallops with cauliflower purée and truffle oil", price: "$28" },
      { name: "Foie Gras Terrine", description: "House-made terrine with brioche and fig compote", price: "$32" },
      { name: "Burrata Caprese", description: "Fresh burrata with heirloom tomatoes and basil", price: "$22" },
      { name: "Beef Tartare", description: "Hand-cut beef with quail egg and crostini", price: "$26" },
    ],
    mains: [
      { name: "Wagyu Beef Tenderloin", description: "8oz tenderloin with red wine reduction and seasonal vegetables", price: "$68" },
      { name: "Pan-Roasted Sea Bass", description: "Mediterranean sea bass with lemon beurre blanc", price: "$52" },
      { name: "Duck Breast à l'Orange", description: "Perfectly cooked duck breast with orange gastrique", price: "$48" },
      { name: "Lobster Risotto", description: "Creamy arborio rice with fresh lobster and saffron", price: "$58" },
    ],
    desserts: [
      { name: "Chocolate Soufflé", description: "Dark chocolate soufflé with vanilla ice cream", price: "$18" },
      { name: "Crème Brûlée", description: "Classic vanilla bean with caramelized sugar", price: "$16" },
      { name: "Tarte Tatin", description: "Caramelized apple tart with calvados cream", price: "$16" },
      { name: "Opera Cake", description: "Coffee and chocolate layered cake", price: "$18" },
    ],
    drinks: [
      { name: "Château Margaux 2015", description: "Bordeaux Grand Cru", price: "$280" },
      { name: "Dom Pérignon", description: "Vintage Champagne", price: "$320" },
      { name: "Signature Cocktail", description: "House-crafted seasonal cocktail", price: "$18" },
      { name: "Espresso Martini", description: "Classic with a twist", price: "$16" },
    ],
  };

  return (
    <section id="menu" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-4">
            Our Menu
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Each dish is a masterpiece, carefully crafted with the finest ingredients
          </p>
        </div>

        <Tabs defaultValue="starters" className="w-full max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-card mb-12">
            <TabsTrigger value="starters" className="text-base">Starters</TabsTrigger>
            <TabsTrigger value="mains" className="text-base">Main Course</TabsTrigger>
            <TabsTrigger value="desserts" className="text-base">Desserts</TabsTrigger>
            <TabsTrigger value="drinks" className="text-base">Drinks</TabsTrigger>
          </TabsList>

          {Object.entries(menuCategories).map(([category, items]) => (
            <TabsContent key={category} value={category} className="space-y-6">
              <div className="grid gap-6">
                {items.map((item, index) => (
                  <div
                    key={index}
                    className="bg-card p-6 rounded-lg border border-border hover:border-primary transition-all duration-300 hover-lift"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-serif font-semibold text-foreground mb-2">
                          {item.name}
                        </h3>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                      <div className="text-2xl font-serif font-bold text-primary whitespace-nowrap">
                        {item.price}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default Menu;
