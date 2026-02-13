import { CheckCircle } from "lucide-react";

const reasons = [
  "Plus de 15 ans d'expertise sur le marché immobilier haut de gamme",
  "Un réseau exclusif d'acheteurs et de vendeurs qualifiés",
  "Accompagnement personnalisé à chaque étape de votre projet",
  "Valorisation optimale de votre bien grâce à notre marketing premium",
  "Transparence totale et communication régulière",
  "Satisfaction client garantie avec 98% de recommandations",
];

export default function About() {
  return (
    <section id="about" className="py-24" style={{ backgroundColor: '#F0EDE4' }}>
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 bg-primary rounded-2xl overflow-hidden animate-fade-up flex items-center justify-center">
                  <span className="text-6xl font-heading font-bold text-primary-foreground">15+</span>
                </div>
                <div className="h-64 bg-muted rounded-2xl overflow-hidden animate-fade-up" style={{ animationDelay: "0.1s" }}>
                  <div className="w-full h-full flex items-center justify-center p-6 text-center">
                    <div>
                      <span className="text-4xl font-heading font-bold text-foreground">500+</span>
                      <p className="text-muted-foreground mt-2">Transactions</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-64 bg-secondary rounded-2xl overflow-hidden animate-fade-up" style={{ animationDelay: "0.2s" }}>
                  <div className="w-full h-full flex items-center justify-center p-6 text-center">
                    <div>
                      <span className="text-4xl font-heading font-bold text-secondary-foreground">98%</span>
                      <p className="text-secondary-foreground/80 mt-2">Satisfaits</p>
                    </div>
                  </div>
                </div>
                <div className="h-48 bg-accent rounded-2xl overflow-hidden animate-fade-up" style={{ animationDelay: "0.3s" }}>
                  <div className="w-full h-full flex items-center justify-center p-6 text-center">
                    <div>
                      <span className="text-4xl font-heading font-bold text-accent-foreground">50M€</span>
                      <p className="text-accent-foreground/80 mt-2">Volume annuel</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-primary font-medium mb-3">Pourquoi nous choisir</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              L'Excellence Immobilière à Votre Service
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Depuis plus de 15 ans, Agence Immo accompagne une clientèle exigeante dans
              leurs projets immobiliers. Notre expertise, notre réseau et notre engagement
              envers l'excellence font de nous le partenaire idéal pour vos transactions.
            </p>

            {/* Reasons List */}
            <ul className="space-y-4 mb-8">
              {reasons.map((reason, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-foreground">{reason}</span>
                </li>
              ))}
            </ul>

            <button className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition">
              En savoir plus sur nous
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
