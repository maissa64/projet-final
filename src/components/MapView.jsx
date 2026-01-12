import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";


export default function MapView({ properties }) {
return (
<MapContainer center={[48.8566, 2.3522]} zoom={6} style={{ height: 300 }}>
<TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
{properties.map((p) => (
<Marker key={p.id} position={[p.lat, p.lng]}>
<Popup>{p.title} - {p.price} €</Popup>
</Marker>
))}
</MapContainer>
);
}
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});
