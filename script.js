/**
 * SKASkin Framework - Documentação Interativa
 * Funcionalidades completas para uma experiência moderna
 */

document.addEventListener('DOMContentLoaded', () => {
    initSidebar();
    initMobileMenu();
    initTabs();
    initCopyButtons();
    initSearch();
    initThemeToggle();
    initScrollSpy();
    initInteractiveDemos();
    initToastNotifications();
    initRippleEffect();
    initKeyboardShortcuts();
    initModal();
    animateOnScroll();
});

// ============================================
// Sidebar e Menu Mobile
// ============================================

function initSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;
    
    if (!document.querySelector('.mobile-menu-btn')) {
        const menuBtn = document.createElement('button');
        menuBtn.className = 'mobile-menu-btn';
        menuBtn.innerHTML = '☰';
        menuBtn.setAttribute('aria-label', 'Menu');
        
        document.body.insertBefore(menuBtn, document.body.firstChild);
        
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('open');
            menuBtn.classList.toggle('active');
            menuBtn.innerHTML = sidebar.classList.contains('open') ? '✕' : '☰';
        });
    }
    
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            const isClickInside = sidebar.contains(e.target) || 
                                  document.querySelector('.mobile-menu-btn')?.contains(e.target);
            if (!isClickInside && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
                const menuBtn = document.querySelector('.mobile-menu-btn');
                if (menuBtn) {
                    menuBtn.classList.remove('active');
                    menuBtn.innerHTML = '☰';
                }
            }
        }
    });
    
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('open');
            const menuBtn = document.querySelector('.mobile-menu-btn');
            if (menuBtn) {
                menuBtn.classList.remove('active');
                menuBtn.innerHTML = '☰';
            }
        }
    });
}

function initMobileMenu() {
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                const sidebar = document.querySelector('.sidebar');
                const menuBtn = document.querySelector('.mobile-menu-btn');
                if (sidebar) sidebar.classList.remove('open');
                if (menuBtn) {
                    menuBtn.classList.remove('active');
                    menuBtn.innerHTML = '☰';
                }
            }
        });
    });
}

// ============================================
// Sistema de Abas
// ============================================

function initTabs() {
    const tabs = document.querySelectorAll('.tab');
    const tabContent = document.querySelector('.tab-content');
    
    if (!tabs.length || !tabContent) return;
    
    const contents = {
        'Primeira Aba': `
            <h3>Conteúdo da Primeira Aba</h3>
            <p>Este é o conteúdo exibido quando a primeira aba está selecionada. As abas no SKASkin possuem transição suave e indicador animado.</p>
            <div class="code-demo">
                <pre><code>// Exemplo de uso do SKATabSelector
SKATabSelector tabSelector = new SKATabSelector();
tabSelector.BaseTabControl = meuTabControl;
tabSelector.RoundedTopTabs = true;
tabSelector.TabLabel = SKATabSelector.TabLabelStyle.IconAndText;</code></pre>
            </div>
        `,
        'Segunda Aba': `
            <h3>Conteúdo da Segunda Aba</h3>
            <p>As abas suportam ícones, texto e indicador animado. Você pode personalizar cores, altura e estilo das abas.</p>
            <div class="feature-list">
                <div class="feature-item"><span class="feature-icon">🎨</span><span>Cores personalizáveis via tema</span></div>
                <div class="feature-item"><span class="feature-icon">📱</span><span>Responsivo e adaptável</span></div>
                <div class="feature-item"><span class="feature-icon">⚡</span><span>Animações suaves e performáticas</span></div>
            </div>
        `,
        'Terceira Aba': `
            <h3>Conteúdo da Terceira Aba</h3>
            <p>O SKATabSelector também pode ser usado com abas arredondadas no topo (RoundedTopTabs) para um visual mais moderno.</p>
            <div class="stats-grid">
                <div class="stat-card"><div class="stat-number">99.9%</div><div class="stat-label">Performance</div></div>
                <div class="stat-card"><div class="stat-number">30+</div><div class="stat-label">Componentes</div></div>
                <div class="stat-card"><div class="stat-number">2</div><div class="stat-label">Temas</div></div>
            </div>
        `
    };
    
    const indicator = document.querySelector('.tab-indicator');
    
    function updateIndicator(activeTab) {
        if (!indicator) return;
        const tabRect = activeTab.getBoundingClientRect();
        const tabsRect = activeTab.parentElement.getBoundingClientRect();
        indicator.style.width = `${tabRect.width}px`;
        indicator.style.left = `${tabRect.left - tabsRect.left}px`;
    }
    
    function switchTab(tab) {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        updateIndicator(tab);
        
        const tabText = tab.textContent.trim();
        tabContent.style.opacity = '0';
        tabContent.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            tabContent.innerHTML = contents[tabText] || `<p>Conteúdo da aba "${tabText}".</p>`;
            tabContent.style.opacity = '1';
            tabContent.style.transform = 'translateY(0)';
        }, 150);
    }
    
    const activeTab = document.querySelector('.tab.active');
    if (activeTab && indicator) updateIndicator(activeTab);
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab));
    });
    
    window.addEventListener('resize', () => {
        const currentActive = document.querySelector('.tab.active');
        if (currentActive && indicator) updateIndicator(currentActive);
    });
}

