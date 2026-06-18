# Cidade Sustentável 🌿🏙️

Uma plataforma web interativa, moderna e responsiva alinhada à **ODS 11 da ONU (Cidades e Comunidades Sustentáveis)**. O objetivo deste projeto é engajar a população local, promovendo a cidadania ativa por meio da tecnologia, educação, transparência de dados e gamificação.

## 🚀 Principais Funcionalidades

1. **Apresentação ODS 11 (Início)**:
   - Apresentação completa e visual da ODS 11 e suas metas específicas (moradia digna, transporte sustentável, redução de impacto ambiental, áreas verdes inclusivas).
   
2. **Mapa Interativo Urbano**:
   - Desenvolvido com a biblioteca **Leaflet.js** e dados geográficos reais.
   - Filtros de camadas para visualizar ciclovias, pontos de coleta seletiva (PEVs), parques, postos de recarga de veículos elétricos e denúncias de cidadãos.
   - **Interatividade Total**: Clique em qualquer local do mapa para obter as coordenadas e iniciar o registro de um problema ou sugestão.

3. **Sistema de Denúncias e Sugestões**:
   - Permite reportar problemas urbanos (descarte irregular de lixo, falta de acessibilidade, iluminação ineficiente ou áreas verdes degradadas).
   - Suporte para upload de imagens (visualizadas na hora e salvas localmente).
   - Feed de registros recentes com votação de apoio comunitário e status de progresso ("Registrado", "Em Análise", "Resolvido").

4. **Educação Ambiental Interativa**:
   - Guias visuais sobre as cores da coleta seletiva e fluxo correto de reciclagem.
   - Infográficos dinâmicos comparando emissões de CO₂ de modais de transporte.
   - Dicas rápidas sobre economia de água, luz e energia em casa.
   - **Vídeos Educativos com Simulador de Aprendizado**: Assista a vídeos (simulador de reprodução) e receba recompensas em XP/Pontos após a conclusão.

5. **Calculadora de Impacto Ambiental (Pegada de Carbono)**:
   - Questionário dinâmico dividido em 4 etapas: Transporte, Energia, Alimentação e Resíduos domésticos.
   - Resultados numéricos instantâneos em toneladas de CO₂ equivalente ao ano.
   - Gráfico comparativo em relação à média nacional brasileira.
   - Recomendações personalizadas geradas com base nas maiores fontes de emissão do usuário.

6. **Painel de Indicadores com Simulação**:
   - Gráficos integrados com **Chart.js** exibindo a Qualidade do Ar (IQA), Área Verde per capita (m²/hab), Porcentagem de Reciclagem e Uso de Modais Sustentáveis.
   - **Simulador de Ação Urbanística**: Mova controles deslizantes para expandir ciclovias, plantar árvores ou otimizar a coleta e veja os gráficos se atualizarem dinamicamente na hora!

7. **Gamificação (Cidadão Eco-Responsável)**:
   - Níveis de experiência (XP) e sistema de pontos acumulados.
   - Eco-desafios ativos e conquistas/medalhas colecionáveis (ex: *Mente Verde*, *Fiscal do Bairro*, *Ciclista do Bairro*).
   - Tabela de classificação (Leaderboard) simulada mostrando o ranking de líderes verdes do bairro.

8. **Eventos Comunitários e Projetos**:
   - Agenda local de mutirões ecológicos (limpeza de rios, plantios, oficinas).
   - Confirmação de presença integrada e contador de voluntários dinâmico.
   - Formulário completo para propor e divulgar um novo mutirão ou evento no bairro.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica focada em SEO e acessibilidade.
- **CSS3 (Vanilla)**: Design moderno com Glassmorphism, paleta baseada na natureza, variáveis CSS para fácil customização e temas dinâmicos (Claro/Escuro), layouts em CSS Grid e Flexbox, animações e responsividade total para celulares e tablets.
- **JavaScript (ES6+)**: Controle de dados dinâmicos utilizando o **LocalStorage** para persistir as denúncias, conquistas e eventos criados pelo usuário sem necessidade de banco de dados externo.
- **Leaflet.js**: Motor de mapas interativos e customização de pins.
- **Chart.js**: Renderização de gráficos em Canvas com alta performance.
- **Canvas-Confetti**: Efeitos de comemoração ao atingir conquistas e subir de nível.
- **Google Fonts & FontAwesome**: Tipografia moderna e biblioteca completa de ícones vetoriais.

---

## 📁 Estrutura de Arquivos

```
cidade-sustentavel/
├── index.html       # Estrutura principal da plataforma e modais
├── style.css        # Folha de estilos vanilla (design, temas, responsividade)
├── app.js           # Lógica JavaScript (mapas, dados, gráficos, gamificação)
└── README.md        # Documentação e detalhes do projeto
```

---

## 💡 Como Executar Localmente

Como a plataforma foi desenvolvida utilizando HTML, CSS e JavaScript puros (sem a necessidade de compiladores como Webpack ou Vite), ela pode ser executada de duas formas muito simples:

### Opção 1: Abertura Direta
1. Navegue até a pasta `cidade-sustentavel`.
2. Dê um duplo clique no arquivo `index.html` para abri-lo diretamente no seu navegador padrão.

### Opção 2: Servidor Local (Recomendado para melhor experiência)
Para utilizar recursos sem bloqueios de segurança do navegador em algumas circunstâncias, você pode iniciar um servidor local:

**Usando Node.js (se instalado):**
```bash
npm install -g http-server
http-server .
```

**Usando Python:**
```bash
python -m http.server 8000
```
Depois, acesse `http://localhost:8000` no seu navegador.
