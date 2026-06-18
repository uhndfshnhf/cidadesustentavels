// =========================================================================
// CIDADE SUSTENTÁVEL - Main JavaScript Application
// Core Logic: Maps, Reports, Indicators, Gamification, Calculator & Events
// =========================================================================

import { supabase } from './supabaseClient.js';

// --- Default Mock Data Initializers ---
const DEFAULT_MAP_POINTS = [
    // Selective Waste Collection (PEVs)
    { id: 'w1', category: 'waste', name: 'PEV Centro - Praça Tiradentes', lat: -25.4296, lng: -49.2719, desc: 'Coleta de plásticos, papel, metal e vidros. Funcionamento 24h.' },
    { id: 'w2', category: 'waste', name: 'EcoPonto Mercês', lat: -25.4245, lng: -49.2890, desc: 'Ponto de entrega voluntária de caliça, madeira e eletrodomésticos.' },
    { id: 'w3', category: 'waste', name: 'PEV Jardim Botânico', lat: -25.4410, lng: -49.2420, desc: 'Posto específico para garrafas de vidro e latinhas de alumínio.' },
    
    // Bike Lanes & Bicycle Racks
    { id: 'b1', category: 'bike', name: 'Ciclovia Sete de Setembro', lat: -25.4430, lng: -49.2740, desc: 'Pista exclusiva e sinalizada com bicicletário público e estação de reparos.' },
    { id: 'b2', category: 'bike', name: 'Estação Bicicletas Parque Barigui', lat: -25.4260, lng: -49.3080, desc: 'Aluguel de bicicletas integradas ao sistema municipal.' },
    
    // Parks & Green Areas
    { id: 'p1', category: 'parks', name: 'Parque Jardim Botânico', lat: -25.4426, lng: -49.2398, desc: 'Grande área verde urbana, estufa icônica e centro de pesquisa ecológica.' },
    { id: 'p2', category: 'parks', name: 'Parque Barigui', lat: -25.4230, lng: -49.3070, desc: 'Uma das maiores áreas de preservação ambiental da cidade, ideal para lazer e esportes.' },
    { id: 'p3', category: 'parks', name: 'Bosque do Papa', lat: -25.4120, lng: -49.2680, desc: 'Bosque nativo com trilhas e preservação da cultura polonesa.' },

    // EV Charging Stations
    { id: 'c1', category: 'charging', name: 'Eletroposto Central Copel', lat: -25.4320, lng: -49.2780, desc: 'Recarga rápida gratuita para até 2 veículos elétricos simultaneamente.' },
    { id: 'c2', category: 'charging', name: 'Eletroposto Shopping Batel', lat: -25.4460, lng: -49.2820, desc: 'Disponível no subsolo do shopping, padrão Tipo 2 (22kW).' },

    // Community Projects
    { id: 'pr1', category: 'projects', name: 'Horta Comunitária Cajuru', lat: -25.4480, lng: -49.2150, desc: 'Projeto comunitário de agricultura urbana e compostagem coletiva.' },
    { id: 'pr2', category: 'projects', name: 'Mutirão Reflorestar Juvevê', lat: -25.4180, lng: -49.2550, desc: 'Plantio ativo de mudas frutíferas nativas realizado por moradores.' }
];

const DEFAULT_REPORTS = [
    {
        id: 'rep-1',
        title: 'Descarte irregular de pneus e entulho',
        category: 'descarte',
        urgency: 'alto',
        location: 'Rua Brigadeiro Franco, 1250 - Centro',
        lat: -25.4360,
        lng: -49.2800,
        description: 'Vários pneus de caminhão jogados no terreno baldio ao lado do mercado. Acúmulo de água parada gera risco de dengue.',
        image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=400&q=80',
        author: 'Ana Souza',
        date: '10/06/2026',
        votes: 24,
        status: 'pendente',
        votedBy: []
    },
    {
        id: 'rep-2',
        title: 'Calçada danificada e sem rampa de acesso',
        category: 'acessibilidade',
        urgency: 'medio',
        location: 'Av. João Gualberto, 520 - Alto da Glória',
        lat: -25.4190,
        lng: -49.2640,
        description: 'A calçada em frente ao ponto de ônibus está quebrada e não há rampa de acessibilidade para cadeirantes na travessia.',
        image: '',
        author: 'Roberto Alencar',
        date: '08/06/2026',
        votes: 15,
        status: 'analise',
        votedBy: []
    },
    {
        id: 'rep-3',
        title: 'Poste de luz apagado na praça do bairro',
        category: 'iluminacao',
        urgency: 'baixo',
        location: 'Praça da Ucrânia - Bigorrilho',
        lat: -25.4325,
        lng: -49.2930,
        description: 'Dois refletores do playground central estão apagados há uma semana, deixando a praça escura e insegura à noite.',
        image: '',
        author: 'Mariana Lima',
        date: '05/06/2026',
        votes: 8,
        status: 'resolvido',
        votedBy: []
    }
];

const DEFAULT_CHALLENGES = [
    { id: 'ch-1', title: 'Calculador Consciente', desc: 'Calcule sua pegada de carbono na aba da calculadora.', exp: 50, category: 'calculator', completed: false },
    { id: 'ch-2', title: 'Agente Fiscalizador', desc: 'Registre sua primeira denúncia ou sugestão urbana.', exp: 40, category: 'report', completed: false },
    { id: 'ch-3', title: 'Eco-Estudante', desc: 'Assista a qualquer vídeo educativo na seção de educação ambiental.', exp: 30, category: 'video', completed: false },
    { id: 'ch-4', title: 'Voluntário Ativo', desc: 'Confirme sua presença em pelo menos um evento comunitário.', exp: 30, category: 'event', completed: false }
];

const DEFAULT_BADGES = [
    { id: 'bd-pioneiro', title: 'Pioneiro Eco', icon: 'fa-seedling', desc: 'Criou sua conta na plataforma.', unlocked: true },
    { id: 'bd-ciclista', title: 'Cidadão Ativo', icon: 'fa-bicycle', desc: 'Concluiu o eco-desafio diário.', unlocked: false },
    { id: 'bd-calculador', title: 'Mente Verde', icon: 'fa-calculator', desc: 'Calculou sua pegada de carbono.', unlocked: false },
    { id: 'bd-fiscal', title: 'Olho de Lince', icon: 'fa-eye', desc: 'Registrou um problema urbano.', unlocked: false },
    { id: 'bd-social', title: 'Engajado', icon: 'fa-users', desc: 'Confirmou presença em um mutirão.', unlocked: false },
    { id: 'bd-mestre', title: 'Líder Verde', icon: 'fa-crown', desc: 'Alcançou o nível 3 de cidadania.', unlocked: false }
];

const DEFAULT_LEADERBOARD = [
    { rank: 1, name: 'Marcos Silva', score: 480, isUser: false },
    { rank: 2, name: 'Julia Costa', score: 350, isUser: false },
    { rank: 3, name: 'Felipe Santos', score: 290, isUser: false },
    { rank: 4, name: 'Cidadão Eco', score: 100, isUser: true }, // The user
    { rank: 5, name: 'Camila Oliveira', score: 80, isUser: false }
];