// ============================================
// Botões de Copiar Código
// ============================================

function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const code = btn.getAttribute('data-code');
            if (code) {
                await copyToClipboard(code);
                showToast('Código copiado!', 'success');
                const originalText = btn.textContent;
                btn.textContent = '✓ Copiado!';
                btn.classList.add('copied');
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.classList.remove('copied');
                }, 2000);
            }
        });
    });
    
    document.querySelectorAll('pre').forEach(pre => {
        if (!pre.querySelector('.copy-code-btn')) {
            const code = pre.querySelector('code')?.textContent || pre.textContent;
            const copyBtn = document.createElement('button');
            copyBtn.className = 'copy-code-btn';
            copyBtn.innerHTML = '📋';
            copyBtn.addEventListener('click', async () => {
                await copyToClipboard(code);
                showToast('Código copiado!', 'success');
                copyBtn.innerHTML = '✓';
                setTimeout(() => copyBtn.innerHTML = '📋', 2000);
            });
            pre.style.position = 'relative';
            pre.appendChild(copyBtn);
        }
    });
}

async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        return true;
    }
}

// ============================================
// Sistema de Pesquisa
// ============================================

function initSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchResults = document.querySelector('.search-results');
    
    if (!searchInput || !searchResults) return;
    
    const sections = document.querySelectorAll('.section');
    const searchIndex = Array.from(sections).map(section => ({
        id: section.id,
        title: section.querySelector('h2')?.textContent || '',
        content: section.textContent.substring(0, 500)
    }));
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length < 2) {
            searchResults.classList.remove('active');
            return;
        }
        
        const results = searchIndex.filter(item => 
            item.title.toLowerCase().includes(query) || 
            item.content.toLowerCase().includes(query)
        );
        
        if (results.length === 0) {
            searchResults.innerHTML = '<div class="search-no-results">Nenhum resultado encontrado</div>';
            searchResults.classList.add('active');
            return;
        }
        
        searchResults.innerHTML = results.map(result => `
            <a href="#${result.id}" class="search-result-item" data-id="${result.id}">
                <div class="search-result-title">${highlightText(result.title, query)}</div>
                <div class="search-result-preview">${highlightText(result.content.substring(0, 100), query)}...</div>
            </a>
        `).join('');
        searchResults.classList.add('active');
        
        searchResults.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const id = item.getAttribute('data-id');
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                    searchResults.classList.remove('active');
                    searchInput.value = '';
                }
            });
        });
    });
    
    document.addEventListener('click', (e) => {
        if (!searchResults.contains(e.target) && e.target !== searchInput) {
            searchResults.classList.remove('active');
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
        }
        if (e.key === 'Escape') {
            searchInput.blur();
            searchResults.classList.remove('active');
        }
    });
}

function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

// ============================================
// Toggle de Tema
// ============================================

function initThemeToggle() {
    const themeBtn = document.querySelector('.theme-toggle');
    if (!themeBtn) return;
    
    const savedTheme = localStorage.getItem('ska-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeBtn.innerHTML = '☀️';
    }
    
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        themeBtn.innerHTML = isDark ? '☀️' : '🌙';
        localStorage.setItem('ska-theme', isDark ? 'dark' : 'light');
        showToast(isDark ? 'Tema escuro ativado' : 'Tema claro ativado', 'info');
    });
}

// ============================================
// Scroll Spy
// ============================================

function initScrollSpy() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    
    if (!sections.length) return;
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// Demonstrações Interativas
// ============================================

function initInteractiveDemos() {
    document.querySelectorAll('.btn, .list-item, .tab').forEach(el => {
        el.addEventListener('click', (e) => {
            if (el.classList.contains('btn') && !el.hasAttribute('disabled')) {
                const btnText = el.textContent.trim();
                showToast(`"${btnText}" clicado!`, 'success');
            }
        });
    });
    
    document.querySelectorAll('.list-item').forEach(item => {
        item.addEventListener('click', () => {
            const title = item.querySelector('.list-item-title')?.textContent || 'Item';
            showToast(`Selecionado: ${title}`, 'info');
            item.classList.add('selected');
            setTimeout(() => item.classList.remove('selected'), 300);
        });
    });
    
    const alertBtn = document.getElementById('showAlertBtn');
    if (alertBtn) {
        alertBtn.addEventListener('click', () => showModal('Informação', '<p>Este é um diálogo de exemplo do SKASkin Framework.</p>'));
    }
    
    const confirmBtn = document.getElementById('showConfirmBtn');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
            showModal('Confirmação', '<p>Tem certeza que deseja realizar esta ação?</p>', 
                () => showToast('Ação confirmada!', 'success'));
        });
    }
    
    const dialogCancel = document.querySelector('.dialog-cancel');
    const dialogConfirm = document.querySelector('.dialog-confirm');
    if (dialogCancel) dialogCancel.addEventListener('click', () => showToast('Ação cancelada', 'info'));
    if (dialogConfirm) dialogConfirm.addEventListener('click', () => showToast('Ação confirmada!', 'success'));
}

