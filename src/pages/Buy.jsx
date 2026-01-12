import { useContext } from "react";
import { PropertyContext } from "../context/PropertyContext";
import PropertyCard from "../components/PropertyCard";
import MapView from "../components/MapView";
export default function Buy() {
const { properties } = useContext(PropertyContext);
const buyProperties = properties.filter(p => p.type === "achat");
return (
<div className="p-6 space-y-4">
<MapView />
{buyProperties.map(p => <PropertyCard key={p.id} property={p} />)}
</div>
);
}