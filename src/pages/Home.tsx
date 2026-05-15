import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageSquare, FileText, CheckCircle2, ArrowRight, Home as HomeIcon, Map as MapIcon, HardHat, Pickaxe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';

const services = [
  {
    title: "Foncier & immobilier",
    description: "Nous accompagnons les clients dans leurs projets liés aux terrains et à l'immobilier.",
    icon: <MapIcon className="w-8 h-8 text-brand-600" />,
    items: ["Recherche de terrains", "Vente et accompagnement foncier", "Conseil avant achat", "Orientation selon le projet", "Accompagnement local"],
    text: "Avant d’investir dans un terrain, il est important d’être bien conseillé. Nous vous aidons à mieux comprendre les opportunités disponibles et à avancer avec plus de sécurité.",
    image: "/images/image-04.webp"
  },
  {
    title: "Construction & BTP",
    description: "Nous intervenons dans les travaux de construction et le suivi de chantier.",
    icon: <HardHat className="w-8 h-8 text-brand-600" />,
    items: ["Construction de maisons", "Travaux de maçonnerie", "Fondations", "Élévation des murs", "Suivi de chantier", "Petits et grands travaux BTP"],
    text: "Nous vous accompagnons dans la réalisation de vos travaux avec une équipe présente sur le terrain et une approche adaptée à votre projet.",
    image: "/images/image-03.webp"
  },
  {
    title: "Matériaux de construction",
    description: "Nous facilitons l’approvisionnement en matériaux pour vos chantiers.",
    icon: <Pickaxe className="w-8 h-8 text-brand-600" />,
    items: ["Sable", "Gravier", "Parpaings", "Ciment", "Matériaux de gros œuvre", "Livraison selon disponibilité"],
    text: "Un chantier avance mieux lorsque les matériaux sont disponibles au bon moment. Nous vous aidons à organiser vos besoins pour limiter les retards.",
    image: "/images/image-01.webp"
  }
];

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-950 clip-path-hero hidden lg:block" />
          <div className="absolute top-0 left-0 w-full h-full lg:w-1/2 bg-white" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl py-20 lg:py-0"
            >
              <div className="flex items-center gap-2 mb-8">
                <span className="w-12 h-[1px] bg-brand-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-500">
                  Kribi & Environs
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-black text-brand-950 leading-[0.9] tracking-tighter mb-8">
                FONCIER<br />
                <span className="text-brand-500">BTP</span><br />
                MATÉRIAUX
              </h1>
              
              <p className="text-xl text-brand-950 mb-12 leading-relaxed max-w-lg font-bold">
                Ets MINSI-IMMOBILIER accompagne vos projets de terrain, construction et approvisionnement en matériaux à Kribi.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="bg-brand-600 text-white px-10 py-5 rounded-full font-black uppercase tracking-widest text-xs hover:bg-brand-700 transition-all shadow-2xl hover:shadow-brand-200 flex items-center gap-3 active:scale-95 group"
                >
                  Démarrer un projet
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                  className="bg-brand-50 text-brand-900 px-10 py-5 rounded-full font-black uppercase tracking-widest text-xs hover:bg-brand-100 transition-all flex items-center gap-3 active:scale-95"
                >
                  <Phone className="w-4 h-4" />
                  Appeler
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border-[12px] border-white">
                <img
                  src="/images/image-03.webp"
                  alt="Kribi Construction"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating elements */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-12 -left-12 z-20 bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-brand-500 rounded-2xl flex items-center justify-center text-white">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-brand-400">Certifié</p>
                  <p className="text-lg font-bold text-brand-900 leading-none">Présence Terrain</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-12 -right-12 z-20 bg-brand-500 p-8 rounded-full shadow-2xl flex flex-col items-center justify-center text-white aspect-square"
              >
                <p className="text-4xl font-black">100%</p>
                <p className="text-[10px] font-black uppercase tracking-widest leading-none">Local</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative group"
            >
              <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border-8 border-brand-50 group-hover:border-brand-100 transition-colors duration-700">
                <img
                  src="/images/equipe.webp"
                  alt="Architecture Kribi"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              <div className="absolute -bottom-12 -right-12 bg-white p-12 rounded-[2.5rem] shadow-2xl hidden md:block max-w-xs space-y-4">
                <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <p className="text-2xl font-display font-black text-brand-950 leading-tight">Clarté & Accompagnement</p>
                <p className="text-brand-600 text-sm font-bold italic">"On ne bâtit pas sans fondations solides."</p>
              </div>
            </motion.div>
            
            <div className="space-y-12">
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <span className="w-12 h-[1px] bg-brand-500" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-500">Partenaire</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-display font-black text-brand-950 leading-[0.9] tracking-tighter">
                  Expertise locale<br />pour vos projets.
                </h2>
              </div>
              <div className="space-y-8 text-xl text-brand-950 leading-relaxed font-bold opacity-90">
                <p>
                  Un projet immobilier ou de construction demande de la confiance, de la clarté et un bon accompagnement.
                </p>
                <p>
                  Chez Ets MINSI-IMMOBILIER, nous aidons les particuliers, investisseurs et entreprises à avancer plus sereinement dans leurs projets liés au foncier, au bâtiment et aux matériaux de construction.
                </p>
                <p className="text-brand-600 font-black flex items-center gap-4 bg-brand-50 p-6 rounded-2xl border-l-8 border-brand-500">
                  <MapIcon className="w-8 h-8 text-brand-500" />
                  Kribi • Bossigui • Dombe & environs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-brand-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-[1px] bg-brand-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-500">Expertise</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black text-brand-900 leading-none">Nos domaines d’intervention</h2>
            </div>
            <p className="text-brand-600 max-w-sm text-sm font-medium leading-relaxed">
              Des solutions immobilières et BTP intégrées, pensées pour répondre aux exigences du terrain à Kribi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="group bg-white rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-brand-100 flex flex-col h-full"
              >
                <div className="p-10 flex flex-col flex-1">
                  <div className="mb-6 p-6 bg-brand-50 rounded-[2rem] w-fit group-hover:bg-brand-500 transition-all duration-500 transform group-hover:scale-110 group-hover:-rotate-3 translate-x-0 group-hover:translate-x-2">
                    {React.cloneElement(service.icon as React.ReactElement, { className: 'w-10 h-10 transition-colors duration-500 group-hover:text-white text-brand-600' })}
                  </div>
                  <h3 className="text-3xl font-display font-black text-brand-950 mb-4 leading-tight">{service.title}</h3>
                  <p className="text-brand-950 text-lg font-bold mb-8 leading-relaxed opacity-80">
                    {service.description}
                  </p>
                  
                  <div className="mt-auto pt-8 border-t border-brand-50">
                    <Link 
                      to="/contact" 
                      className="inline-flex items-center gap-3 text-sm font-black uppercase tracking-widest text-brand-600 hover:text-brand-500 transition-colors group/link"
                    >
                      En savoir plus
                      <ArrowRight className="w-5 h-5 transition-transform group-hover/link:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-brand-950 text-white overflow-hidden relative">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-600/20 rounded-full blur-[120px] -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-[1px] bg-brand-500" />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-500">Avantages</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-display font-black leading-none">Pourquoi nous?<br />L'expertise <span className="text-brand-500 italic">terrain</span>.</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                {[
                  {
                    title: "Présence locale",
                    desc: "Nous connaissons les réalités du terrain à Kribi et dans les zones environnantes.",
                    icon: <MapIcon className="w-8 h-8" />
                  },
                  {
                    title: "Accompagnement",
                    desc: "Nous intervenons sur plusieurs besoins : foncier, construction, chantier et matériaux.",
                    icon: <HomeIcon className="w-8 h-8" />
                  },
                  {
                    title: "Expérience",
                    desc: "Nos activités sont concrètes et visibles : chantiers, approvisionnement, travaux.",
                    icon: <HardHat className="w-8 h-8" />
                  },
                  {
                    title: "Réactivité",
                    desc: "Nous restons disponibles pour écouter votre besoin et vous proposer une orientation claire.",
                    icon: <MessageSquare className="w-8 h-8" />
                  }
                ].map((feature, idx) => (
                  <div key={idx} className="space-y-6 group">
                    <div className="w-16 h-16 bg-brand-900 border border-brand-800 rounded-3xl flex items-center justify-center group-hover:bg-brand-500 group-hover:border-brand-500 transition-all duration-500 group-hover:translate-x-2">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-bold text-white mb-2">{feature.title}</h3>
                      <p className="text-brand-400 text-sm leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-brand-900 rounded-[4rem] flex items-center justify-center p-12 relative overflow-hidden group">
                 <div className="absolute inset-0 bg-brand-800/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                 <div className="relative z-10 text-center space-y-8">
                    <p className="text-[120px] font-display font-black leading-none tracking-tighter text-brand-500">+10</p>
                    <p className="text-2xl font-display font-bold uppercase tracking-[0.2em]">Années d'expertise<br />à Kribi</p>
                    <div className="w-20 h-1 bg-white/20 mx-auto" />
                 </div>
                 {/* Decorative circles */}
                 <div className="absolute -bottom-20 -left-20 w-64 h-64 border border-white/5 rounded-full" />
                 <div className="absolute -top-20 -right-20 w-64 h-64 border border-white/5 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Realizations */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-3xl md:text-5xl font-display font-black text-brand-950">Nos interventions sur le terrain</h2>
              <p className="text-brand-950 text-lg font-semibold">Chaque projet est suivi avec sérieux, qu’il s’agisse d’un besoin foncier, d’une construction ou d’un approvisionnement en matériaux.</p>
            </div>
            <Link to="/contact" className="text-brand-600 font-black uppercase tracking-widest text-xs flex items-center gap-2 hover:gap-4 transition-all">
              Voir tout nos services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              "/images/image-02.webp",
              "/images/image-03.webp",
              "/images/equipe.webp",
              "/images/image-01.webp"
            ].map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className={`overflow-hidden rounded-2xl md:rounded-3xl shadow-lg relative group ${idx === 3 ? 'md:col-span-2 md:aspect-video' : 'aspect-square'}`}
              >
                <img
                  src={img}
                  alt={`Realization ${idx}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-brand-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 text-center">
                   <p className="text-white text-sm font-bold uppercase tracking-wider">Intervention Terrain</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "Achat ou recherche de terrain",
              "Construction de maisons",
              "Élévation de murs",
              "Travaux de fondation",
              "Livraison de sable et gravier",
              "Fourniture de parpaings",
              "Suivi de chantier"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-brand-50 p-4 rounded-xl">
                 <div className="w-1.5 h-1.5 bg-brand-500 rounded-full" />
                 <span className="text-sm font-bold text-brand-900">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 bg-brand-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-200/30 rounded-full blur-[150px] translate-x-1/3 -translate-y-1/3" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="w-12 h-[1px] bg-brand-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-500">Parcours</span>
              </div>
              <h2 className="text-5xl md:text-8xl font-display font-black text-brand-950 tracking-tighter leading-[0.85]">Comment<br />démarrer ?</h2>
            </div>
            <p className="text-brand-950 text-xl font-bold max-w-sm opacity-80 leading-relaxed italic border-l-4 border-brand-500 pl-6">
              "Un processus simple et transparent pour vous accompagner vers la concrétisation."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            {/* Connection lines for desktop */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-brand-200 -z-0" />
            
            {[
              {
                num: "1",
                title: "Contactez-nous",
                desc: "Vous nous expliquez votre besoin : terrain, construction, matériaux ou suivi de chantier."
              },
              {
                num: "2",
                title: "Analyse du projet",
                desc: "Nous regardons votre zone, votre budget, votre objectif et l’état d’avancement du projet."
              },
              {
                num: "3",
                title: "Proposition de solution",
                desc: "Nous vous orientons vers une solution adaptée à votre besoin réel."
              },
              {
                num: "4",
                title: "Accompagnement",
                desc: "Nous vous accompagnons dans les démarches, les travaux ou l’approvisionnement selon le projet."
              }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative z-10 text-center space-y-6"
              >
                <div className="w-24 h-24 bg-white border-4 border-brand-50 rounded-full flex items-center justify-center mx-auto shadow-xl group hover:border-brand-500 transition-colors">
                  <span className="text-3xl font-display font-black text-brand-950 transition-colors">{step.num}</span>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-display font-black text-brand-950">{step.title}</h3>
                  <p className="text-brand-950 text-sm font-bold leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-brand-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-brand-950/20" />
        <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-brand-400 rounded-full blur-[100px] opacity-30" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white space-y-16">
          <div className="space-y-8 max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-9xl font-display font-black leading-[0.85] tracking-tighter uppercase">Démarrons<br />ensemble</h2>
            <p className="text-2xl text-brand-100 font-bold opacity-80 max-w-2xl mx-auto">
              Contactez Ets MINSI-IMMOBILIER dès aujourd'hui pour expliquer votre besoin et recevoir une orientation claire.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
              className="bg-white text-brand-950 px-12 py-6 rounded-full font-black uppercase tracking-widest text-xs hover:shadow-2xl transition-all shadow-xl flex items-center gap-4 active:scale-95 transition-all"
            >
              <Phone className="w-5 h-5" />
              Appeler maintenant
            </a>
            <Link
              to="/contact"
              className="bg-brand-950 text-white px-12 py-6 rounded-full font-black uppercase tracking-widest text-xs hover:bg-brand-900 transition-all shadow-2xl flex items-center gap-4 active:scale-95 transition-all"
            >
              <FileText className="w-5 h-5" />
              Demander un devis
            </Link>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\+/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 text-white px-12 py-6 rounded-full font-black uppercase tracking-widest text-xs hover:bg-green-600 transition-all shadow-2xl flex items-center gap-4 active:scale-95 transition-all"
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