// ============================================
// Toast Notifications
// ============================================

let toastContainer = null;

function initToastNotifications() {
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }
}

function showToast(message, type = 'info') {
    if (!toastContainer) initToastNotifications();
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close">×</button>
    `;
    
    toastContainer.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    
    const timeout = setTimeout(() => closeToast(toast), 3000);
    toast.querySelector('.toast-close').addEventListener('click', () => {
        clearTimeout(timeout);
        closeToast(toast);
    });
}

function closeToast(toast) {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
}

// ============================================
// Efeito Ripple
// ============================================

function initRippleEffect() {
    document.addEventListener('click', (e) => {
        const target = e.target.closest('.btn, .list-item, .tab, .card');
        if (target && !target.classList.contains('no-ripple')) {
            createRipple(e, target);
        }
    });
}

function createRipple(event, element) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple-effect';
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    ripple.addEventListener('animationend', () => ripple.remove());
}

// ============================================
// Atalhos de Teclado
// ============================================

function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === '/') {
            e.preventDefault();
            showModal('Atalhos de Teclado', `
                <div class="shortcuts-grid">
                    <div class="shortcut-item"><kbd>Ctrl</kbd> + <kbd>K</kbd><span>Focar pesquisa</span></div>
                    <div class="shortcut-item"><kbd>Ctrl</kbd> + <kbd>F</kbd><span>Pesquisar</span></div>
                    <div class="shortcut-item"><kbd>G</kbd> + <kbd>H</kbd><span>Ir para início</span></div>
                    <div class="shortcut-item"><kbd>G</kbd> + <kbd>E</kbd><span>Ir para fim</span></div>
                    <div class="shortcut-item"><kbd>Esc</kbd><span>Fechar modais/pesquisa</span></div>
                    <div class="shortcut-item"><kbd>Ctrl</kbd> + <kbd>/</kbd><span>Mostrar este modal</span></div>
                </div>
            `);
        }
        
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
            e.preventDefault();
            document.querySelector('.search-input')?.focus();
        }
        
        if (e.key === 'h' && !e.ctrlKey && !e.altKey) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        if (e.key === 'e' && !e.ctrlKey && !e.altKey) {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }
        
        if (e.key === 'Escape') {
            document.querySelector('.search-results')?.classList.remove('active');
            document.querySelector('.modal-overlay')?.classList.remove('active');
            document.querySelector('.modal')?.classList.remove('active');
        }
    });
}

// ============================================
// Sistema de Modal
// ============================================

function initModal() {
    const overlay = document.querySelector('.modal-overlay');
    const modal = document.querySelector('.modal');
    
    if (!overlay || !modal) return;
    
    const closeModal = () => {
        overlay.classList.remove('active');
        modal.classList.remove('active');
    };
    
    overlay.addEventListener('click', closeModal);
    modal.querySelector('.modal-close')?.addEventListener('click', closeModal);
    modal.querySelector('.modal-cancel')?.addEventListener('click', closeModal);
    
    window.showModal = (title, content, onConfirm) => {
        modal.querySelector('.modal-title').textContent = title;
        modal.querySelector('.modal-content').innerHTML = content;
        overlay.classList.add('active');
        modal.classList.add('active');
        
        const confirmBtn = modal.querySelector('.modal-confirm');
        const newConfirmBtn = confirmBtn.cloneNode(true);
        confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
        
        newConfirmBtn.addEventListener('click', () => {
            if (onConfirm) onConfirm();
            closeModal();
        });
    };
}

// ============================================
// Animações ao Scroll
// ============================================

function animateOnScroll() {
    const elements = document.querySelectorAll('.card, .demo-container, .component-category, .color-grid');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '50px' });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
    
    const style = document.createElement('style');
    style.textContent = `.card.animated, .demo-container.animated, .component-category.animated, .color-grid.animated { opacity: 1 !important; transform: translateY(0) !important; }`;
    document.head.appendChild(style);
}

// ============================================
// Scroll Suave
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.pushState(null, null, targetId);
        }
    });
});

console.log('SKASkin Documentação - Modo interativo ativado');