const DEFAULT_EVENTS = [
    {
        id: 'ev-1',
        title: 'Mutirão de Plantio Urbano',
        date: '15',
        month: 'Jun',
        tag: 'Áreas Verdes',
        time: '09:00 - 12:00',
        location: 'Parque Barigui - Encontro no portal principal',
        desc: 'Vamos plantar mais de 100 mudas de árvores nativas da Mata Atlântica para expandir a área de sombra e captação de carbono.',
        volunteers: 42,
        userSignedUp: false
    },
    {
        id: 'ev-2',
        title: 'Limpeza Coletiva da Orla do Rio',
        date: '21',
        month: 'Jun',
        tag: 'Saneamento',
        time: '08:30 - 11:30',
        location: 'Rio Belém - Trecho Prado Velho',
        desc: 'Retirada de resíduos plásticos e materiais flutuantes no leito do rio. Sacos de lixo e luvas serão fornecidos.',
        volunteers: 18,
        userSignedUp: false
    },
    {
        id: 'ev-3',
        title: 'Oficina de Compostagem Doméstica',
        date: '28',
        month: 'Jun',
        tag: 'Educação',
        time: '14:00 - 16:30',
        location: 'Horta Comunitária do Cajuru',
        desc: 'Aprenda a transformar seus resíduos orgânicos de cozinha em adubo de alta qualidade utilizando minhocários simples.',
        volunteers: 25,
        userSignedUp: false
    }
];

// --- State Management ---
let state = {
    user: {
        id: '', // Será carregado/gerado no loadStateFromStorage
        name: '', // Será carregado/gerado no loadStateFromStorage
        points: 100,
        exp: 20,
        level: 1,
        reportsCount: 0,
        actionsCount: 0
    },
    reports: [],
    challenges: [],
    badges: [],
    leaderboard: [],
    events: [],
    recentMapClick: null
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', async () => {
    initTheme();
    initMobileMenu();
    initLeafletMap();
    initReportsSystem();
    initEducationTabs();
    initCarbonCalculator();
    initIndicatorsDashboard();
    initGamificationSystem();
    initEventsSystem();
    initVideoPlayer();
    
    // Carrega dados assincronamente do Supabase e depois re-renderiza o painel
    await loadStateFromStorage();
});

// --- Theme Management ---
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const storedTheme = localStorage.getItem('theme') || 'light';
    
    document.documentElement.setAttribute('data-theme', storedTheme);
    updateThemeIcon(storedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#theme-toggle i');
    if (theme === 'dark') {
        icon.className = 'fa-solid fa-sun';
    } else {
        icon.className = 'fa-solid fa-moon';
    }
}

