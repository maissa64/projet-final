import { useContext, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png?url";
import markerShadow from "leaflet/dist/images/marker-shadow.png?url";
import "leaflet/dist/leaflet.css";
import { PropertyContext } from "../context/PropertyContext.js";
import { AuthContext } from "../context/AuthContext.jsx";
import { propertyAPI } from "../services/api.js";
import PropertyForm from "./PropertyForm.jsx";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const defaultCenter = [48.8566, 2.3522];

export default function MapView({ properties: propertiesProp, center, zoom = 6 }) {
  const { properties: contextProperties, setProperties } = useContext(PropertyContext);
  const { user } = useContext(AuthContext);
  const [deletingId, setDeletingId] = useState(null);
  const [editingProperty, setEditingProperty] = useState(null);
  const properties = propertiesProp ?? contextProperties ?? [];
  const effectiveCenter = center ?? defaultCenter;
  const effectiveZoom = zoom ?? 6;

  const mapKey = useMemo(
    () => `${effectiveCenter[0]}-${effectiveCenter[1]}-${effectiveZoom}`,
    [effectiveCenter, effectiveZoom]
  );

  const userId = user?._id || user?.id;

  const handleDelete = async (propertyId) => {
    const confirmDelete = window.confirm("Voulez-vous vraiment supprimer ce bien ?");
    if (!confirmDelete) return;

    setDeletingId(propertyId);
    try {
      await propertyAPI.delete(propertyId);
      setProperties((prev) => prev.filter((p) => (p._id || p.id) !== propertyId));
      alert("Bien supprimé avec succès");
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Erreur lors de la suppression";
      alert(message);
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (property) => {
    setEditingProperty(property);
  };

  const handleEditSaved = () => {
    setEditingProperty(null);
  };

  return (
    <div
      style={{ height: "100%", width: "100%" }}
      className="rounded-lg overflow-hidden shadow-sm border border-border"
    >
      <MapContainer
        key={mapKey}
        center={effectiveCenter}
        zoom={effectiveZoom}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        {properties
          .filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lng))
          .map((p) => {
            const propertyId = p._id || p.id;
            const ownerId = typeof p.owner === "string" ? p.owner : p.owner?._id;
            const isOwner = Boolean(userId && ownerId && userId === ownerId);

            return (
            <Marker key={propertyId} position={[p.lat, p.lng]}>
              <Popup className="text-sm" maxWidth={300}>
                <div className="w-72">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-32 object-cover rounded-md mb-3"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : null}
                  <div className="font-bold text-foreground mb-2 text-base">{p.title}</div>
                  <div className="text-primary font-bold mb-2 text-lg">
                    {typeof p.price === "number" ? `${p.price.toLocaleString()} €` : "Prix indisponible"}
                  </div>
                  {p.type ? (
                    <div className="text-muted-foreground mb-1">
                      <strong>Type:</strong> {p.type === "location" ? "À louer" : "À acheter"}
                    </div>
                  ) : null}
                  {p.surface ? (
                    <div className="text-muted-foreground mb-1">
                      <strong>Surface:</strong> {p.surface} m²
                    </div>
                  ) : null}
                  {p.bedrooms ? (
                    <div className="text-muted-foreground mb-1">
                      <strong>Chambres:</strong> {p.bedrooms}
                    </div>
                  ) : null}
                  {p.bathrooms ? (
                    <div className="text-muted-foreground mb-1">
                      <strong>Salles de bain:</strong> {p.bathrooms}
                    </div>
                  ) : null}
                  {p.address || p.city ? (
                    <div className="text-muted-foreground mb-2">
                      <strong>Adresse:</strong> {(p.address || "").trim()} {p.city ? `${p.city}` : ""}
                    </div>
                  ) : null}
                  {p.contact ? (
                    <div className="text-muted-foreground mb-2">
                      <strong>Contact:</strong> {p.contact}
                    </div>
                  ) : null}
                  {p.description ? (
                    <div className="text-muted-foreground text-sm mt-2 border-t pt-2">
                      <strong>Description:</strong> {p.description}
                    </div>
                  ) : null}
                  {isOwner ? (
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(p)}
                        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
                      >
                        Modifier
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(propertyId)}
                        disabled={deletingId === propertyId}
                        className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {deletingId === propertyId ? "Suppression..." : "Supprimer"}
                      </button>
                    </div>
                  ) : null}
                </div>
              </Popup>
            </Marker>
          );
          })}
      </MapContainer>

      {editingProperty
        ? createPortal(
            <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 p-4">
              <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-foreground">Modifier le bien</h3>
                  <button
                    type="button"
                    onClick={() => setEditingProperty(null)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    ✕
                  </button>
                </div>
                <PropertyForm
                  mode="edit"
                  initialData={editingProperty}
                  onSaved={handleEditSaved}
                  onCancel={() => setEditingProperty(null)}
                />
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
