import { useContext } from "react";
import { PropertyContext } from "../context/PropertyContext";
import PropertyCard from "../components/PropertyCard";
import MapView from "../components/MapView";
export default function Home() {
const { properties } = useContext(PropertyContext);
return (
<div className="p-6 space-y-4">
<MapView />
{properties.map(p => <PropertyCard key={p.id} property={p} />)}
</div>
);
 
}