import { motion } from 'motion/react';
import { Target, Heart, Shield, Users, MapPin, Building2, HardHat, Pickaxe, CheckCircle2, Phone, MessageSquare } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-brand-950 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/equipe.webp"
            alt="About MINSI"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-950/80 to-brand-950" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-4xl space-y-12"
          >
            <div className="flex items-center gap-2">
              <span className="w-12 h-[1px] bg-brand-500" />
              <span className="text-xs font-black uppercase tracking-[0.4em] text-brand-500">Notre Histoire</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-display font-black text-white tracking-tighter leading-[0.85]">
              Bâtir avec<br />
              <span className="text-brand-500 italic block">précision.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white leading-relaxed max-w-2xl font-bold">
              Ets MINSI-IMMOBILIER accompagne les particuliers, investisseurs et professionnels dans leurs projets immobiliers et de construction à Kribi.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Presentation */}
      <section className="py-32 bg-white border-b border-brand-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-[1px] bg-brand-500" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-500">Expertise locale</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-display font-black text-brand-950 leading-none">Qui sommes-nous ?</h2>
              </div>
              <div className="space-y-8 text-xl text-brand-950 leading-relaxed font-bold">
                <p>
                  Ets MINSI-IMMOBILIER est une entreprise active dans le domaine du foncier, de l'immobilier, du BTP, de la construction et de la fourniture de matériaux.
                </p>
                <p>
                  Basée dans la zone de Kribi, l'entreprise accompagne les clients qui souhaitent acheter un terrain, construire une maison, suivre un chantier ou obtenir des matériaux pour leurs travaux.
                </p>
                <p className="text-3xl font-display font-black text-brand-600 border-l-8 border-brand-500 pl-8 transition-all hover:pl-10">
                  "Notre mission est d'aider chaque client à avancer avec plus de clarté, de confiance et de sécurité dans son projet."
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 gap-4 h-fit"
            >
              <img
                src="/images/image-02.webp"
                alt="Construction"
                className="rounded-3xl shadow-xl w-full h-64 object-cover"
              />
              <img
                src="/images/image-04.webp"
                alt="Terrain"
                className="rounded-3xl shadow-xl w-full h-80 object-cover translate-y-12"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-32 bg-brand-50 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-200/50 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-20 space-y-8">
            <div className="mx-auto w-24 h-24 bg-white shadow-2xl rounded-[2rem] flex items-center justify-center mb-12 transform hover:rotate-12 transition-transform">
              <Target className="w-12 h-12 text-brand-600" />
            </div>
            <h2 className="text-5xl md:text-8xl font-display font-black text-brand-950 leading-[0.85] tracking-tighter">Notre mission</h2>
            <p className="text-2xl text-brand-950 leading-relaxed font-bold">
              Pour nous, un projet de terrain ou de construction représente souvent un investissement important de toute une vie. Notre mission est d’accompagner ces projets avec sérieux, proximité et efficacité.
            </p>
            <p className="text-brand-500 font-black text-2xl uppercase tracking-[0.3em]">
              Écoute • Orientation • Terrain
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl space-y-8 border-b-8 border-brand-500 transition-transform hover:-translate-y-2">
              <h3 className="text-3xl font-display font-black text-brand-950 leading-tight">Meilleures décisions</h3>
              <p className="text-brand-950 text-lg font-bold leading-relaxed">Nous aidons nos clients à prendre de meilleures décisions en leur fournissant une analyse précise du terrain et des opportunités locales.</p>
            </div>
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl space-y-8 border-b-8 border-brand-950 transition-transform hover:-translate-y-2">
              <h3 className="text-3xl font-display font-black text-brand-950 leading-tight">Organisation optimale</h3>
              <p className="text-brand-950 text-lg font-bold leading-relaxed">Nous aidons nos clients à mieux organiser leurs projets et à bénéficier d'un accompagnement adapté à leurs besoins réels.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="space-y-4 text-left">
              <div className="flex items-center gap-2">
                <span className="w-8 h-[1px] bg-brand-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-500">Valeurs</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black text-brand-900 leading-none">Ce qui nous définit</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Sérieux",
                desc: "Chaque projet est traité avec attention, qu’il s’agisse d’un terrain ou d’un chantier.",
                icon: <Shield className="w-8 h-8" />,
              },
              {
                title: "Proximité",
                desc: "Nous travaillons avec une connaissance des réalités locales de Kribi.",
                icon: <Users className="w-8 h-8" />,
              },
              {
                title: "Transparence",
                desc: "Nous cherchons à orienter les clients de manière claire et directe.",
                icon: <Heart className="w-8 h-8" />,
              },
              {
                title: "Engagement",
                desc: "Nous nous impliquons pour aider les clients à avancer dans de bonnes conditions.",
                icon: <Target className="w-8 h-8" />,
              }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-12 aspect-square flex flex-col justify-between bg-brand-50 rounded-[3rem] hover:bg-brand-600 group transition-colors duration-500"
              >
                <div className="text-brand-600 group-hover:text-white transition-colors duration-500">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-display font-black text-brand-900 group-hover:text-white mb-4 transition-colors duration-500">{value.title}</h3>
                  <p className="text-brand-600 text-sm font-medium leading-relaxed group-hover:text-brand-100 transition-colors duration-500">{value.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-32 bg-brand-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
            {[
              {
                title: "Foncier",
                desc: "Accompagnement dans les projets liés aux terrains, à l'orientation et aux opportunités foncières.",
                icon: <MapPin className="w-10 h-10" />
              },
              {
                title: "Immobilier",
                desc: "Conseil et accompagnement pour les projets immobiliers selon les besoins du client.",
                icon: <Building2 className="w-10 h-10" />
              },
              {
                title: "BTP",
                desc: "Travaux de construction, maçonnerie, fondations, élévation et suivi de chantier.",
                icon: <HardHat className="w-10 h-10" />
              },
              {
                title: "Matériaux",
                desc: "Sable, gravier, parpaings, ciment et autres matériaux de gros œuvre.",
                icon: <Pickaxe className="w-10 h-10" />
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="space-y-8 group"
              >
                <div className="w-20 h-20 bg-brand-900 rounded-[2rem] flex items-center justify-center border border-brand-800 text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-all duration-500 group-hover:scale-110">
                  {item.icon}
                </div>
                <h3 className="text-3xl font-display font-black leading-none">{item.title}</h3>
                <p className="text-brand-400 text-base font-bold leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Engagement */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-50 rounded-[3rem] p-8 md:p-20 relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-900 leading-tight">Notre engagement envers nos clients</h2>
                  <p className="text-lg text-brand-700 italic">"Parce qu'un projet immobilier ou BTP peut être complexe."</p>
                </div>
                <ul className="space-y-4">
                  {[
                    "Écouter votre besoin",
                    "Vous orienter clairement",
                    "Proposer des solutions adaptées",
                    "Rester disponibles pendant le projet",
                    "Faciliter l'avancement de vos démarches ou travaux"
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-4 text-brand-900 font-bold">
                       <div className="w-6 h-6 rounded-full bg-brand-500 flex items-center justify-center text-white shrink-0">
                         <CheckCircle2 className="w-4 h-4" />
                       </div>
                       {text}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl text-center space-y-6">
                <p className="text-4xl md:text-5xl font-display font-black text-brand-600">Confiance.</p>
                <p className="text-lg text-brand-700 font-medium leading-relaxed">
                  Notre objectif est simple : vous aider à réaliser votre projet avec plus de confiance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="space-y-8">
            <h2 className="text-4xl sm:text-5xl md:text-8xl font-display font-black text-brand-950 tracking-tighter leading-none">Parlons de votre projet</h2>
            <p className="text-2xl text-brand-950 max-w-3xl mx-auto font-bold opacity-80">
              Vous avez un projet de terrain, de construction ou de matériaux ? Contactez-nous pour discuter de votre besoin.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
              className="bg-brand-600 text-white px-12 py-6 rounded-full font-black uppercase tracking-widest text-xs hover:bg-brand-700 transition-all shadow-2xl flex items-center gap-4 active:scale-95"
            >
              <Phone className="w-5 h-5" />
              Appeler maintenant
            </a>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\+/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="bg-green-600 text-white px-12 py-6 rounded-full font-black uppercase tracking-widest text-xs hover:bg-green-700 transition-all shadow-2xl flex items-center gap-4 active:scale-95"
            >
              <MessageSquare className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
