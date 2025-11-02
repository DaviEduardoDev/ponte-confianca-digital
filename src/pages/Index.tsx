import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import AuthForm from '@/components/AuthForm';
import Navigation from '@/components/Navigation';
import GuiaPIXSeguro from './GuiaPIXSeguro';
import CadernoDigital from './CadernoDigital';
import Dicionario from './Dicionario';

const Index = () => {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('seguranca');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthForm />;
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'seguranca':
        return <GuiaPIXSeguro />;
      case 'caderno':
        return <CadernoDigital />;
      case 'dicionario':
        return <Dicionario />;
      default:
        return <GuiaPIXSeguro />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="pb-8">
        {renderCurrentPage()}
      </main>
    </div>
  );
};

export default Index;
