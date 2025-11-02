import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { Shield, Users } from 'lucide-react';

const AuthForm: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (isLogin) {
      await signIn(email, password);
    } else {
      await signUp(email, password);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo e Título */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-green-600 p-4 rounded-full">
              <Shield className="h-12 w-12 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Ponte de Confiança Digital
            </h1>
            <p className="text-lg text-gray-600 mt-2">
              Proteção e organização para toda a família
            </p>
          </div>
        </div>

        {/* Formulário de Autenticação */}
        <Card className="card-accessible">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">
              {isLogin ? 'Entrar na sua conta' : 'Criar nova conta'}
            </CardTitle>
            <CardDescription className="text-lg">
              {isLogin 
                ? 'Digite seus dados para acessar o caderno digital'
                : 'Cadastre-se para começar a usar o aplicativo'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-lg font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="text-lg p-4 h-14"
                  placeholder="seu@email.com"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-lg font-medium">
                  Senha
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="text-lg p-4 h-14"
                  placeholder="Digite sua senha"
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full btn-large bg-green-600 hover:bg-green-700 text-white"
              >
                {loading ? 'Aguarde...' : (isLogin ? 'Entrar' : 'Cadastrar')}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-lg text-green-600 hover:text-green-700 font-medium"
              >
                {isLogin 
                  ? 'Não tem conta? Cadastre-se aqui'
                  : 'Já tem conta? Entre aqui'
                }
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Informação sobre o app */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-3">
              <Users className="h-6 w-6 text-blue-600" />
              <h3 className="text-lg font-semibold text-blue-900">
                Para toda a família
              </h3>
            </div>
            <p className="text-blue-800">
              Criado para ajudar filhos adultos a ensinar seus pais sobre 
              segurança digital e organização financeira.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AuthForm;