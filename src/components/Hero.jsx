import { Search, Home, MapPin } from "lucide-react";

export default function Hero({
  locationValue = "",
  onLocationChange = () => {},
  onSearch = () => {},
  searchError = "",
}) {
  return (
    <section
      className="hero pt-20 relative overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&h=700&fit=crop')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/40 to-black/30"></div>

      <div className="container relative z-10">
        <div className="max-w-3xl">
          <p className="text-primary font-medium mb-4 animate-fade-up opacity-90" style={{ animationDelay: "0.1s" }}>
            Votre partenaire immobilier de confiance
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Trouvez la propriété de vos rêves
          </h1>
          <p className="text-lg text-gray-100 mb-8 max-w-xl animate-fade-up" style={{ animationDelay: "0.3s" }}>
            Découvrez notre collection exclusive de biens immobiliers d'exception.
            Des villas de luxe aux appartements de standing, nous vous accompagnons
            dans la recherche de votre bien idéal.
          </p>

          {/* Search Box */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 shadow-lg animate-fade-up max-w-3xl" style={{ animationDelay: "0.4s" }}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground font-medium">Localisation</p>
                  <input
                    value={locationValue}
                    onChange={(e) => onLocationChange(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        onSearch();
                      }
                    }}
                    placeholder="Ville ou quartier"
                    className="w-full bg-transparent text-foreground font-semibold focus:outline-none placeholder:text-muted-foreground/70"
                    aria-label="Localisation"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Home className="w-5 h-5 text-primary shrink-0" />
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground font-medium">Type de bien</p>
                  <select className="bg-transparent text-foreground font-semibold focus:outline-none w-full cursor-pointer">
                    <option>Tous les types</option>
                    <option>Villa</option>
                    <option>Appartement</option>
                    <option>Maison</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-primary font-bold text-lg">€</span>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground font-medium">Budget max</p>
                  <select className="bg-transparent text-foreground font-semibold focus:outline-none w-full cursor-pointer">
                    <option>Illimité</option>
                    <option>500 000 €</option>
                    <option>1 000 000 €</option>
                    <option>2 000 000 €</option>
                  </select>
                </div>
              </div>

              <button
                onClick={onSearch}
                className="bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition w-full flex items-center justify-center gap-2 col-span-1"
              >
                <Search className="w-5 h-5" />
                Rechercher
              </button>
            </div>
            {searchError && (
              <div className="mt-3 text-red-600 text-sm font-medium text-center bg-red-50 px-4 py-2 rounded-lg">
                {searchError}
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 animate-fade-up" style={{ animationDelay: "0.5s" }}>
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-white">15+</p>
              <p className="text-gray-200 mt-2">Années d'expérience</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-white">500+</p>
              <p className="text-gray-200 mt-2">Biens vendus</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-heading font-bold text-white">98%</p>
              <p className="text-gray-200 mt-2">Clients satisfaits</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}