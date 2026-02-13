import { Link } from "react-router-dom";
import { Building2, Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
return (
<footer className="bg-secondary text-secondary-foreground py-20">
<div className="container">
<div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
<div>
<div className="flex items-center gap-2 font-bold text-2xl mb-4">
<Building2 className="w-6 h-6 text-primary" />
<span>Agence<span className="text-primary">Immo</span></span>
</div>
<p className="text-secondary-foreground/70">Votre partenaire de confiance pour vendre, louer ou acheter un bien immobilier d'exception.</p>
</div>

<div>
<h3 className="font-heading font-bold text-lg mb-4 text-secondary-foreground">Navigation</h3>
<ul className="space-y-2">
<li><Link to="/" className="text-secondary-foreground/70 hover:text-primary transition">Accueil</Link></li>
<li><Link to="/acheter" className="text-secondary-foreground/70 hover:text-primary transition">Proprietes</Link></li>
<li><Link to="/vendre" className="text-secondary-foreground/70 hover:text-primary transition">Publier</Link></li>
<li><Link to="/contact" className="text-secondary-foreground/70 hover:text-primary transition">Contact</Link></li>
</ul>
</div>

<div>
<h3 className="font-heading font-bold text-lg mb-4 text-secondary-foreground">Contact</h3>
<ul className="space-y-3">
<li className="flex items-center gap-2">
<Mail className="w-4 h-4 text-primary" />
<a href="mailto:info@agenceimmo.com" className="text-secondary-foreground/70 hover:text-primary transition">info@agenceimmo.com</a>
</li>
<li className="flex items-center gap-2">
<Phone className="w-4 h-4 text-primary" />
<a href="tel:+33123456789" className="text-secondary-foreground/70 hover:text-primary transition">+33 1 23 45 67 89</a>
</li>
<li className="flex items-center gap-2">
<MapPin className="w-4 h-4 text-primary" />
<span className="text-secondary-foreground/70">Paris, France</span>
</li>
</ul>
</div>

<div>
<h3 className="font-heading font-bold text-lg mb-4 text-secondary-foreground">Suivez-nous</h3>
<div className="flex gap-4">
<a href="#" className="w-10 h-10 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition">
<Facebook className="w-5 h-5" />
</a>
<a href="#" className="w-10 h-10 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition">
<Twitter className="w-5 h-5" />
</a>
<a href="#" className="w-10 h-10 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition">
<Linkedin className="w-5 h-5" />
</a>
</div>
</div>
</div>

<div className="border-t border-secondary-foreground/20 pt-8">
<div className="text-center text-secondary-foreground/60 text-sm">
<p>&copy; 2026 Agence Immo. Tous droits reserves.</p>
</div>
</div>
</div>
</footer>
);
}