// --- Mobile Navigation ---
function initMobileMenu() {
    const toggle = document.getElementById('mobile-toggle');
    const menu = document.getElementById('nav-menu');
    
    toggle.addEventListener('click', (e) => {
        menu.classList.toggle('open');
        e.stopPropagation();
    });

    document.addEventListener('click', (e) => {
        if (!menu.contains(e.target) && e.target !== toggle) {
            menu.classList.remove('open');
        }
    });

    // Close menu when clicking link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('open');
            // Update active link styling
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// --- LocalStorage & Supabase Synchronization ---
async function loadStateFromStorage() {
    // 1. Carrega dados do usuário do localStorage
    state.user = JSON.parse(localStorage.getItem('eco_user')) || state.user;
    
    // Gera um ID único e nome para o usuário se não existirem
    if (!state.user.id) {
        state.user.id = 'usr-' + Math.random().toString(36).substring(2, 11) + '-' + Date.now();
        state.user.name = 'Cidadão Eco ' + Math.floor(100 + Math.random() * 900);
        localStorage.setItem('eco_user', JSON.stringify(state.user));
    }
    
    const votedReports = JSON.parse(localStorage.getItem('eco_user_voted_reports')) || [];
    const signedUpEvents = JSON.parse(localStorage.getItem('eco_user_signed_up_events')) || [];

    state.challenges = JSON.parse(localStorage.getItem('eco_challenges')) || DEFAULT_CHALLENGES;
    state.badges = JSON.parse(localStorage.getItem('eco_badges')) || DEFAULT_BADGES;

    // 2. Busca Ocorrências do Supabase
    try {
        const { data: dbReports, error: repError } = await supabase
            .from('reports')
            .select('*')
            .order('created_at', { ascending: false });
            
        if (repError) throw repError;
        
        if (dbReports && dbReports.length > 0) {
            state.reports = dbReports.map(rep => ({
                ...rep,
                votedBy: votedReports.includes(rep.id) ? ['user'] : []
            }));
        } else {
            state.reports = DEFAULT_REPORTS;
            seedDefaultReports();
        }
    } catch (err) {
        console.error('Erro ao buscar ocorrências do Supabase, usando fallback:', err);
        state.reports = JSON.parse(localStorage.getItem('eco_reports')) || DEFAULT_REPORTS;
    }

    // 3. Busca Eventos do Supabase
    try {
        const { data: dbEvents, error: evError } = await supabase
            .from('events')
            .select('*')
            .order('created_at', { ascending: false });
            
        if (evError) throw evError;

        if (dbEvents && dbEvents.length > 0) {
            state.events = dbEvents.map(ev => ({
                ...ev,
                userSignedUp: signedUpEvents.includes(ev.id)
            }));
        } else {
            state.events = DEFAULT_EVENTS;
            seedDefaultEvents();
        }
    } catch (err) {
        console.error('Erro ao buscar eventos do Supabase, usando fallback:', err);
        state.events = JSON.parse(localStorage.getItem('eco_events')) || DEFAULT_EVENTS;
    }

    // 4. Busca Ranking do Supabase
    try {
        const { data: dbLeaderboard, error: lError } = await supabase
            .from('leaderboard')
            .select('*')
            .order('score', { ascending: false })
            .limit(10);
            
        if (lError) throw lError;

        if (dbLeaderboard && dbLeaderboard.length > 0) {
            state.leaderboard = dbLeaderboard.map((row, idx) => ({
                rank: idx + 1,
                name: row.name,
                score: row.score,
                isUser: row.id === state.user.id
            }));
            
            const userInLeaderboard = state.leaderboard.some(row => row.isUser);
            if (!userInLeaderboard) {
                const { data: userRow } = await supabase
                    .from('leaderboard')
                    .select('*')
                    .eq('id', state.user.id)
                    .maybeSingle();
                
                if (userRow) {
                    const { count } = await supabase
                        .from('leaderboard')
                        .select('*', { count: 'exact', head: true })
                        .gt('score', userRow.score);
                    
                    state.leaderboard.push({
                        rank: (count || 0) + 1,
                        name: userRow.name,
                        score: userRow.score,
                        isUser: true
                    });
                } else {
                    await syncUserToLeaderboard();
                }
            }
        } else {
            state.leaderboard = DEFAULT_LEADERBOARD;
            seedDefaultLeaderboard();
        }
    } catch (err) {
        console.error('Erro ao buscar ranking do Supabase, usando fallback:', err);
        state.leaderboard = JSON.parse(localStorage.getItem('eco_leaderboard')) || DEFAULT_LEADERBOARD;
    }

    renderAllUIModules();
}

function saveStateToStorage() {
    localStorage.setItem('eco_user', JSON.stringify(state.user));
    localStorage.setItem('eco_challenges', JSON.stringify(state.challenges));
    localStorage.setItem('eco_badges', JSON.stringify(state.badges));
    
    const votedReports = state.reports
        .filter(r => r.votedBy && r.votedBy.includes('user'))
        .map(r => r.id);
    localStorage.setItem('eco_user_voted_reports', JSON.stringify(votedReports));

    const signedUpEvents = state.events
        .filter(e => e.userSignedUp)
        .map(e => e.id);
    localStorage.setItem('eco_user_signed_up_events', JSON.stringify(signedUpEvents));
}

// Funções Auxiliares de Sincronização e Seed
async function seedDefaultReports() {
    try {
        const insertData = DEFAULT_REPORTS.map(rep => ({
            id: rep.id,
            title: rep.title,
            category: rep.category,
            urgency: rep.urgency,
            location: rep.location,
            lat: rep.lat,
            lng: rep.lng,
            description: rep.description,
            image: rep.image || null,
            author: rep.author,
            date: rep.date,
            votes: rep.votes,
            status: rep.status
        }));
        await supabase.from('reports').upsert(insertData);
    } catch (err) {
        console.warn('Erro ao popular dados iniciais de ocorrências no Supabase:', err);
    }
}

async function seedDefaultEvents() {
    try {
        const insertData = DEFAULT_EVENTS.map(ev => ({
            id: ev.id,
            title: ev.title,
            date: ev.date,
            month: ev.month,
            tag: ev.tag,
            time: ev.time,
            location: ev.location,
            desc: ev.desc,
            volunteers: ev.volunteers
        }));
        await supabase.from('events').upsert(insertData);
    } catch (err) {
        console.warn('Erro ao popular dados iniciais de eventos no Supabase:', err);
    }
}

async function seedDefaultLeaderboard() {
    try {
        const insertData = DEFAULT_LEADERBOARD.map((item, idx) => ({
            id: 'mock-' + idx,
            name: item.name,
            score: item.score
        }));
        if (state.user && state.user.id) {
            insertData.push({
                id: state.user.id,
                name: state.user.name || 'Cidadão Eco',
                score: state.user.points || 0
            });
        }
        await supabase.from('leaderboard').upsert(insertData);
    } catch (err) {
        console.warn('Erro ao popular dados iniciais de ranking no Supabase:', err);
    }
}

async function syncUserToLeaderboard() {
    if (!state.user || !state.user.id) return;
    try {
        await supabase
            .from('leaderboard')
            .upsert({
                id: state.user.id,
                name: state.user.name,
                score: state.user.points,
                updated_at: new Date().toISOString()
            });
    } catch (err) {
        console.warn('Erro ao sincronizar pontuação do usuário com o Supabase:', err);
    }
}

function renderAllUIModules() {
    if (typeof renderMapPoints === 'function' && map) renderMapPoints();
    if (typeof renderReportsList === 'function') renderReportsList();
    if (typeof renderEvents === 'function') renderEvents();
    if (typeof renderLeaderboard === 'function') renderLeaderboard();
}

async function saveReportToSupabase(report) {
    try {
        const { error } = await supabase.from('reports').insert([report]);
        if (error) throw error;
    } catch (err) {
        console.error('Erro ao inserir ocorrência no Supabase:', err);
    }
}

async function saveEventToSupabase(event) {
    try {
        const { error } = await supabase.from('events').insert([event]);
        if (error) throw error;
    } catch (err) {
        console.error('Erro ao inserir evento no Supabase:', err);
    }
}

// --- Leaflet Map Module ---
let map;
let mapMarkers = [];
let userReportMarkersGroup;

function initLeafletMap() {
    // Curitiba central coords
    const cityCenter = [-25.4350, -49.2780];
    
    // Create Map
    map = L.map('map', {
        zoomControl: true,
        scrollWheelZoom: false
    }).setView(cityCenter, 13);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    // Recenter button
    document.getElementById('btn-recenter-map').addEventListener('click', () => {
        map.setView(cityCenter, 13);
    });

    // Populate Map Points
    renderMapPoints();

    // Setup map click event to locate new reports
    map.on('click', (e) => {
        const { lat, lng } = e.latlng;
        state.recentMapClick = { lat, lng };
        
        // Show indicator on map (which has the "Local Escolhido" button inside the popup)
        showClickIndicatorOnMap(lat, lng);
    });

    // Listen to layer toggle filters
    const filters = ['waste', 'bike', 'parks', 'charging', 'projects', 'reports'];
    filters.forEach(filterId => {
        const chk = document.getElementById(`chk-${filterId}`);
        chk.addEventListener('change', () => {
            renderMapPoints();
        });
    });
}

function showClickIndicatorOnMap(lat, lng) {
    // Remove previous temp indicator if exists
    if (window.tempClickMarker) {
        map.removeLayer(window.tempClickMarker);
    }
    
    const clickIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div class="marker-pin click-target"><i class="fa-solid fa-location-dot"></i></div>`,
        iconSize: [30, 42],
        iconAnchor: [15, 42]
    });
    
    window.tempClickMarker = L.marker([lat, lng], { icon: clickIcon }).addTo(map);
    window.tempClickMarker.bindPopup(`
        <div class="custom-map-popup">
            <div class="popup-header" style="color: var(--primary)">
                <i class="fa-solid fa-location-dot"></i> Ponto Selecionado
            </div>
            <div class="popup-body">
                <p style="margin-bottom: 0.8rem;">Deseja criar uma denúncia ou melhoria ecológica neste ponto?</p>
                <button class="popup-btn-vote" style="background-color: var(--primary); color: white; border: none; padding: 0.4rem 0.8rem; border-radius: var(--radius-sm); cursor: pointer;" onclick="confirmReportLocation(${lat}, ${lng})">Local Escolhido</button>
            </div>
        </div>
    `).openPopup();
}

// Confirm report location selection
window.confirmReportLocation = function(lat, lng) {
    state.recentMapClick = { lat, lng };
    
    // Populate form coordinates
    document.getElementById('report-lat').value = lat.toFixed(6);
    document.getElementById('report-lng').value = lng.toFixed(6);
    document.getElementById('coords-row').style.display = 'grid';
    document.getElementById('report-location').value = `Coordenadas: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    
    // Focus user on form
    const tipAlert = document.getElementById('map-click-tip');
    tipAlert.innerHTML = `<i class="fa-solid fa-check-circle"></i> Local selecionado! Preencha a denúncia no formulário abaixo.`;
    tipAlert.style.backgroundColor = 'var(--primary)';
    
    document.getElementById('denuncias').scrollIntoView({ behavior: 'smooth' });
};

function renderMapPoints() {
    // Clear old markers
    mapMarkers.forEach(m => map.removeLayer(m));
    mapMarkers = [];
    if (window.tempClickMarker) {
        map.removeLayer(window.tempClickMarker);
        window.tempClickMarker = null;
    }

    // Get filter states
    const activeFilters = {
        waste: document.getElementById('chk-waste').checked,
        bike: document.getElementById('chk-bike').checked,
        parks: document.getElementById('chk-parks').checked,
        charging: document.getElementById('chk-charging').checked,
        projects: document.getElementById('chk-projects').checked,
        reports: document.getElementById('chk-reports').checked
    };

    // Render Static default points
    DEFAULT_MAP_POINTS.forEach(point => {
        if (activeFilters[point.category]) {
            createMarker(point.category, point.name, point.lat, point.lng, point.desc);
        }
    });

    // Render User Reports from state
    state.reports.forEach(rep => {
        if (activeFilters['reports']) {
            const descriptionSnippet = rep.description.substring(0, 100) + (rep.description.length > 100 ? '...' : '');
            const voteButtonHtml = `<button class="popup-btn-vote" onclick="upvoteReportFromMap('${rep.id}')"><i class="fa-solid fa-thumbs-up"></i> Apoiar (${rep.votes})</button>`;
            
            createMarker(
                'reports', 
                rep.title, 
                rep.lat, 
                rep.lng, 
                `<strong>Urgência:</strong> ${rep.urgency.toUpperCase()}<br><strong>Local:</strong> ${rep.location}<br>${descriptionSnippet}<br>${voteButtonHtml}`
            );
        }
    });
}

function createMarker(category, name, lat, lng, desc) {
    const iconConfig = getIconConfigForCategory(category);
    
    const customIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div class="marker-pin map-marker-${category}"><i class="fa-solid ${iconConfig.icon}"></i></div>`,
        iconSize: [30, 42],
        iconAnchor: [15, 42],
        popupAnchor: [0, -38]
    });

    const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);
    marker.bindPopup(`
        <div class="custom-map-popup">
            <div class="popup-header ${category}">
                <i class="fa-solid ${iconConfig.icon}"></i> ${iconConfig.title}
            </div>
            <div class="popup-body">
                <strong>${name}</strong><br>
                <div class="popup-meta">${desc}</div>
            </div>
        </div>
    `);
    
    mapMarkers.push(marker);
}

function getIconConfigForCategory(category) {
    switch (category) {
        case 'waste': return { icon: 'fa-trash-can', title: 'Coleta Seletiva' };
        case 'bike': return { icon: 'fa-bicycle', title: 'Ciclovia / Bicicletário' };
        case 'parks': return { icon: 'fa-tree', title: 'Parque / Área Verde' };
        case 'charging': return { icon: 'fa-bolt', title: 'Recarga Elétrica' };
        case 'projects': return { icon: 'fa-hands-holding-circle', title: 'Projeto Social' };
        case 'reports': return { icon: 'fa-circle-exclamation', title: 'Ocorrência Cidadã' };
        default: return { icon: 'fa-map-pin', title: 'Ponto Urbano' };
    }
}

// Map popup upvote action helper
window.upvoteReportFromMap = function(reportId) {
    upvoteReport(reportId);
};

// --- Reports and Sugestões Module ---
function initReportsSystem() {
    const reportForm = document.getElementById('report-form');
    const fileInput = document.getElementById('report-file');
    const filePlaceholder = document.getElementById('file-placeholder');
    const filePreviewBox = document.getElementById('file-preview-box');
    const filePreviewImg = document.getElementById('file-preview-img');
    const btnRemoveFile = document.getElementById('btn-remove-file');
    const filterSelect = document.getElementById('list-filter-category');

    let base64ImageStr = '';

    // Handle file uploads
    filePlaceholder.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                alert('A imagem excede o tamanho limite de 2MB.');
                return;
            }
            const reader = new FileReader();
            reader.onload = function(event) {
                base64ImageStr = event.target.result;
                filePreviewImg.src = base64ImageStr;
                filePlaceholder.style.display = 'none';
                filePreviewBox.style.display = 'flex';
            };
            reader.readAsDataURL(file);
        }
    });

    btnRemoveFile.addEventListener('click', () => {
        fileInput.value = '';
        base64ImageStr = '';
        filePlaceholder.style.display = 'flex';
        filePreviewBox.style.display = 'none';
    });

    // Form submit
    reportForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('report-title').value;
        const category = document.getElementById('report-category').value;
        const urgency = document.getElementById('report-urgency').value;
        const location = document.getElementById('report-location').value;
        const description = document.getElementById('report-description').value;

        // Coordinates check
        let lat = parseFloat(document.getElementById('report-lat').value);
        let lng = parseFloat(document.getElementById('report-lng').value);

        // If no coordinates are present (manual address typed), generate near center with slight randomized variance
        if (isNaN(lat) || isNaN(lng)) {
            lat = -25.4350 + (Math.random() - 0.5) * 0.05;
            lng = -49.2780 + (Math.random() - 0.5) * 0.05;
        }

        const newReport = {
            id: 'rep-' + Date.now(),
            title,
            category,
            urgency,
            location,
            lat,
            lng,
            description,
            image: base64ImageStr || null,
            author: state.user.name || 'Você',
            date: new Date().toLocaleDateString('pt-BR'),
            votes: 0,
            status: 'pendente'
        };

        // Adiciona localmente ao estado (com votedBy vazio)
        state.reports.unshift({ ...newReport, votedBy: [] });
        state.user.reportsCount++;
        
        saveStateToStorage();
        renderReportsList();
        renderMapPoints();
        
        // Salva de forma assíncrona no Supabase
        saveReportToSupabase(newReport);

        // Reward User
        addRewards(40, 40); // 40 EXP, 40 points
        completeChallenge('report'); // Check challenge progress

        // Reset Form
        reportForm.reset();
        document.getElementById('coords-row').style.display = 'none';
        filePlaceholder.style.display = 'flex';
        filePreviewBox.style.display = 'none';
        base64ImageStr = '';

        // Reset map click Tip Alert
        const tipAlert = document.getElementById('map-click-tip');
        tipAlert.innerHTML = `<i class="fa-solid fa-map-pin"></i> Clique no mapa para marcar uma denúncia ou sugestão.`;
        tipAlert.style.backgroundColor = 'rgba(46, 125, 50, 0.9)';

        // Celebrate
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
        
        alert('Obrigado! Sua denúncia/sugestão foi registrada com sucesso e já está visível no mapa urbano.');
    });

    // Filtering reports list
    filterSelect.addEventListener('change', () => {
        renderReportsList();
    });

    // Map auto-coords insertion from trigger button
    document.getElementById('btn-use-map-location').addEventListener('click', () => {
        if (state.recentMapClick) {
            document.getElementById('report-lat').value = state.recentMapClick.lat.toFixed(6);
            document.getElementById('report-lng').value = state.recentMapClick.lng.toFixed(6);
            document.getElementById('coords-row').style.display = 'grid';
            document.getElementById('report-location').value = `Coordenadas: ${state.recentMapClick.lat.toFixed(4)}, ${state.recentMapClick.lng.toFixed(4)}`;
        } else {
            alert('Clique em algum ponto do mapa interativo primeiro para capturar as coordenadas.');
        }
    });

    renderReportsList();
}

function renderReportsList() {
    const wrapper = document.getElementById('reports-cards-wrapper');
    const selectedCategory = document.getElementById('list-filter-category').value;
    
    wrapper.innerHTML = '';

    const filtered = state.reports.filter(r => {
        return selectedCategory === 'todos' || r.category === selectedCategory;
    });

    if (filtered.length === 0) {
        wrapper.innerHTML = `
            <div class="no-reports-msg">
                <i class="fa-solid fa-clipboard-question"></i>
                <p>Nenhum registro encontrado nesta categoria.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(rep => {
        const hasVoted = rep.votedBy && rep.votedBy.includes('user');
        const voteClass = hasVoted ? 'voted' : '';
        const voteLabel = hasVoted ? 'Apoiado' : 'Apoiar';
        
        const cardHtml = document.createElement('div');
        cardHtml.className = 'report-card-item';
        cardHtml.innerHTML = `
            <div class="report-card-header">
                <div>
                    <h4>${rep.title}</h4>
                    <div class="report-card-meta">
                        <span class="meta-item"><i class="fa-solid fa-user"></i> ${rep.author}</span>
                        <span class="meta-item"><i class="fa-solid fa-calendar"></i> ${rep.date}</span>
                        <span class="meta-item"><i class="fa-solid fa-folder-open"></i> ${getCategoryLabel(rep.category)}</span>
                    </div>
                </div>
                <span class="badge-urgency urgency-${rep.urgency}">${rep.urgency}</span>
            </div>
            
            <div class="report-card-body">
                <p>${rep.description}</p>
                <div class="report-card-meta" style="margin-top: 0.5rem;">
                    <span class="meta-item"><i class="fa-solid fa-location-dot"></i> ${rep.location}</span>
                </div>
                ${rep.image ? `<div class="report-card-image"><img src="${rep.image}" alt="Evidência do registro"></div>` : ''}
            </div>

            <div class="report-card-footer">
                <div class="report-status status-${rep.status}">
                    <span class="status-bullet"></span>
                    <span>${getStatusLabel(rep.status)}</span>
                </div>
                <button class="btn-upvote ${voteClass}" onclick="upvoteReport('${rep.id}')">
                    <i class="fa-solid fa-circle-chevron-up"></i>
                    <span>${voteLabel} (${rep.votes})</span>
                </button>
            </div>
        `;
        wrapper.appendChild(cardHtml);
    });
}

function getCategoryLabel(cat) {
    switch (cat) {
        case 'descarte': return 'Lixo Irregular';
        case 'acessibilidade': return 'Acessibilidade';
        case 'iluminacao': return 'Iluminação';
        case 'degradada': return 'Área Degradada';
        case 'sugestao': return 'Sugestão Ecológica';
        default: return 'Geral';
    }
}

function getStatusLabel(status) {
    switch (status) {
        case 'pendente': return 'Registrado (Aguardando)';
        case 'analise': return 'Em Análise Técnico';
        case 'resolvido': return 'Resolvido';
        default: return 'Pendente';
    }
}

window.upvoteReport = async function(id) {
    const report = state.reports.find(r => r.id === id);
    if (!report) return;

    if (!report.votedBy) report.votedBy = [];

    if (report.votedBy.includes('user')) {
        // Unvote
        report.votes--;
        report.votedBy = report.votedBy.filter(u => u !== 'user');
    } else {
        // Vote
        report.votes++;
        report.votedBy.push('user');
        // Give small points
        addRewards(10, 10);
    }

    saveStateToStorage();
    renderReportsList();
    renderMapPoints();

    // Sincroniza o voto com o Supabase
    try {
        await supabase
            .from('reports')
            .update({ votes: report.votes })
            .eq('id', id);
    } catch (err) {
        console.error('Erro ao atualizar votos da ocorrência no Supabase:', err);
    }
};

// --- Education Module (Tabs & Video Interactive Player) ---
function initEducationTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // Daily task completion handler
    const btnDaily = document.getElementById('btn-complete-daily');
    if (localStorage.getItem('eco_daily_completed') === 'true') {
        setDailyCompleted(btnDaily);
    }

    btnDaily.addEventListener('click', () => {
        if (localStorage.getItem('eco_daily_completed') !== 'true') {
            localStorage.setItem('eco_daily_completed', 'true');
            setDailyCompleted(btnDaily);
            addRewards(25, 25);
            
            // Unlock badge mini if not unlocked
            unlockBadge('bd-ciclista');
            
            confetti({
                particleCount: 50,
                angle: 60,
                spread: 55,
                origin: { x: 0 }
            });
        }
    });
}

