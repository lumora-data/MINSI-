import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, MessageSquare, Facebook, Instagram, Linkedin } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../../constants';

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="text-2xl font-display font-extrabold tracking-tighter">
                MINSI-IMMOBILIER
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-brand-400 font-medium">
                Ets MINSI
              </span>
            </Link>
            <p className="text-brand-200 text-sm leading-relaxed max-w-xs">
              Votre partenaire local pour tous vos projets de terrain, construction et approvisionnement en matériaux à Kribi et ses environs.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-brand-900/50 rounded-full hover:bg-brand-800 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-brand-900/50 rounded-full hover:bg-brand-800 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-brand-900/50 rounded-full hover:bg-brand-800 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Liens Rapides</h3>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-brand-300 hover:text-white transition-colors text-sm font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Nos Services</h3>
            <ul className="space-y-4 text-brand-300 text-sm font-medium">
              <li>Recherche de terrains</li>
              <li>Construction & BTP</li>
              <li>Matériaux de chantier</li>
              <li>Suivi de chantier</li>
              <li>Conseil immobilier</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-400 shrink-0" />
                <span className="text-brand-300 text-sm">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-400 shrink-0" />
                <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`} className="text-brand-300 hover:text-white transition-colors text-sm">
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-brand-400 shrink-0" />
                <a href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\+/g, '')}`} className="text-brand-300 hover:text-white transition-colors text-sm">
                  Nous écrire sur WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-brand-500">
          <p>© {new Date().getFullYear()} Ets MINSI-IMMOBILIER. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-300">Mentions légales</a>
            <a href="#" className="hover:text-brand-300">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
