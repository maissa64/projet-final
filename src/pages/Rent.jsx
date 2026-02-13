import { useContext, useState } from "react";
import { PropertyContext } from "../context/PropertyContext.js";
import MapView from "../components/MapView";
import { Map } from "lucide-react";

export default function Rent() {
const [showMap, setShowMap] = useState(false);
return (
<div className="min-h-screen bg-linear-to-br from-orange-50 to-amber-100">
<div className="max-w-7xl mx-auto px-6 py-12">
<h1 className="text-4xl font-bold text-gray-800 mb-2">Propriétés à Louer</h1>
<p className="text-gray-600 mb-8">Découvrez nos locations disponibles</p>
<button onClick={() => setShowMap(!showMap)} className="flex items-center gap-2 mb-6 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 shadow-md">
<Map size={20} />
{showMap ? "Masquer" : "Afficher"} la carte
</button>
{showMap && <MapView />}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// ...utilisation de PropertyCard supprimée...
{rentProperties.length === 0 && <p className="text-gray-500 col-span-full text-center py-8">Aucune propriété à louer</p>}
</div>
</div>
</div>
);
}
// properties : liste des maisons

// setProperties : fonction pour ajouter/modifier/supprimer un bien

// Tout composant qui utilise useContext(PropertyContext) peut y accéder.