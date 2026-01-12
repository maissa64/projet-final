export default function Rent() {
const { properties } = useContext(PropertyContext);
const rentProperties = properties.filter(p => p.type === "location");
return (
<div className="p-6 space-y-4">
<MapView />
{rentProperties.map(p => <PropertyCard key={p.id} property={p} />)}
</div>
);
}