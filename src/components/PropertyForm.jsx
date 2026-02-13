import { useContext, useEffect, useState } from "react";
import { PropertyContext } from "../context/PropertyContext.js";
import { uploadAPI, propertyAPI } from "../services/api.js";
import { AuthContext } from "../context/AuthContext.jsx";

export default function PropertyForm({
	onSubmitted = () => {},
	onSaved = () => {},
	onCancel = () => {},
	initialData = null,
	mode = "create",
}) {
	const { setProperties } = useContext(PropertyContext);
	const { user } = useContext(AuthContext);
	const [form, setForm] = useState({
		title: "",
		city: "",
		address: "",
		price: "",
		surface: "",
		contact: "",
		description: "",
		type: "location",
	});
	const [imagePreview, setImagePreview] = useState("");
	const [imageFile, setImageFile] = useState(null);
	const [fileInputKey, setFileInputKey] = useState(0);
	const [fileName, setFileName] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const isEditMode = mode === "edit";

	useEffect(() => {
		if (!initialData) return;

		setForm({
			title: initialData.title || "",
			city: initialData.city || "",
			address: initialData.address || "",
			price: initialData.price || "",
			surface: initialData.surface || "",
			contact: initialData.contact || "",
			description: initialData.description || "",
			type: initialData.type || "location",
		});
		setImagePreview(initialData.image || "");
		setImageFile(null);
		setFileName("");
		setFileInputKey((prev) => prev + 1);
	}, [initialData]);

	const handleImageChange = (event) => {
		const file = event.target.files && event.target.files[0];
		if (!file) {
			setImagePreview("");
			setImageFile(null);
			setFileName("");
			return;
		}

		setFileName(file.name || "");
		setImageFile(file);
		const reader = new FileReader();
		reader.onload = () => setImagePreview(String(reader.result || ""));
		reader.readAsDataURL(file);
	};

	const resolveCoordinates = async () => {
		const query = `${form.address.trim()} ${form.city.trim()}`.trim();
		if (!query) {
			return null;
		}

		const response = await fetch(
			`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`,
			{ headers: { "Accept-Language": "fr" } }
		);
		const data = await response.json();
		if (!data || !data.length) {
			return null;
		}

		return {
			lat: Number(data[0].lat),
			lng: Number(data[0].lon),
		};
	};

	const submit = async (event) => {
		event.preventDefault();

		// Vérifier si l'utilisateur est connecté
		if (!user) {
			alert("Vous devez vous connecter pour publier une propriété");
			return;
		}

		const title = form.title.trim();
		const city = form.city.trim();
		const address = form.address.trim();
		const contact = form.contact.trim();
		const priceValue = Number(form.price);
		const surfaceValue = Number(form.surface);

		if (!title || !city || !address || !contact || !Number.isFinite(priceValue) || !Number.isFinite(surfaceValue)) {
			alert("Veuillez remplir tous les champs obligatoires");
			return;
		}

		if (!contact.includes("@")) {
			alert("Veuillez saisir un email de contact valide");
			return;
		}

		if (priceValue <= 0 || surfaceValue <= 0) {
			alert("Veuillez saisir un prix et une surface valides");
			return;
		}

		if (!imageFile && !imagePreview) {
			alert("Veuillez ajouter une photo");
			return;
		}

		setIsSubmitting(true);

		try {
			// 1. Upload de l'image vers Cloudinary si nouvel upload
			let imageUrl = imagePreview;
			if (imageFile) {
				const uploadResult = await uploadAPI.uploadImage(imageFile);
				imageUrl = uploadResult.url;
			}

			// 2. Geocodage de l'adresse
			const coordinates = await resolveCoordinates();
			if (!coordinates || !Number.isFinite(coordinates.lat) || !Number.isFinite(coordinates.lng)) {
				alert("Impossible de localiser le bien. Vérifiez l'adresse.");
				setIsSubmitting(false);
				return;
			}

			// 3. Creation de la propriete dans la base de donnees
			const propertyData = {
				title,
				city,
				address,
				price: priceValue,
				surface: surfaceValue,
				contact,
				description: form.description,
				image: imageUrl,
				type: form.type,
				lat: coordinates.lat,
				lng: coordinates.lng,
			};

			if (isEditMode) {
				const propertyId = initialData?._id || initialData?.id;
				const updatedProperty = await propertyAPI.update(propertyId, propertyData);
				setProperties((prev) =>
					prev.map((item) => ((item._id || item.id) === propertyId ? updatedProperty : item))
				);
				onSaved(updatedProperty);
				alert("Propriete mise a jour avec succes!");
			} else {
				const newProperty = await propertyAPI.create(propertyData);
				setProperties((prev) => [...prev, newProperty]);
				onSubmitted({ city: newProperty.city, lat: newProperty.lat, lng: newProperty.lng });
				alert("Propriete publiee avec succes!");

				setForm({
					title: "",
					city: "",
					address: "",
					price: "",
					surface: "",
					contact: "",
					description: "",
					type: "location",
				});
				setImagePreview("");
				setImageFile(null);
				setFileName("");
				setFileInputKey((prev) => prev + 1);
			}
		} catch (error) {
			console.error("Erreur lors de la publication:", error);
			const errorMsg = error.response?.data?.message || error.message || "Une erreur est survenue";
			alert(`Erreur: ${errorMsg}`);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<form onSubmit={submit} className="space-y-8">
			{/* Titre */}
			<div className="text-center">
				<h2 className="text-2xl font-bold text-foreground bg-amber-200">
					🏡 Déposer votre bien
				</h2>
				<p className="text-muted-foreground mt-2 bg-amber-200">
					Vente ou location – estimation rapide
				</p>
			</div>

			{/* Infos principales */}
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
				<Field label="Titre *">
					<Input
						placeholder="Appartement 3 pièces"
						value={form.title}
						onChange={(e) => setForm({ ...form, title: e.target.value })}
					/>
				</Field>

				<Field label="Ville *">
					<Input
						placeholder="Paris"
						value={form.city}
						onChange={(e) => setForm({ ...form, city: e.target.value })}
					/>
				</Field>
			</div>

			<Field label="Adresse *">
				<Input
					placeholder="10 rue de Rivoli"
					value={form.address}
					onChange={(e) => setForm({ ...form, address: e.target.value })}
				/>
			</Field>

			<Field label="Contact email *">
				<Input
					type="email"
					placeholder="contact@email.com"
					value={form.contact}
					onChange={(e) => setForm({ ...form, contact: e.target.value })}
				/>
			</Field>

			{/* Prix & surface */}
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
				<Field label="Prix (€) *">
					<Input
						type="number"
						placeholder="300000"
						value={form.price}
						onChange={(e) => setForm({ ...form, price: e.target.value })}
					/>
				</Field>

				<Field label="Surface (m²) *">
					<Input
						type="number"
						placeholder="85"
						value={form.surface}
						onChange={(e) => setForm({ ...form, surface: e.target.value })}
					/>
				</Field>
			</div>

			{/* Type */}
			<Field label="Type de bien *">
				<select
					className="input"
					value={form.type}
					onChange={(e) => setForm({ ...form, type: e.target.value })}
				>
					<option value="location">Location</option>
					<option value="achat">Vente</option>
				</select>
			</Field>

			{/* Photo */}
			<Field label="Photo principale *">
				<input
					key={fileInputKey}
					type="file"
					accept="image/*"
					onChange={handleImageChange}
					className="input file:mr-4 file:rounded-lg file:border-0 file:bg-primary file:text-primary-foreground file:px-4 file:py-2 hover:file:bg-primary/90"
					required={!isEditMode && !imagePreview}
				/>
				{fileName && (
					<p className="text-sm text-muted-foreground mt-2">
						📎 {fileName}
					</p>
				)}
			</Field>

			{/* Description */}
			<Field label="Description">
				<textarea
					className="input min-h-120px"
					placeholder="Décrivez votre bien..."
					value={form.description}
					onChange={(e) => setForm({ ...form, description: e.target.value })}
				/>
			</Field>

			{/* Bouton */}
			<div className="flex gap-3">
				{isEditMode ? (
					<button
						type="button"
						onClick={onCancel}
						className="w-full rounded-2xl border border-border bg-white text-foreground font-semibold py-4 text-lg
               shadow-sm hover:shadow-md transition-all duration-200"
					>
						Annuler
					</button>
				) : null}
				<button
					type="submit"
					disabled={isSubmitting}
					className="w-full rounded-2xl bg-linear-to-r from-primary to-primary/80 
               text-primary-foreground font-semibold py-4 text-lg
               shadow-lg hover:scale-[1.02] hover:shadow-xl
               transition-all duration-200 active:scale-[0.98]
               disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
				>
					{isSubmitting ? "⏳ Enregistrement..." : isEditMode ? "✅ Mettre a jour" : "🚀 Publier le bien"}
				</button>
			</div>
		</form>
	);
}

function Field({ label, children }) {
	return (
		<div>
			<label className="block text-sm font-medium text-foreground mb-2">
				{label}
			</label>
			{children}
		</div>
	);
}

function Input(props) {
	return (
		<input
			{...props}
			required
			className="input"
		/>
	);
}