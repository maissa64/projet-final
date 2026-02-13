import { useContext, useState, useEffect } from "react";
import { PropertyContext } from "../context/PropertyContext.js";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Contact from "../components/Contact";
import MapView from "../components/MapView";

export default function Home() {
  const { properties } = useContext(PropertyContext);
  const [locationQuery, setLocationQuery] = useState("");
  const [searchMatches, setSearchMatches] = useState(null);
  const [userEstimation, setUserEstimation] = useState(null);
  const [searchCenter, setSearchCenter] = useState(null);
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [searchError, setSearchError] = useState("");

  // Scroll vers la section si un hash est présent dans l'URL
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      // Pas de hash, rester en haut
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  const scrollToMap = () => {
    const section = document.getElementById("map");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSearch = async () => {
    const query = locationQuery.trim().toLowerCase();
    if (!query) {
      setSearchError("Veuillez entrer une localisation");
      setSearchMatches(null);
      setSearchCenter(null);
      setTimeout(() => setSearchError(""), 3000);
      return;
    }
    setSearchError("");

    const matches = properties.filter((p) => {
      const city = (p.city || "").toLowerCase();
      const title = (p.title || "").toLowerCase();
      return city.includes(query) || title.includes(query);
    });

    setSearchMatches(matches);

    if (matches.length) {
      setSearchCenter(null);
      requestAnimationFrame(scrollToMap);
      return;
    }

    try {
      setIsGeocoding(true);
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`,
        { headers: { "Accept-Language": "fr" } }
      );
      const data = await response.json();
      if (data && data.length) {
        setSearchCenter([Number(data[0].lat), Number(data[0].lon)]);
        requestAnimationFrame(scrollToMap);
      } else {
        setSearchCenter(null);
      }
    } catch (error) {
      setSearchCenter(null);
    } finally {
      setIsGeocoding(false);
    }
  };

  const handleEstimationSubmit = (estimation) => {
    setUserEstimation(estimation);
    
    // Centrer la carte sur l'estimation
    requestAnimationFrame(scrollToMap);
  };

  const propertiesForMap = searchMatches ?? properties;
  
  // Si une estimation est soumise, centrer sur elle
  const mapCenter = userEstimation
    ? [userEstimation.lat, userEstimation.lng]
    : searchCenter
      ? searchCenter
      : searchMatches && searchMatches.length
        ? [
            searchMatches.reduce((sum, p) => sum + p.lat, 0) / searchMatches.length,
            searchMatches.reduce((sum, p) => sum + p.lng, 0) / searchMatches.length,
          ]
        : [48.8566, 2.3522];

  const mapZoom = userEstimation
    ? 13
    : searchCenter
      ? 12
      : searchMatches
        ? searchMatches.length === 1
          ? 12
          : 7
        : 6;

  return (
    <main className="bg-background">
      <Hero
        locationValue={locationQuery}
        onLocationChange={setLocationQuery}
        onSearch={handleSearch}
        searchError={searchError}
      />
      <Services onEstimationSubmit={handleEstimationSubmit} />

      {/* Map Section */}
      <section id="map" className="py-24" style={{ backgroundColor: '#F5F5F0' }}>
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-primary font-medium mb-3">Localisation</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              Découvrez nos propriétés
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explorez la carte interactive pour voir tous nos biens disponibles
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-card h-96 md:h-125">
            <MapView 
              properties={propertiesForMap} 
              center={mapCenter} 
              zoom={mapZoom}
              userEstimation={userEstimation}
            />
          </div>
          {isGeocoding && (
            <p className="mt-3 text-sm text-muted-foreground text-center">Recherche du lieu en cours...</p>
          )}
        </div>
      </section>

      <About />
      <Contact />
    </main>
  );
}