function setDailyCompleted(btn) {
    btn.innerHTML = `<i class="fa-solid fa-circle-check"></i> Concluído!`;
    btn.className = 'btn btn-success btn-sm';
    btn.disabled = true;
}

// --- Interactive Video Lightbox Simulator ---
function initVideoPlayer() {
    const lightbox = document.getElementById('video-lightbox');
    const closeBtn = document.getElementById('btn-close-video');
    const playButtons = document.querySelectorAll('.btn-play-video');
    const overlay = document.getElementById('player-overlay');
    const runningScreen = document.getElementById('player-video-running');
    const progressFill = document.getElementById('sim-progress-fill');
    const timeLabel = document.getElementById('sim-time-lbl');
    const skipBtn = document.getElementById('btn-skip-video');
    const titleLabel = document.getElementById('sim-video-title-lbl');
    const titleBox = document.getElementById('lightbox-video-title');

    let videoInterval;
    let videoProgress = 0;
    const totalDuration = 10; // 10 seconds simulated video run

    playButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-video-title');
            
            // Set lightbox titles
            titleBox.innerText = title;
            titleLabel.innerText = title;
            
            // Open modal
            lightbox.classList.add('open');
            resetVideoPlayer();
        });
    });

    closeBtn.addEventListener('click', closeLightbox);
    
    // Clicking overlay plays the video
    overlay.addEventListener('click', () => {
        overlay.style.display = 'none';
        runningScreen.style.display = 'flex';
        startSimulatedVideo();
    });

    skipBtn.addEventListener('click', () => {
        videoProgress = totalDuration;
        updateProgressUI();
        finishVideo();
    });

    function resetVideoPlayer() {
        clearInterval(videoInterval);
        videoProgress = 0;
        overlay.style.display = 'flex';
        runningScreen.style.display = 'none';
        progressFill.style.width = '0%';
        timeLabel.innerText = `00:00 / 00:${totalDuration}`;
    }

    function startSimulatedVideo() {
        videoInterval = setInterval(() => {
            videoProgress++;
            updateProgressUI();
            
            if (videoProgress >= totalDuration) {
                finishVideo();
            }
        }, 1000);
    }

    function updateProgressUI() {
        const percent = (videoProgress / totalDuration) * 100;
        progressFill.style.width = `${percent}%`;
        timeLabel.innerText = `00:0${videoProgress} / 00:${totalDuration}`;
    }

    function finishVideo() {
        clearInterval(videoInterval);
        addRewards(30, 30);
        completeChallenge('video');
        
        confetti({
            particleCount: 60,
            spread: 40,
            origin: { y: 0.8 }
        });
        
        alert('Parabéns! Você assistiu ao vídeo educativo completo e ganhou +30 EXP para aumentar seu nível ecológico.');
        closeLightbox();
    }

    function closeLightbox() {
        clearInterval(videoInterval);
        lightbox.classList.remove('open');
    }
}

