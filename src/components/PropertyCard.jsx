import { useState } from "react";
import { MapPin, Maximize2, Heart, Bed, Bath } from "lucide-react";

export default function PropertyCard({ property }) {
  const [liked, setLiked] = useState(false);

  const getBadgeColor = (badge) => {
    switch (badge) {
      case "Exclusif":
        return "bg-amber-600";
      case "Premium":
        return "bg-blue-600";
      case "Charme":
        return "bg-amber-600";
      default:
        return "bg-primary";
    }
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-card hover-lift h-full flex flex-col animate-fade-up">
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        {property.image && (
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
            onError={(e) =>
              (e.target.src =
                "https://via.placeholder.com/400x300?text=Pas+d%27image")
            }
          />
        )}
        {property.badge && (
          <div className={`absolute top-4 left-4 ${getBadgeColor(property.badge)} text-white px-4 py-1 rounded-full text-sm font-semibold`}>
            {property.badge}
          </div>
        )}
        <button
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-md"
          onClick={() => setLiked(!liked)}
        >
          <Heart
            className={`w-5 h-5 ${
              liked ? "fill-primary text-primary" : "text-foreground"
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-heading font-semibold text-foreground">
              {property.title}
            </h3>
            <div className="flex items-center gap-2 text-muted-foreground mt-1">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{property.city}</span>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="flex items-center gap-6 mb-6 text-muted-foreground text-sm">
          {property.bedrooms && (
            <div className="flex items-center gap-1">
              <Bed className="w-4 h-4" />
              <span>{property.bedrooms}</span>
            </div>
          )}
          {property.bathrooms && (
            <div className="flex items-center gap-1">
              <Bath className="w-4 h-4" />
              <span>{property.bathrooms}</span>
            </div>
          )}
          {property.surface && (
            <div className="flex items-center gap-1">
              <Maximize2 className="w-4 h-4" />
              <span>{property.surface} m²</span>
            </div>
          )}
        </div>

        {/* Price and button */}
        <div className="border-t border-border pt-4 mt-auto">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-heading font-bold text-primary">
              {(property.price / 1000000).toFixed(1)}M€
            </span>
            <button className="text-primary font-medium hover:underline">
              Voir détails
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}