-- Criar tabela para contas mensais dos usuários
CREATE TABLE IF NOT EXISTS public.contas_mensais_2025_11_02_15_12 (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    nome_da_conta TEXT NOT NULL,
    pago BOOLEAN DEFAULT false NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar RLS (Row Level Security)
ALTER TABLE public.contas_mensais_2025_11_02_15_12 ENABLE ROW LEVEL SECURITY;

-- Política para usuários verem apenas suas próprias contas
CREATE POLICY "Usuários podem ver suas próprias contas" ON public.contas_mensais_2025_11_02_15_12
    FOR SELECT USING (auth.uid() = user_id);

-- Política para usuários inserirem suas próprias contas
CREATE POLICY "Usuários podem inserir suas próprias contas" ON public.contas_mensais_2025_11_02_15_12
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Política para usuários atualizarem suas próprias contas
CREATE POLICY "Usuários podem atualizar suas próprias contas" ON public.contas_mensais_2025_11_02_15_12
    FOR UPDATE USING (auth.uid() = user_id);

-- Política para usuários deletarem suas próprias contas
CREATE POLICY "Usuários podem deletar suas próprias contas" ON public.contas_mensais_2025_11_02_15_12
    FOR DELETE USING (auth.uid() = user_id);

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger para atualizar updated_at
CREATE TRIGGER update_contas_mensais_updated_at 
    BEFORE UPDATE ON public.contas_mensais_2025_11_02_15_12
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();