import { useContext, useState } from "react";
import { PropertyContext } from "../context/PropertyContext.js";
import MapView from "../components/MapView";
import PropertyCard from "../components/PropertyCard";
import { Map } from "lucide-react";

export default function Buy() {
const { properties } = useContext(PropertyContext);
const buyProperties = properties.filter(p => p.type === "achat");
const [showMap, setShowMap] = useState(false);
return (
<div className="min-h-screen bg-linear-to-br from-green-50 to-emerald-100">
<div className="max-w-7xl mx-auto px-6 py-12">
<h1 className="text-4xl font-bold text-gray-800 mb-2">Propriétés à Acheter</h1>
<p className="text-gray-600 mb-8">Explorez nos meilleures offres d'achat</p>
<button onClick={() => setShowMap(!showMap)} className="flex items-center gap-2 mb-6 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 shadow-md">
<Map size={20} />
{showMap ? "Masquer" : "Afficher"} la carte
</button>
{showMap && <MapView />}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{buyProperties.map(p => <PropertyCard key={p.id} property={p} />)}
{buyProperties.length === 0 && <p className="text-gray-500 col-span-full text-center py-8">Aucune propriété à acheter</p>}
</div>
</div>
</div>
);
}