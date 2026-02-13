import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
const [submitted, setSubmitted] = useState(false);

const handleSubmit = (e) => {
e.preventDefault();
if (form.name && form.email && form.message) {
setSubmitted(true);
setForm({ name: '', email: '', subject: '', message: '' });
setTimeout(() => setSubmitted(false), 5000);
}
};

return (
<div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 py-12 px-6">
<div className="max-w-4xl mx-auto">
<div className="text-center mb-12">
<h1 className="text-4xl font-bold text-gray-800 mb-2">Nous contacter</h1>
<p className="text-gray-600">Une question? Nous sommes là pour vous aider!</p>
</div>

<div className="grid md:grid-cols-3 gap-6 mb-12">
<div className="bg-white rounded-lg shadow-md p-6 text-center">
<div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
<Mail className="text-blue-600" size={28} />
</div>
<h3 className="font-bold text-lg mb-2">Email</h3>
<a href="mailto:info@agenceimmo.com" className="text-blue-600 hover:underline">info@agenceimmo.com</a>
</div>

<div className="bg-white rounded-lg shadow-md p-6 text-center">
<div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
<Phone className="text-green-600" size={28} />
</div>
<h3 className="font-bold text-lg mb-2">Téléphone</h3>
<a href="tel:+33123456789" className="text-green-600 hover:underline">+33 1 23 45 67 89</a>
</div>

<div className="bg-white rounded-lg shadow-md p-6 text-center">
<div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
<MapPin className="text-red-600" size={28} />
</div>
<h3 className="font-bold text-lg mb-2">Adresse</h3>
<p className="text-gray-600">123 Avenue des Champs<br />75008 Paris, France</p>
</div>
</div>

<div className="bg-white rounded-lg shadow-lg p-8">
{submitted && (
<div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
✓ Merci! Votre message a été envoyé avec succès.
</div>
)}

<form onSubmit={handleSubmit} className="space-y-6">
<div>
<label className="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
<input 
type="text"
className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
placeholder="Votre nom"
value={form.name}
onChange={e => setForm({...form, name: e.target.value})}
required
/>
</div>

<div>
<label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
<input 
type="email"
className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
placeholder="votre@email.com"
value={form.email}
onChange={e => setForm({...form, email: e.target.value})}
required
/>
</div>

<div>
<label className="block text-sm font-medium text-gray-700 mb-2">Sujet</label>
<input 
type="text"
className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
placeholder="Sujet de votre message"
value={form.subject}
onChange={e => setForm({...form, subject: e.target.value})}
/>
</div>

<div>
<label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
<textarea 
className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
placeholder="Votre message..."
rows="6"
value={form.message}
onChange={e => setForm({...form, message: e.target.value})}
required
/>
</div>

<button 
type="submit"
className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md flex items-center justify-center gap-2"
>
<Send size={20} />
Envoyer le message
</button>
</form>
</div>
</div>
</div>
);
}