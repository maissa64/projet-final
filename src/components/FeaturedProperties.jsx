import { useContext } from "react";
import { PropertyContext } from "../context/PropertyContext.js";
import PropertyCard from "./PropertyCard";

export default function FeaturedProperties() {
  const { properties } = useContext(PropertyContext);
  const featured = properties.slice(0, 3);

  return (
    <section id="properties" className="py-24 bg-background">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-3">Notre selection</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
            Proprietes d'Exception
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Decouvrez notre collection de biens immobiliers soigneusement selectionnes
            pour leur qualite, leur emplacement et leur potentiel.
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featured.map((property, index) => (
            <div key={property.id} style={{ animationDelay: `${index * 0.1}s` }}>
              <PropertyCard property={property} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button className="bg-secondary text-secondary-foreground font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition">
            Voir toutes les proprietes
          </button>
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition">
            Voir toutes les proprietes
          </button>
        </div>
      </div>
    </section>
  );
}
