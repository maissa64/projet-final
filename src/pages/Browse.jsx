import React from "react";

export default function Browse() {
	return (
		<div className="min-h-screen bg-linear-to-br from-indigo-50 via-blue-50 to-purple-50">
			<div className="max-w-7xl mx-auto px-6 py-12">
				<h1 className="text-4xl font-bold text-gray-800 mb-2">Parcourir nos propriétés</h1>
				<p className="text-gray-600 mb-8">Découvrez tous nos biens disponibles</p>
				<div className="flex flex-col md:flex-row gap-4 mb-6">
					<div className="flex gap-2">
						<button className="px-4 py-2 rounded-lg font-semibold transition duration-200 bg-white text-gray-700 border border-gray-300 hover:bg-gray-50">
							Tous les biens
						</button>
						<button className="px-4 py-2 rounded-lg font-semibold transition duration-200 bg-white text-gray-700 border border-gray-300 hover:bg-gray-50">
							À acheter
						</button>
						<button className="px-4 py-2 rounded-lg font-semibold transition duration-200 bg-white text-gray-700 border border-gray-300 hover:bg-gray-50">
							À louer
						</button>
					</div>
				</div>
				<div className="col-span-full text-center py-16">
					<p className="text-gray-500 text-lg">Pas de disponibilités maintenant</p>
					<p className="text-gray-400 text-sm mt-2">Revenez bientôt pour découvrir de nouveaux biens</p>
				</div>
			</div>
		</div>
	);

}