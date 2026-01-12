export default function PropertyCard({ property }) {
return (
<div className="border p-4 rounded shadow space-y-1">
<h3 className="font-semibold text-lg">{property.title}</h3>
<p>{property.city}</p>
<strong>{property.price} € ({property.type})</strong>
</div>
);
}