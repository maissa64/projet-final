import PropertyForm from "../components/PropertyForm";

export default function Sell() {
	return (
		<div className="min-h-screen bg-linear-to-br from-purple-50 to-pink-100 py-12 px-6">
			<div className="max-w-2xl mx-auto">
				<h1 className="text-4xl font-bold text-gray-800 mb-2 text-center">Vendre votre Propriete</h1>
				<p className="text-gray-600 mb-8 text-center">Remplissez le formulaire pour lister votre bien</p>
				<div className="bg-white rounded-lg shadow-lg p-8">
					<PropertyForm />
				</div>
			</div>
		</div>
	);
}