// --- Carbon Footprint Calculator Module ---
function initCarbonCalculator() {
    const nextButtons = document.querySelectorAll('.btn-next-step');
    const prevButtons = document.querySelectorAll('.btn-prev-step');
    const calcBtn = document.getElementById('btn-calculate-footprint');
    
    // Sliders synchronization
    const distSlider = document.getElementById('calc-transport-dist');
    const distVal = document.getElementById('val-transport-dist');
    distSlider.addEventListener('input', (e) => {
        distVal.innerText = e.target.value;
    });

    const energySlider = document.getElementById('calc-energy-bill');
    const energyVal = document.getElementById('val-energy-bill');
    energySlider.addEventListener('input', (e) => {
        energyVal.innerText = e.target.value;
    });

    // Step navigation
    nextButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const nextStep = btn.getAttribute('data-next');
            switchStep(nextStep);
        });
    });

    prevButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const prevStep = btn.getAttribute('data-prev');
            switchStep(prevStep);
        });
    });

    function switchStep(stepNum) {
        // Toggle Step Panes
        document.querySelectorAll('.calc-step-pane').forEach(p => p.classList.remove('active'));
        document.getElementById(`calc-step-${stepNum}`).classList.add('active');
        
        // Toggle Step Indicators
        document.querySelectorAll('.step-indicator').forEach(i => i.classList.remove('active'));
        document.getElementById(`step-ind-${stepNum}`).classList.add('active');
    }

    // Calculation logic
    calcBtn.addEventListener('click', () => {
        const transportType = document.querySelector('input[name="calc-transport-type"]:checked').value;
        const transportDist = parseFloat(distSlider.value);
        const energyBill = parseFloat(energySlider.value);
        const energySolar = document.getElementById('calc-energy-solar').checked;
        const foodType = document.querySelector('input[name="calc-food-type"]:checked').value;
        const wasteRecycle = document.getElementById('calc-waste-recycle').checked;
        const wasteCompost = document.getElementById('calc-waste-compost').checked;
        const wasteElectronic = document.getElementById('calc-waste-electronic').checked;

        // --- EMISSION FACTORS (Tons of CO2 eq per year) ---
        
        // 1. Transport (Dist per week * 52 weeks = yearly km)
        const yearlyKm = transportDist * 52;
        let transportFactor = 0;
        if (transportType === 'car-gas') transportFactor = 0.180 / 1000;  // 180g CO2/km
        else if (transportType === 'car-flex') transportFactor = 0.090 / 1000; // 90g CO2/km
        else if (transportType === 'bus') transportFactor = 0.030 / 1000;      // 30g CO2/km/passenger
        
        const transportCO2 = yearlyKm * transportFactor;

        // 2. Electricity (kWh per month * 12 months = yearly kWh)
        const yearlyKwh = energyBill * 12;
        // Average Brazil grid emission: ~0.08 kg CO2 per kWh
        let energyFactor = 0.080 / 1000;
        if (energySolar) energyFactor = energyFactor * 0.15; // 85% reduction with solar panels
        const energyCO2 = yearlyKwh * energyFactor;

        // 3. Food habits
        let foodCO2 = 1.6; // Moderate (Brazil average)
        if (foodType === 'heavy') foodCO2 = 2.5;
        else if (foodType === 'low') foodCO2 = 1.0;
        else if (foodType === 'vegan') foodCO2 = 0.5;

        // 4. Waste management
        let wasteCO2 = 0.5; // Average default
        if (wasteRecycle) wasteCO2 -= 0.15;
        if (wasteCompost) wasteCO2 -= 0.15;
        if (wasteElectronic) wasteCO2 -= 0.05;
        if (wasteCO2 < 0.1) wasteCO2 = 0.1; // Baseline limit

        // Calculate Total
        const totalCO2 = transportCO2 + energyCO2 + foodCO2 + wasteCO2;
        
        // Show Results
        displayCalculatorResults(totalCO2, {
            transport: transportCO2,
            energy: energyCO2,
            food: foodCO2,
            waste: wasteCO2
        });
        
        // Gamification
        addRewards(50, 50);
        completeChallenge('calculator');
        unlockBadge('bd-calculador');
        
        confetti({
            particleCount: 80,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });
    });
}

