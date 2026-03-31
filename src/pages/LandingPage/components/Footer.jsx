import { Briefcase } from "lucide-react";
import logo_arsat from "../../../assets/logo_arsat.png";

const Footer = () => {
  return (
    <footer className="relative bg-gray-50 text-gray-500 overflow-hidden">
      <div className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Main content footer */}
          <div className="text-center space-y-8">
            {/* Logo/Brand */}
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-2 mb-6">
                <div className="flex items-center space-x-3">
                  <img src={logo_arsat} className="w-32" alt="" />
                </div>
              </div>
              <p className={`text-sm text-gray-600 max-w-md mx-auto`}>
                Connecter les acteurs du secteur pétrolier à des standards
                d’excellence et d’innovation. La performance du secteur est
                notre mission.
              </p>
            </div>
            {/* Copyright */}
            <div className="space-y-2">
              <p className="text-sm text-gray-600">
                &copy; {new Date().getFullYear()} Time To Program
              </p>
              <p className="text-xs text-gray-500">Made with SOMULCI sarl.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
