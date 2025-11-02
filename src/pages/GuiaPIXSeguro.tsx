import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Phone, Shield, Users } from 'lucide-react';

const GuiaPIXSeguro: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Título Principal */}
      <div className="text-center space-y-4 mb-8">
        <div className="flex justify-center">
          <div className="bg-red-100 p-4 rounded-full">
            <AlertTriangle className="h-12 w-12 text-red-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900">
          Como se Proteger de Golpes
        </h1>
        <p className="text-xl text-gray-600">
          Regras de ouro para sua segurança digital
        </p>
      </div>

      {/* Card 1 - ALERTA */}
      <Card className="card-accessible bg-red-50 border-red-200 border-2">
        <CardHeader>
          <CardTitle className="flex items-center space-x-3 text-red-800">
            <AlertTriangle className="h-8 w-8" />
            <span className="text-2xl">⚠️ ALERTA IMPORTANTE</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xl text-red-900 font-semibold leading-relaxed">
            Bancos NUNCA ligam pedindo sua senha ou para você fazer um PIX.
          </p>
          <p className="text-lg text-red-800 mt-4">
            Se alguém ligar dizendo ser do banco e pedir dinheiro ou dados pessoais, 
            é GOLPE! Não acredite.
          </p>
        </CardContent>
      </Card>

      {/* Card 2 - AÇÃO */}
      <Card className="card-accessible bg-orange-50 border-orange-200 border-2">
        <CardHeader>
          <CardTitle className="flex items-center space-x-3 text-orange-800">
            <Phone className="h-8 w-8" />
            <span className="text-2xl">📞 O QUE FAZER</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xl text-orange-900 font-semibold leading-relaxed">
            Se alguém ligar dizendo ser do banco e pedir dinheiro: DESLIGUE.
          </p>
          <div className="mt-4 space-y-3">
            <p className="text-lg text-orange-800">
              ✅ Desligue o telefone imediatamente
            </p>
            <p className="text-lg text-orange-800">
              ✅ Não forneça nenhuma informação
            </p>
            <p className="text-lg text-orange-800">
              ✅ Não faça nenhum PIX ou transferência
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Card 3 - DICA */}
      <Card className="card-accessible bg-blue-50 border-blue-200 border-2">
        <CardHeader>
          <CardTitle className="flex items-center space-x-3 text-blue-800">
            <Users className="h-8 w-8" />
            <span className="text-2xl">👨‍👩‍👧‍👦 APOIO DA FAMÍLIA</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xl text-blue-900 font-semibold leading-relaxed">
            Na dúvida, fale com seus filhos (Aglisnandia ou Henrique) antes de fazer qualquer coisa.
          </p>
          <p className="text-lg text-blue-800 mt-4">
            Eles estão sempre prontos para ajudar e esclarecer suas dúvidas sobre segurança digital.
          </p>
        </CardContent>
      </Card>

      {/* Card 4 - PROTEÇÃO EXTRA */}
      <Card className="card-accessible bg-green-50 border-green-200 border-2">
        <CardHeader>
          <CardTitle className="flex items-center space-x-3 text-green-800">
            <Shield className="h-8 w-8" />
            <span className="text-2xl">🛡️ DICAS EXTRAS DE SEGURANÇA</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">
                PIX Seguro:
              </h3>
              <ul className="space-y-2 text-lg text-green-800">
                <li>• Só faça PIX para pessoas que você conhece</li>
                <li>• Sempre confira o nome da pessoa antes de enviar</li>
                <li>• Desconfie de "promoções" ou "prêmios" por PIX</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">
                Senhas e Dados:
              </h3>
              <ul className="space-y-2 text-lg text-green-800">
                <li>• Nunca compartilhe senhas por telefone</li>
                <li>• Não digite senhas em links recebidos por WhatsApp</li>
                <li>• Use sempre o aplicativo oficial do seu banco</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rodapé com contato de emergência */}
      <Card className="bg-gray-50 border-gray-200">
        <CardContent className="p-6 text-center">
          <p className="text-lg text-gray-700">
            <strong>Em caso de dúvida, sempre procure ajuda!</strong>
          </p>
          <p className="text-base text-gray-600 mt-2">
            Seus filhos estão aqui para ajudar você a navegar com segurança no mundo digital.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default GuiaPIXSeguro;