function displayCalculatorResults(total, breakdowns) {
    const resultBox = document.getElementById('calc-result-box');
    const valText = document.getElementById('result-co2-val');
    const barFill = document.getElementById('result-bar-fill');
    const statusText = document.getElementById('result-status-txt');
    const recommendationsList = document.getElementById('recommendations-list');

    // Format final number
    valText.innerText = total.toFixed(1);
    
    // Reference comparison: Brazil national average is ~2.2 tons per capita
    const nationalAverage = 2.2;
    const maxScaleLimit = 6.0;
    const percent = Math.min((total / maxScaleLimit) * 100, 100);
    
    barFill.style.width = `${percent}%`;
    
    if (total < nationalAverage * 0.8) {
        barFill.style.backgroundColor = 'var(--primary-light)';
        statusText.innerText = 'Excelente! Sua pegada está bem abaixo da média nacional.';
        statusText.style.color = 'var(--primary-dark)';
    } else if (total <= nationalAverage * 1.2) {
        barFill.style.backgroundColor = 'var(--warning)';
        statusText.innerText = 'Bom! Você está em linha com a média nacional. Pode melhorar.';
        statusText.style.color = 'var(--warning)';
    } else {
        barFill.style.backgroundColor = 'var(--danger)';
        statusText.innerText = 'Atenção! Sua pegada está acima da média nacional. Adote eco-hábitos.';
        statusText.style.color = 'var(--danger)';
    }

    // Generate smart recommendations
    recommendationsList.innerHTML = '';
    const recs = [];

    if (breakdowns.transport > 1.2) {
        recs.push('<strong>Transporte alto:</strong> Tente utilizar ciclovias e modais coletivos (ônibus/metrô) pelo menos 2 vezes na semana para diminuir os gases veiculares.');
    }
    if (breakdowns.energy > 0.4 && !document.getElementById('calc-energy-solar').checked) {
        recs.push('<strong>Energia alta:</strong> Substitua as lâmpadas remanescentes por lâmpadas LED ecológicas e avalie instalar placas solares.');
    }
    if (breakdowns.food > 1.5) {
        recs.push('<strong>Dieta intensiva em carbono:</strong> Participe do movimento "Segunda Sem Carne" diminuindo o consumo diário de carne vermelha.');
    }
    if (!document.getElementById('calc-waste-recycle').checked) {
        recs.push('<strong>Ação de reciclagem ausente:</strong> Comece a separar plásticos e metais limpos e descarte-os nos Pontos de Coleta Seletiva do mapa.');
    }
    if (!document.getElementById('calc-waste-compost').checked) {
        recs.push('<strong>Resíduos orgânicos em aterros:</strong> Experimente compostagem doméstica para diminuir a emissão de metano no lixo comum.');
    }

    if (recs.length === 0) {
        recs.push('Parabéns! Seus hábitos já são incrivelmente sustentáveis. Continue participando ativamente de eventos comunitários.');
    }

    recs.forEach(rec => {
        const li = document.createElement('li');
        li.innerHTML = rec;
        recommendationsList.appendChild(li);
    });

    // Scroll automatically to result card
    resultBox.scrollIntoView({ behavior: 'smooth' });
}

// --- Urban Indicators Dashboard Module (Chart.js + Sliders Simulation) ---
let airChart, greenChart, wasteChart, transportChart;

// Baseline values for the town
let baselineAir = 45; // lower is better
let baselineGreen = 12.5; // m2 per hab
let baselineRecycle = 24; // %
let baselineTransport = 40; // % sustainable modal usage

function initIndicatorsDashboard() {
    // Air Quality Line Chart
    const airCtx = document.getElementById('chart-air-quality').getContext('2d');
    airChart = new Chart(airCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
            datasets: [{
                label: 'Índice de Qualidade do Ar (IQA)',
                data: [52, 50, 48, 47, 46, 45],
                borderColor: '#4caf50',
                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { min: 20, max: 70 } }
        }
    });

    // Green Space Bar Chart
    const greenCtx = document.getElementById('chart-green-spaces').getContext('2d');
    greenChart = new Chart(greenCtx, {
        type: 'bar',
        data: {
            labels: ['Meta OMS', 'Atual da Cidade', 'Projetado (Simulação)'],
            datasets: [{
                data: [9.0, baselineGreen, baselineGreen],
                backgroundColor: ['#b0bec5', '#2e7d32', '#4caf50'],
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { min: 0, max: 25 } }
        }
    });

    // Waste Management Doughnut Chart
    const wasteCtx = document.getElementById('chart-waste-recycle-rate').getContext('2d');
    wasteChart = new Chart(wasteCtx, {
        type: 'doughnut',
        data: {
            labels: ['Reciclagem', 'Aterro Sanitário'],
            datasets: [{
                data: [baselineRecycle, 100 - baselineRecycle],
                backgroundColor: ['#00acc1', '#cfd8dc']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } }
        }
    });

    // Sustainable Transport Share Doughnut Chart
    const transCtx = document.getElementById('chart-transport-share').getContext('2d');
    transportChart = new Chart(transCtx, {
        type: 'doughnut',
        data: {
            labels: ['Modais Verdes', 'Combustíveis Fósseis'],
            datasets: [{
                data: [baselineTransport, 100 - baselineTransport],
                backgroundColor: ['#8e24aa', '#cfd8dc']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } }
        }
    });

    // Sliders event listeners
    const sliderBike = document.getElementById('sim-slider-bike');
    const sliderTrees = document.getElementById('sim-slider-trees');
    const sliderRecycle = document.getElementById('sim-slider-recycle');

    sliderBike.addEventListener('input', runUrbanSimulation);
    sliderTrees.addEventListener('input', runUrbanSimulation);
    sliderRecycle.addEventListener('input', runUrbanSimulation);
}

