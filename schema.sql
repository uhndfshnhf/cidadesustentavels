-- =========================================================================
-- SCRIPT DE CRIAÇÃO DAS TABELAS - CIDADE SUSTENTÁVEL
-- Copie e cole este script no SQL Editor do seu projeto no Supabase
-- =========================================================================

-- 1. TABELA DE OCORRÊNCIAS (REPORTS)
CREATE TABLE IF NOT EXISTS public.reports (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    urgency TEXT NOT NULL,
    location TEXT NOT NULL,
    lat DOUBLE PRECISION NOT NULL,
    lng DOUBLE PRECISION NOT NULL,
    description TEXT NOT NULL,
    image TEXT, -- Armazena a string Base64 da imagem
    author TEXT NOT NULL DEFAULT 'Anônimo',
    date TEXT NOT NULL,
    votes INTEGER DEFAULT 0,
    status TEXT DEFAULT 'pendente',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. TABELA DE EVENTOS COMUNITÁRIOS (EVENTS)
CREATE TABLE IF NOT EXISTS public.events (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    date TEXT NOT NULL, -- Ex: '15'
    month TEXT NOT NULL, -- Ex: 'Jun'
    tag TEXT NOT NULL, -- Ex: 'Áreas Verdes'
    time TEXT NOT NULL, -- Ex: '09:00 - 12:00'
    location TEXT NOT NULL,
    "desc" TEXT NOT NULL,
    volunteers INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. TABELA DE CLASSICAÇÃO / LEADERBOARD
CREATE TABLE IF NOT EXISTS public.leaderboard (
    id TEXT PRIMARY KEY, -- ID único do usuário gerado localmente
    name TEXT NOT NULL,
    score INTEGER DEFAULT 0 NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- =========================================================================
-- CONFIGURAÇÃO DE SEGURANÇA (RLS - ROW LEVEL SECURITY)
-- Permite leitura e escrita pública anônima para este projeto educacional
-- =========================================================================

ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leaderboard ENABLE ROW LEVEL SECURITY;

-- Políticas para Reports
DROP POLICY IF EXISTS "Permitir leitura pública de reports" ON public.reports;
CREATE POLICY "Permitir leitura pública de reports" ON public.reports FOR SELECT USING (true);

DROP POLICY IF EXISTS "Permitir inserção pública de reports" ON public.reports;
CREATE POLICY "Permitir inserção pública de reports" ON public.reports FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Permitir atualização pública de reports" ON public.reports;
CREATE POLICY "Permitir atualização pública de reports" ON public.reports FOR UPDATE USING (true);

-- Políticas para Events
DROP POLICY IF EXISTS "Permitir leitura pública de events" ON public.events;
CREATE POLICY "Permitir leitura pública de events" ON public.events FOR SELECT USING (true);

DROP POLICY IF EXISTS "Permitir inserção pública de events" ON public.events;
CREATE POLICY "Permitir inserção pública de events" ON public.events FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Permitir atualização pública de events" ON public.events;
CREATE POLICY "Permitir atualização pública de events" ON public.events FOR UPDATE USING (true);

-- Políticas para Leaderboard
DROP POLICY IF EXISTS "Permitir leitura pública de leaderboard" ON public.leaderboard;
CREATE POLICY "Permitir leitura pública de leaderboard" ON public.leaderboard FOR SELECT USING (true);

DROP POLICY IF EXISTS "Permitir inserção/atualização de leaderboard" ON public.leaderboard;
CREATE POLICY "Permitir inserção/atualização de leaderboard" ON public.leaderboard FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Permitir atualização pública de leaderboard" ON public.leaderboard;
CREATE POLICY "Permitir atualização pública de leaderboard" ON public.leaderboard FOR UPDATE USING (true);

-- =========================================================================
-- POPULAR COM DADOS INICIAIS (SEED DATA)
-- =========================================================================

-- Inserir ocorrências padrão (apenas se a tabela estiver vazia)
INSERT INTO public.reports (id, title, category, urgency, location, lat, lng, description, image, author, date, votes, status)
VALUES 
(
    'rep-1',
    'Descarte irregular de pneus e entulho',
    'descarte',
    'alto',
    'Rua Brigadeiro Franco, 1250 - Centro',
    -25.4360,
    -49.2800,
    'Vários pneus de caminhão jogados no terreno baldio ao lado do mercado. Acúmulo de água parada gera risco de dengue.',
    'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=400&q=80',
    'Ana Souza',
    '10/06/2026',
    24,
    'pendente'
),
(
    'rep-2',
    'Calçada danificada e sem rampa de acesso',
    'acessibilidade',
    'medio',
    'Av. João Gualberto, 520 - Alto da Glória',
    -25.4190,
    -49.2640,
    'A calçada em frente ao ponto de ônibus está quebrada e não há rampa de acessibilidade para cadeirantes na travessia.',
    NULL,
    'Roberto Alencar',
    '08/06/2026',
    15,
    'analise'
),
(
    'rep-3',
    'Poste de luz apagado na praça do bairro',
    'iluminacao',
    'baixo',
    'Praça da Ucrânia - Bigorrilho',
    -25.4325,
    -49.2930,
    'Dois refletores do playground central estão apagados há uma semana, deixando a praça escura e insegura à noite.',
    NULL,
    'Mariana Lima',
    '05/06/2026',
    8,
    'resolvido'
)
ON CONFLICT (id) DO NOTHING;

-- Inserir eventos padrão (apenas se a tabela estiver vazia)
INSERT INTO public.events (id, title, date, month, tag, time, location, "desc", volunteers)
VALUES
(
    'ev-1',
    'Mutirão de Plantio Urbano',
    '15',
    'Jun',
    'Áreas Verdes',
    '09:00 - 12:00',
    'Parque Barigui - Encontro no portal principal',
    'Vamos plantar mais de 100 mudas de árvores nativas da Mata Atlântica para expandir a área de sombra e captação de carbono.',
    42
),
(
    'ev-2',
    'Limpeza Coletiva da Orla do Rio',
    '21',
    'Jun',
    'Saneamento',
    '08:30 - 11:30',
    'Rio Belém - Trecho Prado Velho',
    'Retirada de resíduos plásticos e materiais flutuantes no leito do rio. Sacos de lixo e luvas serão fornecidos.',
    18
),
(
    'ev-3',
    'Oficina de Compostagem Doméstica',
    '28',
    'Jun',
    'Educação',
    '14:00 - 16:30',
    'Horta Comunitária do Cajuru',
    'Aprenda a transformar seus resíduos orgânicos de cozinha em adubo de alta qualidade utilizando minhocários simples.',
    25
)
ON CONFLICT (id) DO NOTHING;

-- Inserir pontuações padrão de mock no leaderboard
INSERT INTO public.leaderboard (id, name, score)
VALUES
('mock-1', 'Marcos Silva', 480),
('mock-2', 'Julia Costa', 350),
('mock-3', 'Felipe Santos', 290),
('mock-5', 'Camila Oliveira', 80)
ON CONFLICT (id) DO NOTHING;
