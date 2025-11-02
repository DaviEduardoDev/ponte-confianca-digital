import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HelpCircle, Smartphone, CreditCard, Wifi, Users } from 'lucide-react';

const Dicionario: React.FC = () => {
  const termos = [
    {
      termo: "PIX",
      definicao: "É como uma transferência de dinheiro, só que mais rápida e funciona a qualquer hora.",
      detalhes: "O PIX permite enviar e receber dinheiro instantaneamente, 24 horas por dia, todos os dias da semana. É gratuito para pessoas físicas.",
      icon: CreditCard,
      cor: "blue"
    },
    {
      termo: "QR Code",
      definicao: "É aquele 'quadradinho' que você aponta a câmera para fazer um pagamento.",
      detalhes: "O QR Code é como um código de barras moderno. Você aponta a câmera do celular para ele e as informações aparecem automaticamente.",
      icon: Smartphone,
      cor: "green"
    },
    {
      termo: "App do Banco",
      definicao: "É o programa do banco no seu celular, como se fosse a agência na sua mão.",
      detalhes: "Com o aplicativo do banco, você pode ver seu saldo, fazer transferências e pagar contas sem sair de casa.",
      icon: Smartphone,
      cor: "purple"
    },
    {
      termo: "Senha",
      definicao: "É sua chave secreta para entrar no aplicativo do banco.",
      detalhes: "Nunca compartilhe sua senha com ninguém. O banco nunca vai pedir sua senha por telefone ou WhatsApp.",
      icon: HelpCircle,
      cor: "red"
    },
    {
      termo: "Wi-Fi",
      definicao: "É a internet sem fio que conecta seu celular à rede.",
      detalhes: "Evite fazer operações bancárias em Wi-Fi público (de shopping, restaurante). Use sempre sua internet de casa ou do celular.",
      icon: Wifi,
      cor: "orange"
    },
    {
      termo: "Golpe",
      definicao: "É quando alguém tenta enganar você para roubar seu dinheiro ou dados.",
      detalhes: "Golpistas podem ligar se passando pelo banco, enviar mensagens falsas ou criar sites falsos. Sempre desconfie!",
      icon: HelpCircle,
      cor: "red"
    }
  ];

  const getCoresByTipo = (cor: string) => {
    const cores = {
      blue: "bg-blue-50 border-blue-200 text-blue-800",
      green: "bg-green-50 border-green-200 text-green-800",
      purple: "bg-purple-50 border-purple-200 text-purple-800",
      red: "bg-red-50 border-red-200 text-red-800",
      orange: "bg-orange-50 border-orange-200 text-orange-800"
    };
    return cores[cor as keyof typeof cores] || cores.blue;
  };

  const getIconColor = (cor: string) => {
    const cores = {
      blue: "text-blue-600",
      green: "text-green-600",
      purple: "text-purple-600",
      red: "text-red-600",
      orange: "text-orange-600"
    };
    return cores[cor as keyof typeof cores] || cores.blue;
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Título Principal */}
      <div className="text-center space-y-4 mb-8">
        <div className="flex justify-center">
          <div className="bg-purple-100 p-4 rounded-full">
            <HelpCircle className="h-12 w-12 text-purple-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900">
          Dicionário Rápido
        </h1>
        <p className="text-xl text-gray-600">
          Para apoio da família - Aglisnandia e Henrique
        </p>
      </div>

      {/* Informação sobre o objetivo */}
      <Card className="card-accessible bg-yellow-50 border-yellow-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-3 text-yellow-800">
            <Users className="h-6 w-6" />
            <span className="text-2xl">💡 Como usar este dicionário</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-yellow-900 leading-relaxed">
            Esta página é para <strong>Aglisnandia e Henrique</strong> usarem para explicar 
            os termos tecnológicos aos pais de forma simples e clara. Use as definições 
            abaixo para ensinar com paciência e carinho.
          </p>
        </CardContent>
      </Card>

      {/* Lista de Termos */}
      <div className="space-y-6">
        {termos.map((item, index) => {
          const Icon = item.icon;
          return (
            <Card 
              key={index} 
              className={`card-accessible ${getCoresByTipo(item.cor)}`}
            >
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <Icon className={`h-8 w-8 ${getIconColor(item.cor)}`} />
                  <span className="text-2xl font-bold">
                    {item.termo}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Definição Simples */}
                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    📝 Explicação Simples:
                  </h3>
                  <p className="text-xl font-medium leading-relaxed">
                    "{item.definicao}"
                  </p>
                </div>

                {/* Detalhes Adicionais */}
                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    ℹ️ Mais Detalhes:
                  </h3>
                  <p className="text-lg leading-relaxed">
                    {item.detalhes}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Dicas para os Filhos */}
      <Card className="card-accessible bg-indigo-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-3 text-indigo-800">
            <Users className="h-6 w-6" />
            <span className="text-2xl">👨‍👩‍👧‍👦 Dicas para Ensinar</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-indigo-900 mb-2">
                Como explicar melhor:
              </h3>
              <ul className="space-y-2 text-lg text-indigo-800">
                <li>• <strong>Tenha paciência:</strong> Repita quantas vezes for necessário</li>
                <li>• <strong>Use comparações:</strong> Compare com coisas que eles já conhecem</li>
                <li>• <strong>Mostre na prática:</strong> Demonstre no celular deles</li>
                <li>• <strong>Vá devagar:</strong> Ensine um conceito por vez</li>
                <li>• <strong>Elogie o progresso:</strong> Celebre cada pequena conquista</li>
              </ul>
            </div>
            
            <div className="mt-6 p-4 bg-indigo-100 rounded-lg">
              <p className="text-lg text-indigo-900 font-medium">
                <strong>Lembre-se:</strong> O objetivo é dar confiança e autonomia para que 
                eles se sintam seguros no mundo digital. Cada pessoa aprende no seu próprio ritmo.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rodapé */}
      <Card className="bg-gray-50 border-gray-200">
        <CardContent className="p-6 text-center">
          <p className="text-lg text-gray-700">
            <strong>Educação digital é um ato de amor e cuidado familiar.</strong>
          </p>
          <p className="text-base text-gray-600 mt-2">
            Juntos, construímos uma ponte de confiança para a segurança digital.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dicionario;