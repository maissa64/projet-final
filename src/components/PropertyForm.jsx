import { useContext, useState } from "react";
import { PropertyContext } from "../context/PropertyContext";
export default function PropertyForm() {
const { setProperties } = useContext(PropertyContext);
const [form, setForm] = useState({ title: '', city: '', price: '', type: 'location', lat: '', lng: '' });


const submit = (e) => {
e.preventDefault();
setProperties(prev => [...prev, { ...form, id: Date.now(), price: Number(form.price) }]);
};


return (
<form onSubmit={submit} className="space-y-2">
<input placeholder="Titre" onChange={e => setForm({...form, title:e.target.value})} />
<input placeholder="Ville" onChange={e => setForm({...form, city:e.target.value})} />
<input type="number" placeholder="Prix" onChange={e => setForm({...form, price:e.target.value})} />
<select onChange={e => setForm({...form, type:e.target.value})}>
<option value="location">Location</option>
<option value="achat">Vente</option>
</select>
<input placeholder="Latitude" onChange={e => setForm({...form, lat:e.target.value})} />
<input placeholder="Longitude" onChange={e => setForm({...form, lng:e.target.value})} />
<button className="bg-blue-600 text-white p-2 rounded">Publier</button>
</form>
);
}