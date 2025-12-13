import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MenuIcon, CloseIcon } from '../icons';

interface NavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

interface NavBarProps {
  logo?: React.ReactNode;
  items?: NavItem[];
  actions?: React.ReactNode;
  className?: string;
}

export const NavBar: React.FC<NavBarProps> = ({
  logo,
  items = [],
  actions,
  className = '',
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsMobileMenuOpen(false);
    
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      // Scroll to top for route changes
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }
  };
  
  return (
    <>
      <div className="sticky top-0 left-0 right-0 z-50">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/95 via-neutral-900/80 to-transparent backdrop-blur-md pointer-events-none" />
        <nav
          className={`relative transition-all duration-300 ${
            isScrolled 
              ? 'py-4 shadow-xl' 
              : 'py-6'
          } ${className}`}
        >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              {logo || (
                <span className="text-2xl font-display font-bold text-gradient">
                  Logo
                </span>
              )}
            </div>
            
            {/* Desktop Navigation - moved to the right */}
            <div className="hidden md:flex items-center space-x-1 ml-auto mr-4">
              {items.map((item, index) => (
                <Link
                  key={index}
                  to={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-secondary hover:text-text hover:bg-white/10 rounded-lg transition-all duration-200"
                >
                  {item.icon}
                  {item.label}
                </Link>
              ))}
            </div>
            
            {/* Actions */}
            <div className="hidden md:flex items-center gap-3">
              {actions}
            </div>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-text hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="absolute top-20 right-4 left-4 bg-neutral-900 rounded-2xl p-6 shadow-2xl animate-scale-in">
            <div className="flex flex-col space-y-2">
              {items.map((item, index) => (
                <Link
                  key={index}
                  to={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="flex items-center gap-3 px-4 py-3 text-base font-medium text-text-secondary hover:text-text hover:bg-white/10 rounded-lg transition-all duration-200"
                >
                  {item.icon}
                  {item.label}
                </Link>
              ))}
              {actions && (
                <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
                  {actions}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      </div>
    </>
  );
};
