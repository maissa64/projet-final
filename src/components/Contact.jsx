import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    
    try {
      // Préparer les données pour Web3Forms
      const formDataToSend = new FormData();
      formDataToSend.append('access_key', 'fb63dece-3790-466c-9a3c-59f0299faf9f');
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('subject', formData.subject || 'Nouveau contact');
      formDataToSend.append('message', formData.message);
      formDataToSend.append('redirect', 'false');
      formDataToSend.append('to', 'hajammarmaissa@gmail.com');

      // Envoyer via Web3Forms
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formDataToSend
      });

      const result = await response.json();
      
      if (result.success) {
        // Afficher le message de confirmation
        setSubmitted(true);
        
        // Réinitialiser le formulaire
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
        
        // Masquer le message après 8 secondes
        setTimeout(() => {
          setSubmitted(false);
        }, 8000);
      } else {
        throw new Error('Erreur envoi');
      }
    } catch (error) {
      console.error('Erreur envoi email:', error);
      alert('Erreur lors de l\'envoi du message. Veuillez réessayer.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: "#F8F6F0" }}
    >
      <div className="w-full max-w-6xl">
        {/* HEADER */}
        <div className="text-center mb-12">
          <p className="text-primary font-medium mb-3">Nous contacter</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-4">
            Parlons de votre projet
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Nos experts sont disponibles pour répondre à vos questions et vous
            accompagner dans votre projet immobilier.
          </p>
        </div>

        {/* FORM + INFOS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* FORMULAIRE */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur rounded-3xl p-10 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
              <p className="text-center text-sm text-muted-foreground mb-8">
                Réponse garantie sous 24 heures
              </p>

              {/* Message de confirmation */}
              {submitted && (
                <div className="mb-6 bg-green-50 border-2 border-green-500 text-green-800 px-6 py-4 rounded-xl">
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="font-semibold">Votre message a été envoyé</p>
                      <p className="text-sm">Notre service vous répondra dans un maximum de 24 heures.</p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Votre nom"
                      className="w-full px-5 py-3 rounded-xl border border-neutral-200 bg-white
                      focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="votre@email.com"
                      className="w-full px-5 py-3 rounded-xl border border-neutral-200 bg-white
                      focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+33 6 XX XX XX XX"
                      className="w-full px-5 py-3 rounded-xl border border-neutral-200 bg-white
                      focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Sujet
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-3 rounded-xl border border-neutral-200 bg-white
                      focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
                    >
                      <option value="">Sélectionnez un sujet</option>
                      <option value="vente">Vendre mon bien</option>
                      <option value="achat">Acheter un bien</option>
                      <option value="location">Louer un bien</option>
                      <option value="estimation">Estimer mon bien</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Décrivez votre projet..."
                    className="w-full px-5 py-3 rounded-xl border border-neutral-200 bg-white
                    focus:outline-none focus:ring-2 focus:ring-primary/40 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-primary text-primary-foreground font-semibold py-4 rounded-xl
                  hover:opacity-90 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {sending ? 'Envoi en cours...' : 'Envoyer le message'}
                </button>
              </form>
            </div>
          </div>

          {/* INFOS À DROITE */}
          <div className="space-y-6">
            <InfoCard
              icon={<Phone className="w-6 h-6 text-primary" />}
              title="Téléphone"
              line1="+33 1 XX XX XX XX"
              line2="Lun–Ven : 9h–18h"
            />
            <InfoCard
              icon={<Mail className="w-6 h-6 text-primary" />}
              title="Email"
              line1="contact@agence-immo.fr"
              line2="Réponse sous 24h"
            />
            <InfoCard
              icon={<MapPin className="w-6 h-6 text-primary" />}
              title="Adresse"
              line1="123 Avenue des Champs"
              line2="75008 Paris, France"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, line1, line2 }) {
  return (
    <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-md hover:shadow-lg transition">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold mb-1">{title}</h3>
          <p className="text-muted-foreground">{line1}</p>
          <p className="text-sm text-muted-foreground mt-1">{line2}</p>
        </div>
      </div>
    </div>
  );
}