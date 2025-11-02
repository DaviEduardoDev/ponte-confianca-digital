import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Shield, BookOpen, HelpCircle, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange }) => {
  const { user, signOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { id: 'seguranca', label: 'Segurança', icon: Shield },
    { id: 'caderno', label: 'Meu Caderno', icon: BookOpen },
    { id: 'dicionario', label: 'Dicionário', icon: HelpCircle },
  ];

  return (
    <>
      {/* Header fixo */}
      <header className="bg-white border-b-2 border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-green-600 p-2 rounded-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900 hidden sm:block">
                Ponte de Confiança
              </h1>
            </div>

            {/* Menu Desktop */}
            <nav className="hidden md:flex items-center space-x-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant={currentPage === item.id ? "default" : "ghost"}
                    onClick={() => onPageChange(item.id)}
                    className="touch-target text-lg font-medium"
                  >
                    <Icon className="h-5 w-5 mr-2" />
                    {item.label}
                  </Button>
                );
              })}
              
              {user && (
                <Button
                  variant="outline"
                  onClick={signOut}
                  className="touch-target text-lg font-medium ml-4"
                >
                  <LogOut className="h-5 w-5 mr-2" />
                  Sair
                </Button>
              )}
            </nav>

            {/* Menu Mobile */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="touch-target"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </div>
          </div>

          {/* Menu Mobile Expandido */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
              <nav className="space-y-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Button
                      key={item.id}
                      variant={currentPage === item.id ? "default" : "ghost"}
                      onClick={() => {
                        onPageChange(item.id);
                        setIsMenuOpen(false);
                      }}
                      className="w-full justify-start touch-target text-lg font-medium"
                    >
                      <Icon className="h-5 w-5 mr-3" />
                      {item.label}
                    </Button>
                  );
                })}
                
                {user && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      signOut();
                      setIsMenuOpen(false);
                    }}
                    className="w-full justify-start touch-target text-lg font-medium mt-4"
                  >
                    <LogOut className="h-5 w-5 mr-3" />
                    Sair
                  </Button>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Navigation;