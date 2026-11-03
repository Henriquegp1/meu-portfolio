// -- Animacao 1 --
document.addEventListener('DOMContentLoaded', () => {
    // ======================================================
    // DICIONÁRIO COM TODAS AS TRADUÇÕES
    // ======================================================
    const translations = {
        'pt': {
            'nav_about': 'Sobre Mim',
            'nav_projects': 'Projetos',
            'nav_skills': 'Habilidades',
            'nav_contact': 'Contato',
            'hero_greeting': 'Hello, World!',
            'hero_intro': 'Prazer, eu sou',
            'hero_bio': 'Desenvolvedor Python com foco em backend, automação e soluções que resolvem problemas reais com código limpo, escalável e funcional. Também estudo fundamentos de cloud computing e arquitetura em nuvem.',
            'about_title': 'Sobre Mim',
            'about_desc': 'Graduado em Análise e Desenvolvimento de Sistemas e atualmente cursando Ciência da Computação, desenvolvo soluções em Python com foco em <span class="highlight">backend, automação, integrações e sistemas</span> que resolvem problemas reais de forma prática e escalável.<br><br>Minha trajetória começou com scripts e automações simples e evoluiu para aplicações mais robustas, com arquitetura bem estruturada, APIs em FastAPI, comunicação em tempo real e processos orientados a produtividade e confiabilidade.<br><br>Além disso, estou ampliando meus estudos em cloud computing e fundamentos de arquitetura em nuvem, com foco em soluções mais modernas, escaláveis e preparadas para ambientes de produção.<br><br>Hoje busco atuar em projetos onde eu possa aplicar engenharia de software, boas práticas e visão de produto para criar soluções úteis, eficientes e preparadas para crescer junto com o negócio.',
            'studies_title': 'Formação e Estudos',
            'study1_title': 'Ciência da Computação',
            'study1_desc': 'Cursando Ciência da Computação, com foco em aprofundar fundamentos de algoritmos, arquitetura de software e desenvolvimento de soluções robustas.',
            'study2_title': 'Análise e Desenvolvimento de Sistemas',
            'study2_desc': 'Formação que consolidou minha base em lógica, programação, banco de dados, sistemas e desenvolvimento de software com visão prática.',
            'study3_title': 'Cloud e arquitetura em nuvem',
            'study3_desc': 'Estou ampliando meus estudos em cloud computing, infraestrutura em nuvem e arquitetura moderna para construir soluções mais escaláveis e preparadas para produção.',
            
            // TÍTULOS DOS PROJETOS (Corrigidos para 1 a 5)
            'projects_title': 'Meus Projetos',
            'project1_title': 'Overwatch Stadium',
            'project2_title': 'Web Scraper de Vagas',
            'project3_title': 'Site de Portfólio Pessoal',
            'project4_title': 'Pc Control Hub',
            'project5_title': 'AI Privacy Firewall',
            'project6_title': 'Match Alarm',

            'project1_desc': 'Plataforma desenvolvida em parceria para gerenciar um torneio de Overwatch 2 com 56 equipes. Back-end em FastAPI e PostgreSQL, autenticação JWT, chaveamento automático nos modelos eliminatório e suíço e registro dos resultados das partidas.',
            'project2_desc': 'Automatização em Python para coletar vagas de tecnologia, padronizar dados e facilitar a busca por oportunidades relevantes em tempo real.',
            'project3_desc': 'Portfolio profissional em HTML/CSS/JS com design responsivo, animações e deploy automatizado para apresentar projetos e trajetória técnica.',
            'project4_desc': 'Aplicativo desktop em Python para centralizar tarefas do sistema, automações e gerenciamento do ambiente Windows com interface intuitiva.',
            'project5_desc': 'Proxy que identifica dados pessoais, como CPF, e os substitui por identificadores temporários antes de enviar o texto a modelos de IA. Feito com Microsoft Presidio e Gemini, com recuperação controlada dos dados originais quando necessário.',
            'project6_desc': 'Ferramenta que monitora a tela com OpenCV e detecta a tela Partida Encontrada do Overwatch. Envia o alerta por WebSocket na rede local para um app Android, que toca um som e vibra mesmo em segundo plano. Publicada no GitHub com instalador para Windows.',
            
            'project_button': 'Ver no GitHub',
            'skills_title': 'Minhas Habilidades',
            'contact_title': 'Contato',
            'contact_subtitle': 'Disponível para oportunidades em desenvolvimento backend, automação e soluções em Python. Vamos conversar!',
            'cv_button': '<i class="fas fa-download"></i> Baixar Currículo',
            'desc_python': 'Python: Linguagem versátil, poderosa para backend, automação, ciência de dados e muito mais.',
            'desc_flask': 'Flask: Microframework web em Python, ideal para APIs e aplicações leves.',
            'desc_html5': 'HTML5: Estrutura fundamental para páginas web modernas e responsivas.',
            'desc_css3': 'CSS3: Estilização avançada, responsividade e animações para a web.',
            'desc_git': 'Git: Controle de versão distribuído, essencial para colaboração em projetos.',
            'desc_github': 'GitHub: Plataforma para hospedagem de código, colaboração e portfólio.',
            'desc_vscode': 'VS Code: Editor de código moderno, extensível e produtivo.',
            'desc_java': 'Java: Linguagem robusta, multiplataforma, muito usada em sistemas corporativos.',
            'desc_fastapi': 'FastAPI: Framework web moderno e de alta performance para construção de APIs em Python.',
            'desc_postgresql': 'PostgreSQL: Banco de dados relacional robusto, open-source e muito poderoso para aplicações complexas.',
            'desc_typescript': 'TypeScript: Superset do JavaScript que adiciona tipagem estática, trazendo mais segurança e escalabilidade ao código.',
            'desc_react': 'React: Biblioteca JavaScript para criação de interfaces de usuário dinâmicas e baseadas em componentes.',
            'desc_nextjs': 'Next.js: Framework React para produção, permitindo renderização do lado do servidor (SSR) e geração de sites estáticos (SSG).',
            'desc_tailwindcss': 'Tailwind CSS: Framework CSS utility-first para criação rápida e flexível de interfaces customizadas.',
            
            // DESCRIÇÕES LONGAS DO PAINEL DE PROJETOS
            'btn_saber_mais': 'Saber Mais',
            'details_1': 'Plataforma em produção com arquitetura robusta. Desenvolvi a API REST com FastAPI e PostgreSQL, gerenciando integrações assíncronas via Google Apps Script e geração automática de chaves (fase suíça e mata-mata). O frontend foi feito com Next.js, TypeScript e Tailwind CSS, incluindo autenticação JWT, proteção de rotas e webhooks seguros.',
            'details_2': 'O script automatiza a busca por oportunidades de emprego manipulando requisições HTTP e extraindo dados em formato JSON para facilitar a filtragem das melhores vagas de tecnologia.',
            'details_3': 'Construído do zero sem o uso de templates, focando em design responsivo, animações em JavaScript puro (como o efeito Matrix) e controle de versão eficiente integrado à Vercel.',
            'details_4': 'Ferramenta desktop robusta utilizando a interface gráfica do PySide6 conectada diretamente à API do Windows para executar tarefas de sistema e automações de baixo nível.',
            'details_5': 'Solução focada em segurança da informação. Utilizei Processamento de Linguagem Natural (NLP) via FastAPI para criar um proxy que anonimiza dados confidenciais antes que cheguem a modelos de inteligência artificial públicos.',
            'details_6': 'Aplicativo Windows que usa captura de tela, template matching com OpenCV e comunicação via WebSocket para detectar a tela “Partida Encontrada” do Overwatch e avisar celulares na mesma rede local com som e vibração mesmo em segundo plano.',
        },
        'en': {
            'nav_about': 'About Me',
            'nav_projects': 'Projects',
            'nav_skills': 'Skills',
            'nav_contact': 'Contact',
            'hero_greeting': 'Hello, World!',
            'hero_intro': 'Hi, I am',
            'hero_bio': 'Python developer focused on backend, automation, and solutions that solve real problems with clean, scalable, and functional code. I am also studying cloud computing fundamentals and cloud architecture.',
            'about_desc': 'Graduated in Systems Analysis and Development and currently studying Computer Science, I develop Python solutions focused on <span class="highlight">backend, automation, integrations, and systems</span> that solve real problems in a practical and scalable way.<br><br>My journey began with simple scripts and automations and evolved into more robust applications with clean architecture, FastAPI APIs, real-time communication, and processes built for productivity and reliability.<br><br>In addition, I am expanding my studies in cloud computing and cloud architecture fundamentals, with a focus on more modern, scalable solutions prepared for production environments.<br><br>Today I am looking for opportunities where I can apply software engineering, best practices, and product thinking to build useful, efficient solutions ready to grow with the business.',
            'studies_title': 'Education and Studies',
            'study1_title': 'Computer Science',
            'study1_desc': 'Studying Computer Science with a focus on deepening fundamentals in algorithms, software architecture, and building robust solutions.',
            'study2_title': 'Systems Analysis and Development',
            'study2_desc': 'This degree built my foundation in logic, programming, databases, systems, and practical software development.',
            'study3_title': 'Cloud and cloud architecture',
            'study3_desc': 'I am expanding my studies in cloud computing, cloud infrastructure, and modern architecture to build more scalable and production-ready solutions.',
            
            // TÍTULOS DOS PROJETOS (Corrigidos para 1 a 5)
            'projects_title': 'My Projects',
            'project1_title': 'Overwatch Stadium',
            'project2_title': 'Job Vacancy Scraper',
            'project3_title': 'Personal Portfolio Website',
            'project4_title': 'Pc Control Hub',
            'project5_title': 'AI Privacy Firewall',
            'project6_title': 'Match Alarm',

            'project1_desc': 'Platform built in partnership to manage an Overwatch 2 tournament with 56 teams. FastAPI and PostgreSQL back end, JWT authentication, automatic bracket generation for single-elimination and Swiss formats, and match result tracking.',
            'project2_desc': 'Python automation to collect tech job vacancies, standardize data, and make it easier to find relevant opportunities in real time.',
            'project3_desc': 'Professional portfolio built with HTML/CSS/JS, responsive design, animations, and automated deployment to present projects and technical background.',
            'project4_desc': 'Python desktop app to centralize system tasks, automations, and Windows environment management with an intuitive interface.',
            'project5_desc': 'Proxy that detects personal data, such as CPF tax IDs, and replaces it with temporary identifiers before text reaches AI models. Built with Microsoft Presidio and Gemini, with controlled recovery of the original data when needed.',
            'project6_desc': 'Tool that watches the screen with OpenCV and detects the Match Found screen of Overwatch. It sends the alert over WebSocket on the local network to an Android app, which plays a sound and vibrates even in the background. Published on GitHub with a Windows installer.',
            
            'project_button': 'View on GitHub',
            'skills_title': 'My Skills',
            'contact_title': 'Contact',
            'contact_subtitle': 'Available for opportunities in backend development, automation, and Python solutions. Let\'s talk!',
            'cv_button': '<i class="fas fa-download"></i> Download CV',
            'desc_python': 'Python: A versatile and powerful language for backend, automation, data science, and much more.',
            'desc_flask': 'Flask: A Python microframework, ideal for APIs and lightweight applications.',
            'desc_html5': 'HTML5: The fundamental structure for modern and responsive web pages.',
            'desc_css3': 'CSS3: Advanced styling, responsiveness, and animations for the web.',
            'desc_git': 'Git: A distributed version control system, essential for project collaboration.',
            'desc_github': 'GitHub: A platform for code hosting, collaboration, and portfolio management.',
            'desc_vscode': 'VS Code: A modern, extensible, and productive code editor.',
            'desc_java': 'Java: A robust, multi-platform language widely used in corporate systems.',
            'desc_fastapi': 'FastAPI: A modern, high-performance web framework for building APIs with Python.',
            'desc_postgresql': 'PostgreSQL: A powerful, open-source object-relational database system for complex applications.',
            'desc_typescript': 'TypeScript: A JavaScript superset that adds static typing, bringing more safety and scalability to the code.',
            'desc_react': 'React: A JavaScript library for building dynamic, component-based user interfaces.',
            'desc_nextjs': 'Next.js: A React framework for production, enabling server-side rendering (SSR) and static site generation (SSG).',
            'desc_tailwindcss': 'Tailwind CSS: A utility-first CSS framework for rapidly building custom user interfaces.',
            
            // DESCRIÇÕES LONGAS DO PAINEL DE PROJETOS
            'btn_saber_mais': 'Learn More',
            'details_1': 'Production platform with a robust architecture. I developed the REST API with FastAPI and PostgreSQL, managing asynchronous integrations via Google Apps Script and automatic bracket generation (Swiss stage and knockouts). The frontend was built with Next.js, TypeScript, and Tailwind CSS, including JWT authentication, route protection, and secure webhooks.',
            'details_2': 'The script automates the search for job opportunities by manipulating HTTP requests and extracting data in JSON format to facilitate the filtering of the best tech vacancies.',
            'details_3': 'Built from scratch without using templates, focusing on responsive design, pure JavaScript animations (like the Matrix effect), and efficient version control integrated with Vercel.',
            'details_4': 'Robust desktop tool using the PySide6 graphical interface connected directly to the Windows API to execute system tasks and low-level automations.',
            'details_5': 'Information security-focused solution. I used Natural Language Processing (NLP) via FastAPI to create a proxy that anonymizes sensitive data before it reaches public artificial intelligence models.',
            'details_6': 'Windows application that uses screen capture, OpenCV template matching, and WebSocket communication to detect the Overwatch “Match Found” screen and notify phones on the same local network with sound and vibration even in the background.',
        }
    };

    // ======================================================
    // FUNÇÕES QUE FAZEM A TRADUÇÃO ACONTECER
    // ======================================================
    const langSelector = document.querySelector('.language-selector');
    const langElements = document.querySelectorAll('[data-lang]');
    const allTranslatableElements = document.querySelectorAll('[data-key]');

    function translatePage(language) {
        document.documentElement.lang = language;
        allTranslatableElements.forEach(element => {
            const key = element.getAttribute('data-key');
            if (translations[language] && translations[language][key]) {
                element.innerHTML = translations[language][key];
            }
        });

        langElements.forEach(el => {
            el.classList.remove('active');
            if (el.getAttribute('data-lang') === language) {
                el.classList.add('active');
            }
        });
        
        localStorage.setItem('language', language);
        updateTitleDataText(language);

        // Controla as classes do 'toggle switch'
        if (langSelector) {
            if (language === 'en') {
                langSelector.classList.add('lang-en-active');
                langSelector.classList.remove('lang-pt-active');
            } else {
                langSelector.classList.add('lang-pt-active');
                langSelector.classList.remove('lang-en-active');
            }
        }
    }

    if (langSelector) {
        langSelector.addEventListener('click', (event) => {
            let target = event.target;
            if(target.tagName === 'I') {
                target = target.parentElement; // Clica no icone, pega o span
            }
            const selectedLang = target.getAttribute('data-lang');
            if (selectedLang) {
                translatePage(selectedLang);
            }
        });
    }

    const savedLang = localStorage.getItem('language') || 'pt';
    translatePage(savedLang);
    
    // Oculta títulos das seções antes da animação
    let aboutTitle = document.querySelector('#about h2');
    /* titulo sem digitacao */
    let projectsTitle = document.querySelector('#projects h2');
    /* titulo sem digitacao */
    let skillsTitle = document.querySelector('#skills h2');
    /* titulo sem digitacao */

    // --- HABILIDADES: seleção e painel de detalhes ---
    const skillsData = {
        python: { icon: '<i class="devicon-python-plain colored"></i>', desc_key: 'desc_python' },
        fastapi: { icon: '<i class="devicon-fastapi-plain colored"></i>', desc_key: 'desc_fastapi' },
        postgresql: { icon: '<i class="devicon-postgresql-plain colored"></i>', desc_key: 'desc_postgresql' },
        flask: { icon: '<i class="devicon-flask-original colored"></i>', desc_key: 'desc_flask' },
        typescript: { icon: '<i class="devicon-typescript-plain colored"></i>', desc_key: 'desc_typescript' },
        react: { icon: '<i class="devicon-react-original colored"></i>', desc_key: 'desc_react' },
        nextjs: { icon: '<i class="devicon-nextjs-plain colored" style="filter: invert(1);"></i>', desc_key: 'desc_nextjs' },
        tailwindcss: { icon: '<i class="devicon-tailwindcss-original colored"></i>', desc_key: 'desc_tailwindcss' },
        html5: { icon: '<i class="devicon-html5-plain colored"></i>', desc_key: 'desc_html5' },
        css3: { icon: '<i class="devicon-css3-plain colored"></i>', desc_key: 'desc_css3' },
        git: { icon: '<i class="devicon-git-plain colored"></i>', desc_key: 'desc_git' },
        github: { icon: '<i class="devicon-github-original colored"></i>', desc_key: 'desc_github' },
        vscode: { icon: '<i class="devicon-visualstudio-plain colored"></i>', desc_key: 'desc_vscode' },
        java: { icon: '<i class="devicon-java-plain colored"></i>', desc_key: 'desc_java' }
    };

    const habilidadesLista = document.querySelector('.habilidades-lista');
    const painelHab = document.getElementById('painel-habilidade');
    const painelIcone = document.getElementById('painel-icone');
    const painelDescricao = document.getElementById('painel-descricao');

    if (habilidadesLista && painelHab && painelIcone && painelDescricao) {
        habilidadesLista.querySelectorAll('.habilidade-item').forEach(item => {
            item.addEventListener('click', () => {
                habilidadesLista.querySelectorAll('.habilidade-item').forEach(i => i.classList.remove('selecionada'));
                item.classList.add('selecionada');
                const skill = item.getAttribute('data-skill');
                if (skillsData[skill]) {
                    painelIcone.innerHTML = skillsData[skill].icon;
                    const currentLang = document.documentElement.lang || 'pt';
                    const descKey = 'desc_' + skill; 
                    painelDescricao.textContent = translations[currentLang][descKey];
                    painelHab.style.display = 'flex';
                }
            });
        });
    }

    const style = document.createElement('style');
    style.innerHTML = `.habilidade-item.selecionada { border: 2px solid #e0a84a; background: rgba(224,168,74,0.12); box-shadow: 0 2px 12px #8a6a2e33; }`;
    document.head.appendChild(style);
    
    if (typeof AOS !== 'undefined') { AOS.init({ duration: 1000 }); }

    // Animação de digitação com loop (escreve e apaga)
    function typeLoopAnimation(element) {
        if (!element) return;
        const originalText = element.getAttribute('data-text');
        element.innerHTML = '';
        element.style.visibility = 'visible';
        let charIndex = 0;
        let isDeleting = false;
        function type() {
            if (charIndex === originalText.length && !isDeleting) {
                isDeleting = true;
                setTimeout(type, 3000);
                return;
            }
            if (charIndex === 0 && isDeleting) {
                isDeleting = false;
                setTimeout(type, 100);
                return;
            }
            charIndex += isDeleting ? -1 : 1;
            const textToShow = originalText.substring(0, charIndex);
            element.innerHTML = `${textToShow}<span class="blinking-cursor">|</span>`;
            const typeSpeed = isDeleting ? 100 : 150;
            setTimeout(type, typeSpeed);
        }
        type();
    }

    function typeOnceAnimation(element) {
        if (!element) return;
        if (element._typingTimeout) {
            clearTimeout(element._typingTimeout);
            element._typingTimeout = null;
        }
        const originalText = element.getAttribute('data-text');
        element.innerHTML = '<span class="blinking-cursor">|</span>';
        element.style.visibility = 'visible';
        let charIndex = 0;
        function type() {
            if (charIndex <= originalText.length) {
                const textToShow = originalText.substring(0, charIndex);
                element.innerHTML = `${textToShow}<span class="blinking-cursor">|</span>`;
                charIndex++;
                element._typingTimeout = setTimeout(type, 40);
            } else {
                element.innerHTML = `${originalText}<span class="blinking-cursor">|</span>`;
                element._typingTimeout = null;
            }
        }
        element._typingTimeout = setTimeout(type, 100);
    }

    function setupSectionTyping(sectionSelector, titleSelector) {
        return; // digitação desativada
        const section = document.querySelector(sectionSelector);
        const title = document.querySelector(titleSelector);
        if (!section || !title) return;
        let observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (!title._isTyping) {
                        title._isTyping = true;
                        typeOnceAnimation(title);
                    }
                } else {
                    if (title._typingTimeout) {
                        clearTimeout(title._typingTimeout);
                        title._typingTimeout = null;
                    }
                    title.innerHTML = '';
                    title._isTyping = false;
                }
            });
        }, { threshold: 0.1 });
        observer.observe(section);
    }

    const helloElement = document.getElementById('hello-world');
    if (helloElement) {
        const frases = ['Hello, World!', 'Programmer Back End', 'Enthusiast in Full-Stack'];
        let fraseIndex = 0;
        function typeLoopFrases(element) {
            const originalText = frases[fraseIndex];
            element.innerHTML = '';
            element.style.visibility = 'visible';
            let charIndex = 0;
            let isDeleting = false;
            function type() {
                if (charIndex === originalText.length && !isDeleting) {
                    isDeleting = true;
                    setTimeout(type, 2000);
                    return;
                }
                if (charIndex === 0 && isDeleting) {
                    isDeleting = false;
                    fraseIndex = (fraseIndex + 1) % frases.length;
                    setTimeout(() => typeLoopFrases(element), 400);
                    return;
                }
                charIndex += isDeleting ? -1 : 1;
                const textToShow = originalText.substring(0, charIndex);
                element.innerHTML = `${textToShow}<span class="blinking-cursor">|</span>`;
                const typeSpeed = isDeleting ? 80 : 120;
                setTimeout(type, typeSpeed);
            }
            type();
        }
        typeLoopFrases(helloElement);
    }

    if (savedLang === 'en') {
        if (aboutTitle) aboutTitle.setAttribute('data-text', 'About Me');
        setupSectionTyping('#about', '#about h2');
        if (projectsTitle) projectsTitle.setAttribute('data-text', 'My Projects');
        setupSectionTyping('#projects', '#projects h2');
        if (skillsTitle) skillsTitle.setAttribute('data-text', 'My Skills');
        setupSectionTyping('#skills', '#skills h2');
        let contactTitle = document.querySelector('#contact h2');
        if (contactTitle) contactTitle.setAttribute('data-text', 'Contact');
        setupSectionTyping('#contact', '#contact h2');
    } else {
        if (aboutTitle) aboutTitle.setAttribute('data-text', 'Sobre Mim');
        setupSectionTyping('#about', '#about h2');
        if (projectsTitle) projectsTitle.setAttribute('data-text', 'Meus Projetos');
        setupSectionTyping('#projects', '#projects h2');
        if (skillsTitle) skillsTitle.setAttribute('data-text', 'Minhas Habilidades');
        setupSectionTyping('#skills', '#skills h2');
        let contactTitle = document.querySelector('#contact h2');
        if (contactTitle) contactTitle.setAttribute('data-text', 'Contato');
        setupSectionTyping('#contact', '#contact h2');
    }

    function updateTitleDataText(language) {
        const titles = {
            pt: { about: 'Sobre Mim', projects: 'Meus Projetos', skills: 'Minhas Habilidades', contact: 'Contato' },
            en: { about: 'About Me', projects: 'My Projects', skills: 'My Skills', contact: 'Contact' }
        };
        const aboutTitle = document.querySelector('#about h2');
        const projectsTitle = document.querySelector('#projects h2');
        const skillsTitle = document.querySelector('#skills h2');
        const contactTitle = document.querySelector('#contact h2');

        if (aboutTitle) aboutTitle.setAttribute('data-text', titles[language].about);
        if (projectsTitle) projectsTitle.setAttribute('data-text', titles[language].projects);
        if (skillsTitle) skillsTitle.setAttribute('data-text', titles[language].skills);
        if (contactTitle) contactTitle.setAttribute('data-text', titles[language].contact);
    }

    // Animação de Código Matrix 
    function setupMatrix(canvasId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = 200;
        canvas.height = window.innerHeight;
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVXYZ1234567890@#$%^&*()';
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = [];
        for (let x = 0; x < columns; x++) { drops[x] = 1; }

        function draw() {
            ctx.fillStyle = 'rgba(15, 14, 18, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#8a6a2e';
            ctx.font = `${fontSize}px arial`;
            for (let i = 0; i < drops.length; i++) {
                const text = letters[Math.floor(Math.random() * letters.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) { drops[i] = 0; }
                drops[i]++;
            }
        }
        setInterval(draw, 40);
        window.addEventListener('resize', () => { canvas.height = window.innerHeight; });
    }
    setupMatrix('matrix-canvas-left');
    setupMatrix('matrix-canvas-right');

    function setupCascade(canvasId, color) {
        let flyingLetters = [];
        let mouse = { x: null, y: null };
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        function launchFlyingLetter(col, y) {
            const text = letters[Math.floor(Math.random() * letters.length)];
            let startX;
            if (canvasId === 'cascade-left') {
                startX = 0 + col * fontSize + 18;
            } else {
                startX = window.innerWidth - canvas.width + col * fontSize - 18;
            }
            flyingLetters.push({
                text, x: startX, y, alpha: 1, life: 0,
                vx: (mouse.x - startX) / 30 + (Math.random()-0.5)*2,
                vy: (mouse.y - y) / 30 + (Math.random()-0.5)*2
            });
        }
        
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = 110;
        canvas.height = window.innerHeight;
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVXYZ1234567890@#$%';
        const fontSize = 16;
        const columns = Math.floor(canvas.width / fontSize);
        const drops = [];
        const trailLength = 22;
        for (let x = 0; x < columns; x++) { drops[x] = Math.floor(Math.random() * canvas.height / fontSize); }

        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.font = `bold ${fontSize}px monospace`;
            
            if (mouse.x !== null && mouse.y !== null) {
                const near = (canvasId === 'cascade-left' && mouse.x < 120) || (canvasId === 'cascade-right' && mouse.x > window.innerWidth - 120);
                if (near && Math.random() > 0.85) {
                    const col = Math.floor(Math.random() * columns);
                    const y = (drops[col] - Math.floor(Math.random()*trailLength)) * fontSize;
                    if (y > 0 && y < canvas.height) { launchFlyingLetter(col, y); }
                }
            }

            for (let i = flyingLetters.length - 1; i >= 0; i--) {
                const l = flyingLetters[i];
                ctx.save();
                ctx.globalAlpha = l.alpha;
                ctx.shadowColor = color;
                ctx.shadowBlur = 8;
                ctx.fillStyle = color;
                ctx.font = `bold ${fontSize}px monospace`;
                ctx.fillText(l.text, l.x, l.y);
                ctx.restore();
                l.x += l.vx;
                l.y += l.vy;
                l.life++;
                l.alpha -= 0.025;
                if (l.life > 40 || l.alpha <= 0) flyingLetters.splice(i, 1);
            }

            for (let i = 0; i < drops.length; i++) {
                for (let j = 0; j < trailLength; j++) {
                    const text = letters[Math.floor(Math.random() * letters.length)];
                    ctx.globalAlpha = 1 - j / trailLength;
                    ctx.shadowColor = color;
                    ctx.shadowBlur = j === 0 ? 8 : 0;
                    ctx.fillStyle = color;
                    ctx.fillText(text, i * fontSize, (drops[i] - j) * fontSize);
                }
                drops[i]++;
                if (drops[i] * fontSize > canvas.height + trailLength * fontSize && Math.random() > 0.975) {
                    drops[i] = 0;
                }
            }
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
        }
        setInterval(draw, 60);
        window.addEventListener('resize', () => { canvas.height = window.innerHeight; });
    }
    setupCascade('cascade-left', '#e0a84a');
    setupCascade('cascade-right', '#8a6a2e');
    
    // ======================================================
    // SCROLL SPY (Destacar menu ao rolar)
    // ======================================================
    window.addEventListener('scroll', () => {
        let sections = document.querySelectorAll('section');
        let navLinks = document.querySelectorAll('nav ul li a');
        let currentId = '';

        sections.forEach(sec => {
            let top = window.scrollY;
            let offset = sec.offsetTop - 150;
            let height = sec.offsetHeight;
            let id = sec.getAttribute('id');
            if(top >= offset && top < offset + height) { currentId = id; }
        });

        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
            currentId = 'contact';
        }

        navLinks.forEach(link => {
            link.classList.remove('active-link');
            if(currentId && link.getAttribute('href').includes(currentId)) {
                link.classList.add('active-link');
            }
        });
    });

    // ======================================================
    // --- LÓGICA DO PAINEL DE PROJETOS ---
    // ======================================================
    const botoesSaberMais = document.querySelectorAll('.btn-saber-mais');
    const painelProjeto = document.getElementById('painel-projeto');
    const painelProjTitulo = document.getElementById('painel-projeto-titulo');
    const painelProjDescricao = document.getElementById('painel-projeto-descricao');
    const fecharPainelProj = document.getElementById('fechar-painel');

    botoesSaberMais.forEach(botao => {
        botao.addEventListener('click', () => {
            const projectId = botao.getAttribute('data-project');
            const lang = document.documentElement.lang || 'pt';

            const titleKey = `project${projectId}_title`;
            const detailsKey = `details_${projectId}`;

            if (translations[lang] && translations[lang][detailsKey]) {
                painelProjTitulo.innerHTML = translations[lang][titleKey];
                painelProjDescricao.innerHTML = translations[lang][detailsKey];
                painelProjeto.style.display = 'block';

                painelProjeto.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    });

    if (fecharPainelProj) {
        fecharPainelProj.addEventListener('click', () => {
            painelProjeto.style.display = 'none';
        });
    }

}); // <-- FIM DO ÚNICO DOMContentLoaded