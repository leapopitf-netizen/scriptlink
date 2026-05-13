import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] border-t border-[#222] py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Créateur Info */}
          <div className="text-center md:text-left">
            <p className="text-white font-semibold mb-2">
              Créé par <span className="text-[#7B2EFF]">Hamoudi Yanis</span>
            </p>
            <p className="text-[#AAAAAA] text-sm">
              Développeur Full Stack & Designer
            </p>
          </div>

          {/* Réseaux Sociaux */}
          <div className="flex items-center gap-4">

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#161616] flex items-center justify-center text-white hover:bg-[#7B2EFF] hover:scale-110 transition-all duration-300"
            >
              <Github className="w-5 h-5" />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#161616] flex items-center justify-center text-white hover:bg-[#00BFFF] hover:scale-110 transition-all duration-300"
            >
              <Linkedin className="w-5 h-5" />
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#161616] flex items-center justify-center text-white hover:bg-[#7B2EFF] hover:scale-110 transition-all duration-300"
            >
              <Twitter className="w-5 h-5" />
            </a>

            <a
              href="mailto:hamoudiy201@gmail.com"
              className="w-10 h-10 rounded-full bg-[#161616] flex items-center justify-center text-white hover:bg-[#00BFFF] hover:scale-110 transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
            </a>

          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-[#AAAAAA] text-sm">
              © 2026 ScriptLink. Tous droits réservés.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}