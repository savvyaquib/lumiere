import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif font-bold text-primary mb-4">Lumière</h3>
            <p className="text-muted-foreground">
              Where culinary excellence meets unforgettable moments.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["About", "Menu", "Gallery", "Contact"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Hours</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Tuesday - Sunday</li>
              <li>6:00 PM - 11:00 PM</li>
              <li className="text-primary">Monday: Closed</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Reserve Now</h4>
            <Button
              onClick={() => scrollToSection("reservation")}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mb-4"
            >
              Book a Table
            </Button>
            <a
              href="tel:+15551234567"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              +1 (555) 123-4567
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Lumière Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
