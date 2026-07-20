/* ================================================================
   Trakzee Watch Dashboard — Layout, Theme, Loader & Toast Utilities
   ================================================================ */

App.theme = {
    init() {
        const saved = localStorage.getItem('dashboard_theme') || 'dark';
        if (saved === 'dark') {
            document.body.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
        }
        this.updateThemeToggleIcon();

        const btn = document.getElementById('theme-toggle');
        if (btn) {
            btn.onclick = () => {
                document.body.classList.toggle('dark-theme');
                const isDark = document.body.classList.contains('dark-theme');
                localStorage.setItem('dashboard_theme', isDark ? 'dark' : 'light');
                this.updateThemeToggleIcon();
                App.charts.refreshAll();
            };
        }
    },

    isDark() {
        return document.body.classList.contains('dark-theme');
    },

    updateThemeToggleIcon() {
        const btn = document.getElementById('theme-toggle');
        if (!btn) return;
        
        if (this.isDark()) {
            btn.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                </svg>`;
        } else {
            btn.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>`;
        }
    },

    colors() {
        const dark = this.isDark();
        return {
            text:    dark ? '#94A3B8' : '#475569',
            grid:    dark ? '#1F2937' : '#E2E8F0',
            accent:  dark ? '#38BDF8' : '#4F46E5',
            green:   '#10B981',
            amber:   '#F59E0B',
            red:     '#EF4444',
            purple:  '#9333EA',
        };
    }
};

App.sidebar = {
    open: true,

    init() {
        const toggle = document.getElementById('sidebar-toggle');
        if (toggle) {
            toggle.onclick = () => {
                this.open = !this.open;
                const layout = document.getElementById('app-layout');
                if (this.open) {
                    layout.classList.remove('sidebar-collapsed');
                } else {
                    layout.classList.add('sidebar-collapsed');
                }
            };
        }
    }
};

App.loader = {
    start() {
        const loader = document.getElementById('top-loader');
        if (loader) loader.className = 'top-loader loading';
    },
    done() {
        const loader = document.getElementById('top-loader');
        if (loader) {
            loader.className = 'top-loader done';
            setTimeout(() => {
                if (loader) loader.className = 'top-loader';
            }, 400);
        }
    }
};

App.toast = {
    show(msg, type = 'info', duration = 4000) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const icons = { success: '✓', error: '✗', info: 'ℹ' };
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ'}</span><span>${msg}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }
};

// UI DOM Helpers
App.views = App.views || {};
App.views.setText = function(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
};
App.views.setBarWidth = function(id, val) {
    const el = document.getElementById(id);
    if (el) el.style.width = `${Math.min(100, Math.max(0, val))}%`;
};