function runUrbanSimulation() {
    const bikeExpansion = parseFloat(document.getElementById('sim-slider-bike').value);
    const treesExpansion = parseFloat(document.getElementById('sim-slider-trees').value);
    const recycleExpansion = parseFloat(document.getElementById('sim-slider-recycle').value);

    // Update slider UI labels
    document.getElementById('sim-val-bike').innerText = `+${bikeExpansion}%`;
    document.getElementById('sim-val-trees').innerText = `+${treesExpansion}%`;
    document.getElementById('sim-val-recycle').innerText = `+${recycleExpansion}%`;

    // Calculations based on sliders
    // 1. Expand bike lanes reduces emissions, which drops AQI index (Lower is cleaner air)
    // Formula: baseline - (bikeExpansion * 0.12) - (treesExpansion * 0.15)
    let newAQI = Math.max(18, Math.round(baselineAir - (bikeExpansion * 0.12) - (treesExpansion * 0.15)));
    
    // 2. Planting trees increases green space per capita
    // Formula: baseline + (treesExpansion * 0.08)
    let newGreen = parseFloat((baselineGreen + (treesExpansion * 0.08)).toFixed(1));

    // 3. Selective waste expansion increases recycling rate
    // Formula: baseline + (recycleExpansion * 0.35)
    let newRecycle = Math.min(85, Math.round(baselineRecycle + (recycleExpansion * 0.35)));

    // 4. Bike lane expansion directly increases sustainable transport modal share
    // Formula: baseline + (bikeExpansion * 0.25)
    let newTransport = Math.min(90, Math.round(baselineTransport + (bikeExpansion * 0.25)));

    // Update Badges & Labels
    updateIndicatorLabels(newAQI, newGreen, newRecycle, newTransport);

    // Update Chart 1 (Air quality - last element of the dataset)
    airChart.data.datasets[0].data[5] = newAQI;
    airChart.update();

    // Update Chart 2 (Green Space - bar 3)
    greenChart.data.datasets[0].data[2] = newGreen;
    greenChart.update();

    // Update Chart 3 (Waste recycling rate)
    wasteChart.data.datasets[0].data = [newRecycle, 100 - newRecycle];
    wasteChart.update();

    // Update Chart 4 (Transport modal share)
    transportChart.data.datasets[0].data = [newTransport, 100 - newTransport];
    transportChart.update();
}

function updateIndicatorLabels(aqi, green, recycle, transport) {
    const aqiBadge = document.getElementById('aqi-badge');
    const greenBadge = document.getElementById('green-space-badge');
    const recycleBadge = document.getElementById('recycle-rate-badge');
    const transportBadge = document.getElementById('transport-share-badge');

    // AQI rating
    if (aqi <= 30) {
        aqiBadge.innerText = `Excelente (${aqi})`;
        aqiBadge.className = 'indicator-badge bg-green-badge';
    } else if (aqi <= 45) {
        aqiBadge.innerText = `Bom (${aqi})`;
        aqiBadge.className = 'indicator-badge bg-green-badge';
    } else {
        aqiBadge.innerText = `Regular (${aqi})`;
        aqiBadge.className = 'indicator-badge bg-blue-badge';
    }

    greenBadge.innerText = `${green} m²`;
    recycleBadge.innerText = `${recycle}%`;
    transportBadge.innerText = `${transport}% Verde`;
}

// --- Gamification System Module (Leaderboard, EXP, Challenges, Badges) ---
function initGamificationSystem() {
    // Dropdown User Badge action
    const trigger = document.getElementById('user-badge-trigger');
    const dropdown = document.getElementById('gamification-dropdown');

    trigger.addEventListener('click', (e) => {
        dropdown.classList.toggle('open');
        e.stopPropagation();
    });

    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && e.target !== trigger) {
            dropdown.classList.remove('open');
        }
    });

    updateGamificationUI();
    renderChallengesList();
    renderBadgesShowcase();
    renderLeaderboard();
}

function updateGamificationUI() {
    // Nav bar elements
    document.getElementById('nav-level-val').innerText = state.user.level;
    document.getElementById('nav-pts-val').innerText = state.user.points;

    // Dropdown elements
    document.getElementById('dd-level-val').innerText = state.user.level;
    document.getElementById('dd-exp-current').innerText = state.user.exp;
    document.getElementById('dd-progress-fill').style.width = `${state.user.exp}%`;
    
    // Stats elements
    document.getElementById('stat-reports-count').innerText = state.user.reportsCount;
    document.getElementById('stat-actions-count').innerText = state.user.actionsCount;

    // Profile page section elements
    document.getElementById('profile-level-val').innerText = state.user.level;
    document.getElementById('profile-xp-total').innerText = state.user.exp;
    document.getElementById('profile-xp-percent').innerText = `${state.user.exp}%`;
    document.getElementById('profile-progress-fill').style.width = `${state.user.exp}%`;
    document.getElementById('profile-points-val').innerText = state.user.points;

    // Unlocked badges count
    const unlockedCount = state.badges.filter(b => b.unlocked).length;
    document.getElementById('profile-badges-count').innerText = unlockedCount;
}

function addRewards(expGained, pointsGained) {
    state.user.exp += expGained;
    state.user.points += pointsGained;
    state.user.actionsCount++;

    // Handle Level Up (Each level is 100 EXP)
    if (state.user.exp >= 100) {
        state.user.level += Math.floor(state.user.exp / 100);
        state.user.exp = state.user.exp % 100;
        
        // Level up effects
        setTimeout(() => {
            confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.4 }
            });
            alert(`🎉 PARABÉNS! Você subiu para o Nível Ecológico ${state.user.level}! Continue defendendo nossa cidade.`);
        }, 600);

        // Unlock Level 3 Badge
        if (state.user.level >= 3) {
            unlockBadge('bd-mestre');
        }
    }

    // Dynamic Leaderboard check (User climbs rank when points increase)
    const userRow = state.leaderboard.find(l => l.isUser);
    if (userRow) {
        userRow.score = state.user.points;
    }
    
    // Sort and re-rank leaderboard
    state.leaderboard.sort((a, b) => b.score - a.score);
    state.leaderboard.forEach((item, index) => {
        item.rank = index + 1;
    });

    saveStateToStorage();
    updateGamificationUI();
    renderLeaderboard();
    renderBadgesShowcase();

    // Sincroniza a pontuação do usuário no Supabase
    syncUserToLeaderboard();
}

function renderChallengesList() {
    const container = document.getElementById('challenges-list-container');
    container.innerHTML = '';

    state.challenges.forEach(ch => {
        const item = document.createElement('div');
        item.className = `challenge-item ${ch.completed ? 'completed' : ''}`;
        
        let icon = 'fa-arrow-right-to-bracket';
        if (ch.category === 'calculator') icon = 'fa-calculator';
        else if (ch.category === 'report') icon = 'fa-eye';
        else if (ch.category === 'video') icon = 'fa-play-circle';
        else if (ch.category === 'event') icon = 'fa-users';

        item.innerHTML = `
            <div class="challenge-info-col">
                <i class="fa-solid ${icon} challenge-icon"></i>
                <div class="challenge-title-row">
                    <h5>${ch.title}</h5>
                    <p class="challenge-desc-txt">${ch.desc}</p>
                    <span class="challenge-reward-badge">+${ch.exp} EXP</span>
                </div>
            </div>
            <div class="challenge-btn-col">
                ${ch.completed 
                    ? `<span class="txt-success"><i class="fa-solid fa-circle-check"></i> Feito</span>` 
                    : `<span class="txt-muted" style="font-size: 0.75rem;"><i class="fa-solid fa-clock"></i> Em progresso</span>`
                }
            </div>
        `;
        container.appendChild(item);
    });
}

