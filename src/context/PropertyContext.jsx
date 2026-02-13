// Fournisseur du contexte pour gérer les biens.
import { useState, useEffect } from "react";
import { PropertyContext } from "./PropertyContext.js";
import { properties as initialProperties } from "../../data/properties.js";
import { propertyAPI } from "../services/api.js";


export function PropertyProvider({ children }) {
	const [properties, setProperties] = useState(() => {
		// Toujours inclure les propriétés par défaut au démarrage
		return initialProperties.filter(
			(p) => typeof p.lat === "number" && typeof p.lng === "number"
		);
	});

	useEffect(() => {
		const fetchProperties = async () => {
			try {
				const apiProperties = await propertyAPI.getAll();
				const normalized = (apiProperties || []).map((p) => ({
					...p,
					lat: Number(p.lat),
					lng: Number(p.lng),
				}));
				const valid = normalized.filter(
					(p) => Number.isFinite(p.lat) && Number.isFinite(p.lng)
				);
				setProperties((prev) => [...prev, ...valid]);
			} catch (error) {
				console.error("Erreur chargement propriétés:", error);
			}
		};

		fetchProperties();
	}, []);

	return (
		<PropertyContext.Provider value={{ properties, setProperties }}>
			{children}
		</PropertyContext.Provider>
	);
}