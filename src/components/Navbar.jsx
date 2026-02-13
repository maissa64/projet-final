import { Link } from "react-router-dom";
import { Building2, Menu, X, LogOut, User } from "lucide-react";
import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);

  const navLinks = [
    { name: "Accueil", href: "/", isHome: true },
    { name: "Services", href: "/#services" },
    { name: "Carte", href: "/#map" },
    { name: "Propriétés", href: "/#about" },
    { name: "Contact", href: "/#contact" },
  ];

  const handleHomeClick = (e) => {
    e.preventDefault();
    window.location.href = '/';
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <nav className="header">
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" onClick={handleHomeClick}>
            <Building2 className="w-8 h-8 text-primary" />
            <span className="text-2xl font-heading font-bold text-foreground">
              Prestige<span className="text-primary">Immo</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={link.isHome ? handleHomeClick : undefined}
                className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                {user.role === "admin" ? (
                  <Link to="/admin" className="text-muted-foreground hover:text-foreground transition-colors">
                    Admin
                  </Link>
                ) : null}
                <div className="flex items-center gap-2 text-muted-foreground">
                  <User className="w-5 h-5" />
                  <span className="font-medium">{user.name}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link to="/register" className="text-muted-foreground hover:text-foreground transition-colors">
                  Inscription
                </Link>
                <Link to="/login" className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-90 transition font-medium">
                  Connexion
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium py-2"
                  onClick={(e) => {
                    if (link.isHome) {
                      handleHomeClick(e);
                    }
                    setIsOpen(false);
                  }}
                >
                  {link.name}
                </a>
              ))}
              {user ? (
                <>
                  {user.role === "admin" ? (
                    <Link
                      to="/admin"
                      className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium py-2"
                      onClick={() => setIsOpen(false)}
                    >
                      Admin
                    </Link>
                  ) : null}
                  <div className="flex items-center gap-2 text-muted-foreground py-2">
                    <User className="w-5 h-5" />
                    <span className="font-medium">{user.name}</span>
                  </div>
                  <button 
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition font-medium"
                  >
                    <LogOut className="w-4 h-4" />
                    Déconnexion
                  </button>
                </>
              ) : (
                <Link 
                  to="/login" 
                  className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-90 transition font-medium mt-4"
                  onClick={() => setIsOpen(false)}
                >
                  Connexion
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}