function completeChallenge(category) {
    const ch = state.challenges.find(c => c.category === category);
    if (ch && !ch.completed) {
        ch.completed = true;
        addRewards(ch.exp, 0); // Give challenge EXP
        renderChallengesList();
    }
}

function renderBadgesShowcase() {
    const miniContainer = document.getElementById('mini-badges-container');
    const largeContainer = document.getElementById('badges-grid-container');
    
    miniContainer.innerHTML = '';
    largeContainer.innerHTML = '';

    // Mini badges header dropdown
    state.badges.forEach(bd => {
        if (bd.unlocked) {
            const mini = document.createElement('div');
            mini.className = 'badge-mini-item';
            mini.title = `${bd.title}: ${bd.desc}`;
            mini.innerHTML = `<i class="fa-solid ${bd.icon}"></i>`;
            miniContainer.appendChild(mini);
        }
    });

    // Large profile badges
    state.badges.forEach(bd => {
        const item = document.createElement('div');
        item.className = `badge-item-large ${bd.unlocked ? '' : 'locked'}`;
        item.setAttribute('data-tooltip', bd.unlocked ? `${bd.title}: ${bd.desc}` : 'Bloqueado: Complete eco-desafios.');
        
        item.innerHTML = `
            <div class="badge-icon-box">
                <i class="fa-solid ${bd.icon}"></i>
            </div>
            <span class="badge-title-lbl">${bd.title}</span>
        `;
        largeContainer.appendChild(item);
    });
}

function unlockBadge(id) {
    const badge = state.badges.find(b => b.id === id);
    if (badge && !badge.unlocked) {
        badge.unlocked = true;
        saveStateToStorage();
        renderBadgesShowcase();
        updateGamificationUI();
    }
}

function renderLeaderboard() {
    const container = document.getElementById('leaderboard-container');
    if (!container) return;
    container.innerHTML = '';

    state.leaderboard.forEach(row => {
        const item = document.createElement('div');
        item.className = `leaderboard-row ${row.isUser ? 'current-user' : ''}`;
        
        let rankClass = '';
        if (row.rank === 1) rankClass = 'rank-1';
        else if (row.rank === 2) rankClass = 'rank-2';
        else if (row.rank === 3) rankClass = 'rank-3';

        item.innerHTML = `
            <div class="leaderboard-user-col">
                <span class="leaderboard-rank ${rankClass}">${row.rank}º</span>
                <div class="leaderboard-avatar ${row.rank === 1 ? 'rank-1-avatar' : ''}">
                    <i class="fa-solid ${row.isUser ? 'fa-user-astronaut' : 'fa-user'}"></i>
                </div>
                <span class="leaderboard-username">${row.name} ${row.isUser ? ' (Você)' : ''}</span>
            </div>
            <div class="leaderboard-score-col">${row.score} pts</div>
        `;
        container.appendChild(item);
    });
}

// --- Community Events and Projects Module ---
function initEventsSystem() {
    renderEvents();

    // Modal proposal actions
    const openModalBtn = document.getElementById('btn-propose-event');
    const modal = document.getElementById('event-modal');
    const closeModalBtn = document.getElementById('btn-close-event-modal');
    const eventForm = document.getElementById('propose-event-form');

    openModalBtn.addEventListener('click', () => {
        modal.classList.add('open');
    });

    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('open');
    });

    eventForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('event-title').value;
        const rawDate = document.getElementById('event-date').value; // YYYY-MM-DD
        const time = document.getElementById('event-time').value;
        const location = document.getElementById('event-location').value;
        const desc = document.getElementById('event-desc').value;

        // Parse date for visual card badge
        const parsedDate = new Date(rawDate);
        const day = parsedDate.getDate().toString().padStart(2, '0');
        const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
        const month = months[parsedDate.getMonth()] || 'Jun';

        const newEvent = {
            id: 'ev-' + Date.now(),
            title,
            date: day,
            month,
            tag: 'Comunitário',
            time: `${time}`,
            location,
            desc,
            volunteers: 1
        };

        // Adiciona localmente com flag userSignedUp = true
        state.events.unshift({ ...newEvent, userSignedUp: true });
        saveStateToStorage();
        renderEvents();

        // Salva o evento assincronamente no Supabase
        saveEventToSupabase(newEvent);

        // Close modal and reset
        modal.classList.remove('open');
        eventForm.reset();

        // Rewards
        addRewards(60, 60);
        unlockBadge('bd-social');

        // Confetti
        confetti({
            particleCount: 80,
            spread: 50,
            origin: { y: 0.5 }
        });

        alert('Sucesso! Evento comunitário criado e divulgado. Você já está cadastrado como organizador/voluntário.');
    });
}

function renderEvents() {
    const container = document.getElementById('events-grid-container');
    container.innerHTML = '';

    if (state.events.length === 0) {
        container.innerHTML = `<p>Sem eventos programados no momento. Proponha um evento!</p>`;
        return;
    }

    state.events.forEach(ev => {
        const signupBtnLabel = ev.userSignedUp ? '<i class="fa-solid fa-circle-check"></i> Presença Confirmada' : '<i class="fa-solid fa-handshake"></i> Quero Ajudar';
        const signupBtnClass = ev.userSignedUp ? 'btn btn-success btn-sm' : 'btn btn-primary btn-sm';
        
        const card = document.createElement('div');
        card.className = 'card event-card';
        card.innerHTML = `
            <div class="event-card-header">
                <div class="event-date-badge">
                    <span class="event-date-day">${ev.date}</span>
                    <span class="event-date-month">${ev.month}</span>
                </div>
                <span class="event-tag">${ev.tag}</span>
            </div>
            
            <h4>${ev.title}</h4>
            
            <ul class="event-info-list">
                <li><i class="fa-regular fa-clock"></i> ${ev.time}</li>
                <li><i class="fa-solid fa-location-dot"></i> ${ev.location}</li>
            </ul>

            <p>${ev.desc}</p>

            <div class="event-card-footer">
                <span class="volunteer-count">
                    <i class="fa-solid fa-people-group"></i> 
                    <strong id="volunteers-val-${ev.id}">${ev.volunteers}</strong> voluntários confirmados
                </span>
                <button class="${signupBtnClass}" id="btn-signup-ev-${ev.id}" onclick="toggleEventSignup('${ev.id}')">
                    ${signupBtnLabel}
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

window.toggleEventSignup = async function(id) {
    const ev = state.events.find(e => e.id === id);
    if (!ev) return;

    const btn = document.getElementById(`btn-signup-ev-${ev.id}`);
    const countLabel = document.getElementById(`volunteers-val-${ev.id}`);

    if (ev.userSignedUp) {
        // Sign out
        ev.userSignedUp = false;
        ev.volunteers--;
        btn.innerHTML = `<i class="fa-solid fa-handshake"></i> Quero Ajudar`;
        btn.className = 'btn btn-primary btn-sm';
    } else {
        // Sign in
        ev.userSignedUp = true;
        ev.volunteers++;
        btn.innerHTML = `<i class="fa-solid fa-circle-check"></i> Presença Confirmada`;
        btn.className = 'btn btn-success btn-sm';
        
        // Reward user
        addRewards(30, 30);
        completeChallenge('event');
        unlockBadge('bd-social');

        confetti({
            particleCount: 40,
            spread: 30,
            origin: { y: 0.8 }
        });
    }

    countLabel.innerText = ev.volunteers;
    saveStateToStorage();

    // Sincroniza no Supabase
    try {
        await supabase
            .from('events')
            .update({ volunteers: ev.volunteers })
            .eq('id', id);
    } catch (err) {
        console.error('Erro ao atualizar voluntários no Supabase:', err);
    }
};
