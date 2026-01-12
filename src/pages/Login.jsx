export default function Login() {
return (
<div className="min-h-screen flex items-center justify-center bg-gray-100">
<form className="bg-white p-6 rounded-xl shadow-md w-80 space-y-4">
<h2 className="text-2xl font-bold text-center">Connexion</h2>
<input className="w-full border p-2 rounded" placeholder="Email" />
<input className="w-full border p-2 rounded" type="password" placeholder="Mot de passe" />
<button className="w-full bg-blue-600 text-white p-2 rounded">Se connecter</button>
</form>
</div>
);
}