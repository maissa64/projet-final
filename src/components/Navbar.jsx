import { Link } from "react-router-dom";
export default function Navbar() {
return (
<nav className="bg-white shadow px-6 py-4 flex justify-between">
<h1 className="font-bold text-xl">Agence Immo</h1>
<div className="flex gap-4">
<Link to="/">Accueil</Link>
<Link to="/acheter">Acheter</Link>
<Link to="/louer">Louer</Link>
<Link to="/vendre">Vendre</Link>
<Link to="/login" className="text-blue-600">Connexion</Link>
</div>
</nav>
);
}