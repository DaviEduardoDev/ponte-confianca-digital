import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Plus, Trash2, BookOpen, CheckCircle } from 'lucide-react';

interface Conta {
  id: string;
  nome_da_conta: string;
  pago: boolean;
}

const CadernoDigital: React.FC = () => {
  const [contas, setContas] = useState<Conta[]>([]);
  const [novaConta, setNovaConta] = useState('');
  const [loading, setLoading] = useState(true);
  const [adicionando, setAdicionando] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  // Carregar contas do usuário
  useEffect(() => {
    if (user) {
      carregarContas();
    }
  }, [user]);

  const carregarContas = async () => {
    try {
      const { data, error } = await supabase
        .from('contas_mensais_2025_11_02_15_12')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: true });

      if (error) throw error;
      setContas(data || []);
    } catch (error: any) {
      toast({
        title: "Erro ao carregar contas",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const adicionarConta = async () => {
    if (!novaConta.trim()) return;

    setAdicionando(true);
    try {
      const { data, error } = await supabase
        .from('contas_mensais_2025_11_02_15_12')
        .insert([
          {
            user_id: user?.id,
            nome_da_conta: novaConta.trim(),
            pago: false
          }
        ])
        .select()
        .single();

      if (error) throw error;

      setContas([...contas, data]);
      setNovaConta('');
      
      toast({
        title: "Conta adicionada!",
        description: `"${novaConta}" foi adicionada ao seu caderno.`,
      });
    } catch (error: any) {
      toast({
        title: "Erro ao adicionar conta",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setAdicionando(false);
    }
  };

  const alterarStatusConta = async (id: string, pago: boolean) => {
    try {
      const { error } = await supabase
        .from('contas_mensais_2025_11_02_15_12')
        .update({ pago })
        .eq('id', id);

      if (error) throw error;

      setContas(contas.map(conta => 
        conta.id === id ? { ...conta, pago } : conta
      ));

      const conta = contas.find(c => c.id === id);
      toast({
        title: pago ? "Conta marcada como paga!" : "Conta desmarcada",
        description: `"${conta?.nome_da_conta}" foi ${pago ? 'marcada como paga' : 'desmarcada'}.`,
      });
    } catch (error: any) {
      toast({
        title: "Erro ao atualizar conta",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const removerConta = async (id: string) => {
    const conta = contas.find(c => c.id === id);
    
    try {
      const { error } = await supabase
        .from('contas_mensais_2025_11_02_15_12')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setContas(contas.filter(conta => conta.id !== id));
      
      toast({
        title: "Conta removida!",
        description: `"${conta?.nome_da_conta}" foi removida do seu caderno.`,
      });
    } catch (error: any) {
      toast({
        title: "Erro ao remover conta",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">Carregando seu caderno...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Título Principal */}
      <div className="text-center space-y-4 mb-8">
        <div className="flex justify-center">
          <div className="bg-blue-100 p-4 rounded-full">
            <BookOpen className="h-12 w-12 text-blue-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900">
          Meu Caderno de Contas
        </h1>
        <p className="text-xl text-gray-600">
          Organize suas contas mensais de forma simples
        </p>
      </div>

      {/* Formulário para adicionar nova conta */}
      <Card className="card-accessible bg-green-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-3 text-green-800">
            <Plus className="h-6 w-6" />
            <span className="text-2xl">Adicionar Nova Conta</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              value={novaConta}
              onChange={(e) => setNovaConta(e.target.value)}
              placeholder="Ex: Conta de Luz, Água, Internet..."
              className="text-lg p-4 h-14 flex-1"
              onKeyPress={(e) => e.key === 'Enter' && adicionarConta()}
            />
            <Button
              onClick={adicionarConta}
              disabled={!novaConta.trim() || adicionando}
              className="btn-large bg-green-600 hover:bg-green-700 text-white min-w-[140px]"
            >
              <Plus className="h-5 w-5 mr-2" />
              {adicionando ? 'Adicionando...' : 'Adicionar'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Contas */}
      {contas.length === 0 ? (
        <Card className="card-accessible">
          <CardContent className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-600 mb-2">
              Nenhuma conta cadastrada
            </h3>
            <p className="text-lg text-gray-500">
              Adicione sua primeira conta usando o formulário acima.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Suas Contas ({contas.length})
          </h2>
          
          {contas.map((conta) => (
            <Card 
              key={conta.id} 
              className={`card-accessible transition-all ${
                conta.pago 
                  ? 'bg-green-50 border-green-200 opacity-75' 
                  : 'bg-white border-gray-200'
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    <Checkbox
                      checked={conta.pago}
                      onCheckedChange={(checked) => 
                        alterarStatusConta(conta.id, checked as boolean)
                      }
                      className="h-6 w-6"
                    />
                    <div className="flex-1">
                      <p className={`text-xl font-medium ${
                        conta.pago 
                          ? 'text-green-700 line-through' 
                          : 'text-gray-900'
                      }`}>
                        {conta.nome_da_conta}
                      </p>
                      {conta.pago && (
                        <div className="flex items-center space-x-2 mt-1">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm text-green-600 font-medium">
                            Pago
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removerConta(conta.id)}
                    className="touch-target text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Resumo */}
      {contas.length > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-blue-900 mb-2">
                Resumo do Mês
              </h3>
              <div className="flex justify-center space-x-8">
                <div>
                  <p className="text-2xl font-bold text-blue-600">
                    {contas.filter(c => c.pago).length}
                  </p>
                  <p className="text-blue-800">Pagas</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-600">
                    {contas.filter(c => !c.pago).length}
                  </p>
                  <p className="text-orange-800">Pendentes</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CadernoDigital;