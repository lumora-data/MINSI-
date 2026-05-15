import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, MessageSquare, Send, Calendar, Clock, Banknote, Map as MapIcon, Loader2, CheckCircle, Home as HomeIcon, Pickaxe } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-brand-950 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/image-03.webp"
            alt="Contact Hero"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto space-y-8"
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-black tracking-tighter">Parlons de votre projet</h1>
            <p className="text-xl md:text-2xl text-white leading-relaxed font-bold">
              Vous avez un projet de terrain, de construction ou besoin de matériaux BTP ? Contactez-nous dès maintenant.
            </p>
            <p className="text-brand-100 text-lg font-medium">
              Notre équipe vous répond pour comprendre votre besoin et vous orienter vers la solution adaptée.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
            
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-1 space-y-16"
            >
              <div className="space-y-12">
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-[1px] bg-brand-500" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-500">Coordonnées</span>
                  </div>
                  <h2 className="text-4xl sm:text-5xl font-display font-black text-brand-950 leading-none">Nous contacter</h2>
                </div>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-brand-50 rounded-[1.5rem] flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500 transform group-hover:scale-110">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] font-black text-brand-400 mb-2">Appelez-nous</p>
                      <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`} className="text-2xl font-display font-black text-brand-950 group-hover:text-brand-600 transition-colors">
                        {CONTACT_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-brand-50 rounded-[1.5rem] flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500 transform group-hover:scale-110">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] font-black text-brand-400 mb-2">Notre Bureau</p>
                      <p className="text-2xl font-display font-black text-brand-950">{CONTACT_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-brand-50 rounded-[1.5rem] flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500 transform group-hover:scale-110">
                      <MapIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] font-black text-brand-400 mb-2">Intervention</p>
                      <p className="text-lg font-bold text-brand-950 leading-tight">{CONTACT_INFO.zones}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-12 bg-brand-950 rounded-[3rem] text-white space-y-8 shadow-2xl relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-48 h-48 bg-brand-600 rounded-full blur-[100px] opacity-20 -mr-24 -mt-24" />
                 <h3 className="text-2xl font-display font-black relative z-10">Une question?</h3>
                 <p className="text-brand-300 text-base font-bold relative z-10 leading-relaxed">
                   Pour une réponse plus directe, vous pouvez nous appeler ou nous écrire sur WhatsApp. 
                 </p>
                 <div className="space-y-4 pt-4 relative z-10">
                   <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                    className="flex items-center justify-center gap-4 w-full py-5 bg-brand-600 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-brand-700 transition-all active:scale-95 shadow-xl"
                   >
                     <Phone className="w-4 h-4" />
                     Appeler
                   </a>
                   <a
                    href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\+/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-4 w-full py-5 bg-green-600 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-green-700 transition-all active:scale-95 shadow-xl"
                   >
                     <MessageSquare className="w-4 h-4" />
                     WhatsApp
                   </a>
                 </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="bg-brand-50 rounded-[4rem] p-12 md:p-20 shadow-inner">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-[3rem] p-16 text-center space-y-8 shadow-2xl"
                  >
                    <div className="mx-auto w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8">
                       <CheckCircle className="w-12 h-12" />
                    </div>
                    <h3 className="text-4xl font-display font-black text-brand-950">Message envoyé!</h3>
                    <p className="text-brand-950 text-lg font-bold max-w-sm mx-auto opacity-80">
                      Merci pour votre confiance. Nous vous répondrons dans les plus brefs délais.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-brand-600 font-black uppercase tracking-widest text-xs underline"
                    >
                      Envoyer une autre demande
                    </button>
                  </motion.div>
                ) : (
                  <div className="space-y-12">
                    <div className="space-y-6">
                      <h2 className="text-4xl md:text-5xl font-display font-black text-brand-950 leading-none">Envoyez un message</h2>
                      <p className="text-brand-950 text-lg font-bold opacity-70">
                        Remplissez le formulaire ci-dessous. Notre équipe vous répondra rapidement.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label className="text-[10px] uppercase tracking-[0.3em] font-black text-brand-500 ml-2">Nom complet</label>
                          <input
                            required
                            type="text"
                            placeholder="Ex: Jean Dupont"
                            className="w-full bg-white border-2 border-brand-100 px-8 py-5 rounded-2xl focus:outline-none focus:border-brand-500 text-brand-950 font-bold transition-all placeholder:text-brand-300 shadow-sm"
                          />
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] uppercase tracking-[0.3em] font-black text-brand-500 ml-2">Téléphone</label>
                          <input
                            required
                            type="tel"
                            placeholder="Ex: 6xx xx xx xx"
                            className="w-full bg-white border-2 border-brand-100 px-8 py-5 rounded-2xl focus:outline-none focus:border-brand-500 text-brand-950 font-bold transition-all placeholder:text-brand-300 shadow-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label className="text-[10px] uppercase tracking-[0.3em] font-black text-brand-500 ml-2">Localisation du projet</label>
                          <input
                            required
                            type="text"
                            placeholder="Ex: Dombe, Kribi"
                            className="w-full bg-white border-2 border-brand-100 px-8 py-5 rounded-2xl focus:outline-none focus:border-brand-500 text-brand-950 font-bold transition-all placeholder:text-brand-300 shadow-sm"
                          />
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] uppercase tracking-[0.3em] font-black text-brand-500 ml-2">Type de besoin</label>
                          <div className="relative">
                            <select className="w-full bg-white border-2 border-brand-100 px-8 py-5 rounded-2xl focus:outline-none focus:border-brand-500 text-brand-950 font-bold transition-all appearance-none cursor-pointer shadow-sm">
                              <option>Terrain / foncier</option>
                              <option>Construction</option>
                              <option>Matériaux</option>
                              <option>Suivi de chantier</option>
                              <option>Autre</option>
                            </select>
                            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-brand-400">
                               <Clock className="w-5 h-5" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] font-black text-brand-500 ml-2">Message</label>
                        <textarea
                          required
                          rows={6}
                          placeholder="Décrivez votre projet ici..."
                          className="w-full bg-white border-2 border-brand-100 px-8 py-5 rounded-2xl focus:outline-none focus:border-brand-500 text-brand-950 font-bold transition-all resize-none placeholder:text-brand-300 shadow-sm"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full md:w-auto px-16 py-6 bg-brand-600 text-white rounded-full font-black uppercase tracking-widest text-xs hover:bg-brand-700 transition-all shadow-2xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-4 active:scale-95"
                      >
                        {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                        {isSubmitting ? 'Envoi...' : 'Envoyer ma demande'}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Useful Info */}
      <section className="py-24 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-900">Avant de nous contacter</h2>
            <p className="text-brand-600 font-medium">Pour mieux vous orienter, vous pouvez préparer les informations suivantes :</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Le type de projet",
                icon: <HomeIcon className="w-6 h-6" />
              },
              {
                title: "La localisation souhaitée",
                icon: <MapIcon className="w-6 h-6" />
              },
              {
                title: "Le budget prévu",
                icon: <Banknote className="w-6 h-6" />
              },
              {
                title: "Le délai souhaité",
                icon: <Clock className="w-6 h-6" />
              },
              {
                title: "L’état actuel du projet",
                icon: <Calendar className="w-6 h-6" />
              },
              {
                title: "Les matériaux recherchés",
                icon: <Pickaxe className="w-6 h-6" />
              }
            ].map((info, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white p-8 rounded-[2rem] shadow-sm flex items-center gap-6 border border-brand-100 hover:border-brand-500 transition-colors group"
              >
                 <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                   {info.icon}
                 </div>
                 <span className="text-lg font-bold text-brand-900">{info.title}</span>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center text-brand-600 font-medium max-w-2xl mx-auto px-4">
            <p>Ces informations nous permettent de mieux comprendre votre besoin et de vous proposer une orientation plus précise dès notre premier échange.</p>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-center">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-900">Où nous trouver ?</h2>
            <p className="text-brand-600 font-medium">Nous sommes situés à P8, Kribi, et intervenons dans les zones environnantes selon le projet.</p>
          </div>
          
          <div className="aspect-video md:aspect-[21/9] bg-brand-100 rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-white">
            {/* Real map would be here, using an image for now */}
            <img
              src="/images/image-04.webp"
              alt="Map Location Kribi"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-brand-900/10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group">
              <div className="bg-white p-4 rounded-full shadow-2xl animate-bounce">
                <MapPin className="w-10 h-10 text-brand-600 fill-brand-600" />
              </div>
            </div>
            <div className="absolute bottom-6 right-6 md:bottom-12 md:right-12 bg-white p-6 md:p-10 rounded-[2rem] shadow-xl text-left hidden sm:block">
              <p className="text-xs uppercase tracking-widest font-black text-brand-500 mb-2">Notre Bureau</p>
              <p className="text-2xl font-bold text-brand-900 mb-1">P8, Kribi</p>
              <p className="text-brand-600 italic">Cameroun</p>
            </div>
          </div>
          
          <p className="text-brand-600 font-medium max-w-2xl mx-auto">
            Vous pouvez nous contacter avant de vous déplacer afin de confirmer la disponibilité et organiser un rendez-vous.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-brand-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-12">
          <h2 className="text-4xl md:text-6xl font-display font-extrabold">Démarrons votre projet ensemble</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <button
               onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
               className="bg-white text-brand-950 px-10 py-5 rounded-full font-bold text-lg hover:shadow-2xl transition-all"
            >
              Demander un devis
            </button>
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
              className="bg-brand-900 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-brand-950 transition-all border border-brand-700 font-bold"
            >
              Appeler maintenant
            </a>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\+/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-green-600 transition-all shadow-xl"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
