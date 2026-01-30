
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-20 relative">
      <div className="absolute top-0 left-0 w-full h-1.5 flex">
        <div className="flex-1 h-full bg-[#273f91]"></div>
        <div className="flex-1 h-full bg-[#39aa43]"></div>
        <div className="flex-1 h-full bg-[#e4002b]"></div>
        <div className="flex-1 h-full bg-[#e1d121]"></div>
      </div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-8">
              <div className="w-10 h-10 bg-[#273f91] rounded-lg flex items-center justify-center text-white font-bold text-xl relative">
                E
                <div className="absolute top-0 right-0 w-2 h-2 bg-[#e4002b] rounded-full translate-x-1 -translate-y-1"></div>
              </div>
              <span className="text-2xl font-sora font-bold text-white">EBHI</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Entrepreneur Business Hub International accompagne les entrepreneurs et entreprises dans leur développement grâce à des services d’externalisation.
            </p>
          </div>

          <div>
            <h5 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Liens rapides</h5>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-[#39aa43] transition-colors">À propos de nous</a></li>
              <li><a href="#" className="hover:text-[#39aa43] transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-[#39aa43] transition-colors">Politique de cookies</a></li>
              <li><a href="#" className="hover:text-[#39aa43] transition-colors">CGU</a></li>
              <li><a href="#" className="hover:text-[#39aa43] transition-colors">Mentions légales</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Nos Services</h5>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-[#39aa43] transition-colors">Efficacité</a></li>
              <li><a href="#" className="hover:text-[#39aa43] transition-colors">Business structuré</a></li>
              <li><a href="#" className="hover:text-[#39aa43] transition-colors">Hub de talents</a></li>
              <li><a href="#" className="hover:text-[#39aa43] transition-colors">Innovation</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Nous trouver</h5>
            <p className="text-sm text-slate-400 mb-4 italic leading-relaxed">
              Marrakech: Avenue du 11 Janvier<br/>
              Phone: +33 1 84 60 38 50<br/>
              Email: contact@ebhi.fr
            </p>
            <div className="flex space-x-4 mt-6">
              <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-[#273f91] transition-colors cursor-pointer">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© 2024 EBHI - Entrepreneur Business Hub International. Engineering for Life.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white">Confidentialité</a>
            <a href="#" className="hover:text-white">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
