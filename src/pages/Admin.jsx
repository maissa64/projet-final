import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { adminAPI } from "../services/api.js";

export default function Admin() {
  const { user, loading } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const totalUsers = Number(stats?.totalUsers ?? users.length ?? 0);
  const totalVisitors = Number(stats?.totalVisitors ?? 0);
  const totalProperties = Number(stats?.totalProperties ?? properties.length ?? 0);
  const pendingProperties = Number(
    stats?.pendingProperties ??
      properties.filter((property) => property.status === "en_attente").length ??
      0
  );

  const loadAll = async () => {
    setIsBusy(true);
    setError("");
    try {
      const [statsData, usersData, propertiesData] = await Promise.all([
        adminAPI.getStats(),
        adminAPI.getUsers(),
        adminAPI.getProperties(),
      ]);
      setStats(statsData);
      setUsers(usersData || []);
      setProperties(propertiesData || []);
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Erreur admin";
      setError(message);
    } finally {
      setIsBusy(false);
    }
  };

  useEffect(() => {
    if (!loading && user?.role === "admin") {
      loadAll();
    }
  }, [loading, user]);

  const updatePropertyStatus = async (id, status) => {
    try {
      const updated = await adminAPI.updatePropertyStatus(id, status);
      setProperties((prev) =>
        prev.map((item) => (item._id === id ? updated : item))
      );
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Erreur statut";
      alert(message);
    }
  };

  const deleteProperty = async (id) => {
    const ok = window.confirm("Supprimer cette propriete ?");
    if (!ok) return;

    try {
      await adminAPI.deleteProperty(id);
      setProperties((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Erreur suppression";
      alert(message);
    }
  };

  const updateUserRole = async (id, role) => {
    try {
      const updated = await adminAPI.updateUserRole(id, role);
      setUsers((prev) => prev.map((u) => (u._id === id ? updated : u)));
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Erreur role";
      alert(message);
    }
  };

  if (loading) {
    return <div className="p-8">Chargement...</div>;
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold">Acces refuse</h1>
        <p className="text-muted-foreground mt-2">Cette page est reservee aux administrateurs.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Administration</h1>
            <p className="text-muted-foreground">Gestion des biens et utilisateurs</p>
          </div>
          <button
            onClick={loadAll}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:opacity-90"
            disabled={isBusy}
          >
            {isBusy ? "Chargement..." : "Rafraichir"}
          </button>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-sm text-muted-foreground">Utilisateurs</p>
            <p className="text-2xl font-bold text-foreground">{totalUsers}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-sm text-muted-foreground">Visiteurs</p>
            <p className="text-2xl font-bold text-foreground">{totalVisitors}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-sm text-muted-foreground">Biens</p>
            <p className="text-2xl font-bold text-foreground">{totalProperties}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm">
            <p className="text-sm text-muted-foreground">En attente</p>
            <p className="text-2xl font-bold text-foreground">{pendingProperties}</p>
          </div>
        </div>

        {/* Properties */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-8">
          <h2 className="text-xl font-bold mb-4">Proprietes</h2>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted-foreground border-b">
                  <th className="py-2">Titre</th>
                  <th className="py-2">Ville</th>
                  <th className="py-2">Owner</th>
                  <th className="py-2">Statut</th>
                  <th className="py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {properties.map((p) => (
                  <tr key={p._id} className="border-b last:border-b-0">
                    <td className="py-2 pr-4">{p.title}</td>
                    <td className="py-2 pr-4">{p.city}</td>
                    <td className="py-2 pr-4">
                      {p.owner?.name || "-"}
                    </td>
                    <td className="py-2 pr-4">
                      <select
                        className="border rounded px-2 py-1"
                        value={p.status}
                        onChange={(e) => updatePropertyStatus(p._id, e.target.value)}
                      >
                        <option value="en_attente">En attente</option>
                        <option value="disponible">Disponible</option>
                        <option value="vendu">Vendu</option>
                        <option value="loué">Loue</option>
                        <option value="refuse">Refuse</option>
                      </select>
                    </td>
                    <td className="py-2">
                      <button
                        className="text-red-600 hover:underline"
                        onClick={() => deleteProperty(p._id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
                {!properties.length && (
                  <tr>
                    <td colSpan="5" className="py-6 text-center text-muted-foreground">
                      Aucun bien
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Users */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h2 className="text-xl font-bold mb-4">Utilisateurs</h2>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted-foreground border-b">
                  <th className="py-2">Nom</th>
                  <th className="py-2">Email</th>
                  <th className="py-2">Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="border-b last:border-b-0">
                    <td className="py-2 pr-4">{u.name}</td>
                    <td className="py-2 pr-4">{u.email}</td>
                    <td className="py-2">
                      <select
                        className="border rounded px-2 py-1"
                        value={u.role}
                        onChange={(e) => updateUserRole(u._id, e.target.value)}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
                {!users.length && (
                  <tr>
                    <td colSpan="3" className="py-6 text-center text-muted-foreground">
                      Aucun utilisateur
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
