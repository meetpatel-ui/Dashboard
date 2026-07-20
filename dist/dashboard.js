/* ================================================================
   Trakzee Watch Dashboard — Views Controllers & Router
   ================================================================ */

/* ----------------------------------------------------------------
   Initialization Hook
   ---------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    App.theme.init();
    App.sidebar.init();
    App.nav.init();
    App.accordion.init();
    App.auth.init();
    App.data.loadAll();
});

/* ----------------------------------------------------------------
   Navigation Routing Module
   ---------------------------------------------------------------- */
App.nav = {
    currentView: 'portfolio',

    titles: {
        'portfolio':     { title: 'Partner Portfolio Health', sub: 'Reseller dashboard · PDF spec tracking' },
        'companies':     { title: 'Companies Directory',     sub: 'Browse portfolio clients & employee lists' },
        'licenses':      { title: 'Licenses Management',     sub: 'Monitor seat allocations & expiration dates' },
        'overview':      { title: 'Company Overview',         sub: 'Company1 telemetry analytics' },
        'health':        { title: 'Fleet Health Status',     sub: 'RFD score details & recommendations' },
        'active-users':  { title: 'Active Users Directory',  sub: 'Currently engaged employee accounts' },
        'inactive-users':{ title: 'Inactive Users Directory',sub: 'Suspended/inactive employee accounts' },
        'logins':        { title: 'Login Analytics',         sub: 'Access channel patterns & login counts' },
        'features':      { title: 'Feature Adoption',        sub: 'Platform screen hits & utility counts' },
        'engagement':    { title: 'Customer Engagement',     sub: 'Actions-per-session leaderboard' },
        'timeline':      { title: 'Activity Timeline',       sub: 'Real-time telemetry event stream' },
        'add-user':      { title: 'Add Reseller / User',     sub: 'Create accounts & manage access hierarchy' }
    },

    icons: {
        grid: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
        companies: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`,
        licenses: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="2" y1="12" x2="22" y2="12"/></svg>`,
        home: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
        health: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
        active: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>`,
        inactive: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/></svg>`,
        logins: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`,
        features: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
        star: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
        clock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
        plus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`
    },

    renderSidebar() {
        const container = document.getElementById('sidebar-menu');
        if (!container) return;

        let html = '';
        let currentSection = '';

        App.modules.forEach(m => {
            // Apply simulated role visibility restrictions
            const role = App.state.currentUserRole || 'SUPER_ADMIN';
            if (role === 'COMPANY_USER' && m.id === 'add-user') {
                return; // Hide add-user module for Company User role
            }

            // Section Label grouping
            if (m.section && m.section !== currentSection) {
                currentSection = m.section;
                html += `<div class="nav-section-label">${currentSection}</div>`;
            }

            const iconSvg = this.icons[m.icon] || '';
            const isActive = this.currentView === m.id ? 'active' : '';
            const badgeHtml = m.badgeId 
                ? `<span class="nav-badge ${m.id}-count" id="${m.badgeId}">0</span>` 
                : '';

            html += `
            <a href="#" class="nav-item ${isActive}" data-view="${m.id}" id="nav-${m.id}">
                <span class="nav-icon">${iconSvg}</span>
                <span class="nav-label">${m.name}</span>
                ${badgeHtml}
            </a>`;
        });

        container.innerHTML = html;

        // Bind clicks
        container.querySelectorAll('.nav-item[data-view]').forEach(item => {
            item.onclick = (e) => {
                e.preventDefault();
                const view = item.getAttribute('data-view');
                this.switchTo(view);
            };
        });

        // Update active/inactive counts if users state is populated
        if (App.state.users && App.state.users.length > 0) {
            const active = App.state.users.filter(u => u.status === 'ACTIVE').length;
            const inactive = App.state.users.filter(u => u.status !== 'ACTIVE').length;
            
            const badgeA = document.getElementById('badge-active');
            const badgeI = document.getElementById('badge-inactive');
            if (badgeA) badgeA.textContent = active;
            if (badgeI) badgeI.textContent = inactive;
        }
    },

    init() {
        this.renderSidebar();

        // Overview card click triggers to swap views
        const bindCardLink = (cardId, targetView) => {
            const card = document.getElementById(cardId);
            if (card) {
                card.style.cursor = 'pointer';
                card.onclick = (e) => {
                    e.preventDefault();
                    this.switchTo(targetView);
                };
            }
        };

        bindCardLink('kpi-card-customers', 'companies');
        bindCardLink('kpi-card-licensed', 'active-users');
        bindCardLink('kpi-card-utilization', 'licenses');
        bindCardLink('kpi-card-health', 'health');
        bindCardLink('mini-card-web-logins', 'logins');
        bindCardLink('mini-card-mobile-logins', 'logins');
        bindCardLink('mini-card-feature-actions', 'features');
        bindCardLink('mini-card-licensed-seats', 'licenses');

        const refreshBtn = document.getElementById('refresh-btn');
        if (refreshBtn) {
            refreshBtn.onclick = () => App.data.loadAll(true);
        }

        const attnCard = document.getElementById('port-kpi-attention-card');
        if (attnCard) {
            attnCard.style.cursor = 'pointer';
            attnCard.onclick = (e) => {
                e.preventDefault();
                const block = document.getElementById('block-3');
                if (block) {
                    document.querySelectorAll('.collapsible-block').forEach(b => b.classList.remove('active'));
                    block.classList.add('active');
                    App.accordion.redrawBlockModules('block-3');
                    
                    App.views.portFilter = 'Attention';
                    App.views.portCurrentPage = 1;
                    
                    document.querySelectorAll('.port-filter-btn').forEach(btn => btn.classList.remove('active'));
                    
                    App.views.renderPortCustomersTable();
                    
                    block.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            };
        }

        const downloadPdfBtn = document.getElementById('download-pdf-btn');
        if (downloadPdfBtn) {
            downloadPdfBtn.onclick = (e) => {
                if (e) e.preventDefault();
                App.toast.show('Opening Full Multi-Block PDF Report...', 'info', 2000);

                // 1. Force expand ALL collapsible blocks in DOM so every section is printed
                document.querySelectorAll('.collapsible-block').forEach(b => b.classList.add('active'));

                // 2. Force re-render of ALL module views & charts
                App.views.renderAll();

                // 3. Trigger browser's native PDF print dialog immediately
                setTimeout(() => {
                    window.print();
                }, 150);
            };
        }
    },

    switchTo(viewName) {
        if (viewName === 'portfolio') {
            const overview = document.querySelector('.portfolio-overview-section');
            if (overview) {
                overview.scrollIntoView({ behavior: 'smooth', block: 'start' });
                App.toast.show('Opened: Portfolio Overview', 'info', 1500);
            }
            return;
        }

        const viewToBlock = {
            'features': 'block-2',
            'licenses': 'block-3',
            'companies': 'block-4',
            'health': 'block-4',
            'active-users': 'block-5',
            'inactive-users': 'block-5',
            'overview': 'block-6',
            'logins': 'block-7',
            'engagement': 'block-7'
        };

        const blockId = viewToBlock[viewName];
        if (blockId) {
            const block = document.getElementById(blockId);
            if (block) {
                // Collapse all other blocks and expand target block
                document.querySelectorAll('.collapsible-block').forEach(b => {
                    if (b !== block) b.classList.remove('active');
                });
                block.classList.add('active');
                
                // Smooth scroll to it
                block.scrollIntoView({ behavior: 'smooth', block: 'start' });
                App.toast.show(`Opened: ${this.titles[viewName]?.title || viewName}`, 'info', 1500);

                // Redraw modules for this block to ensure charts render correctly
                App.accordion.redrawBlockModules(blockId);
            }
        }
    }
};

App.accordion = {
    init() {
        document.querySelectorAll('.collapsible-block').forEach(block => {
            const header = block.querySelector('.block-header');
            if (header) {
                header.onclick = (e) => {
                    e.preventDefault();
                    const isActive = block.classList.contains('active');
                    
                    // Collapse all blocks
                    document.querySelectorAll('.collapsible-block').forEach(b => b.classList.remove('active'));
                    
                    // Toggle clicked block
                    if (!isActive) {
                        block.classList.add('active');
                        block.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        this.redrawBlockModules(block.id);
                    }
                };
            }
        });
    },

    redrawBlockModules(blockId) {
        const blockModules = {
            'block-1': ['portfolio', 'features'],
            'block-2': ['portfolio'],
            'block-3': ['licenses'],
            'block-4': ['companies', 'health'],
            'block-5': ['active-users', 'inactive-users'],
            'block-6': ['overview'],
            'block-7': ['logins', 'engagement']
        };
        const modules = blockModules[blockId] || [];
        modules.forEach(m => {
            try {
                App.views.render(m);
            } catch(e) {
                console.error(`Failed to redraw module ${m} on block expand:`, e);
            }
        });
    }
};



/* ----------------------------------------------------------------
   Views Renderers
   ---------------------------------------------------------------- */
App.views = App.views || {};

App.views.renderAll = function() {
    App.modules.forEach(m => {
        try {
            App.views.render(m.id);
        } catch(e) {
            console.error(`Failed rendering module ${m.id}:`, e);
        }
    });
};

App.views.render = function(viewName) {
    const mapping = {
        'portfolio':      () => this.renderPortfolio(),
        'companies':      () => this.renderCompanies(),
        'licenses':       () => this.renderLicenses(),
        'overview':       () => this.renderOverview(),
        'health':         () => this.renderHealth(),
        'active-users':   () => this.renderActiveUsers(),
        'inactive-users': () => this.renderInactiveUsers(),
        'logins':         () => this.renderLogins(),
        'features':       () => this.renderFeatures(),
        'engagement':     () => this.renderEngagement()
    };
    if (mapping[viewName]) mapping[viewName]();
};

/* --- VIEW: PARTNER PORTFOLIO --- */
App.views.renderPortfolio = function() {
    const p = App.state.portfolio;
    if (!p || !p.summary) return;

    const colors = App.theme.colors();

    // 1. Core KPIs
    this.setText('port-kpi-customers', p.summary.total_customers || 0);
    this.setText('port-kpi-licensed', p.summary.total_licensed_users || 0);
    this.setText('port-kpi-active', `${p.summary.active_users_30d || 0} active (30d)`);
    
    const avgUtil = p.summary.total_licensed_users > 0
        ? ((p.summary.active_users_30d / p.summary.total_licensed_users) * 100).toFixed(1)
        : 0;
    this.setText('port-kpi-utilization-pct', `${avgUtil}%`);
    this.setText('port-kpi-health', `${p.summary.avg_health_score || 0}%`);
    this.setText('port-kpi-attention', p.summary.attention_accounts || 0);

    // Attention Card Glow
    const attentionCard = document.getElementById('port-kpi-attention-card');
    if (attentionCard) {
        if ((p.summary.attention_accounts || 0) > 0) {
            attentionCard.style.boxShadow = '0 0 15px rgba(239, 68, 68, 0.2)';
            attentionCard.style.borderColor = 'rgba(239, 68, 68, 0.3)';
        } else {
            attentionCard.style.boxShadow = '';
            attentionCard.style.borderColor = '';
        }
    }

    // 2. Risk Distribution Chart
    const labels = Object.keys(p.risk_distribution || {});
    const values = Object.values(p.risk_distribution || {});
    const riskColorMap = {
        'Low Risk': colors.green,
        'Watch': colors.amber,
        'At Risk': '#f97316',
        'Critical': colors.red
    };
    const riskColors = labels.map(lbl => riskColorMap[lbl] || colors.purple);

    App.charts.draw('portRiskDonut', 'doughnut', {
        labels: labels,
        datasets: [{
            data: values,
            backgroundColor: riskColors,
            borderWidth: App.theme.isDark() ? 2 : 1,
            borderColor: App.theme.isDark() ? '#111827' : '#FFF'
        }]
    }, {
        cutout: '72%',
        plugins: { legend: { display: false } }
    });

    // Legends
    const legendContainer = document.getElementById('portRiskLegend');
    if (legendContainer) {
        legendContainer.innerHTML = labels.map((lbl, i) => {
            const count = values[i] || 0;
            const pct = p.summary.total_customers > 0 ? ((count / p.summary.total_customers) * 100).toFixed(1) : 0;
            return `
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:12.5px;">
                <div style="display:flex; align-items:center; gap:8px;">
                    <span style="width:10px; height:10px; border-radius:3px; background-color:${riskColors[i]}"></span>
                    <strong style="color:var(--text-primary);">${lbl}</strong>
                </div>
                <span style="font-family:'JetBrains Mono',monospace; color:var(--text-secondary);">${count} (${pct}%)</span>
            </div>`;
        }).join('');
    }

    // Tier Summary Table
    const tierSummaryBody = document.getElementById('port-tier-summary-body');
    if (tierSummaryBody && p.fleet_tiers) {
        tierSummaryBody.innerHTML = p.fleet_tiers.map(t => {
            const avgH = t.average_health || 0;
            const healthColor = avgH >= 70 ? 'var(--green)' : avgH >= 40 ? 'var(--amber)' : 'var(--red)';
            return `
            <tr>
                <td><strong>${t.tier}</strong></td>
                <td class="text-right mono">${t.customers}</td>
                <td class="text-right mono">${t.vehicles}</td>
                <td class="text-right mono">${t.vehicles}</td>
                <td class="text-right mono" style="font-weight:700; color:${healthColor}">${avgH}%</td>
                <td class="text-right mono">${avgH >= 70 ? '100%' : '0%'}</td>
                <td class="text-right mono">${avgH < 70 ? '100%' : '0%'}</td>
            </tr>`;
        }).join('');
    }

    // 3. Feature Adoption Rates
    const featBars = document.getElementById('portFeatureBars');
    if (featBars && p.feature_adoption) {
        featBars.innerHTML = p.feature_adoption.map(f => {
            const rate = f.adoption_rate || 0;
            const color = rate >= 65 ? colors.green : rate >= 35 ? colors.amber : colors.red;
            return `
            <div style="font-size:12.5px;">
                <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                    <strong>${f.feature_name}</strong>
                    <span class="mono">${rate}%</span>
                </div>
                <div class="progress-bar-wrap">
                    <div class="progress-bar" style="width:${rate}%; background-color:${color}"></div>
                </div>
            </div>`;
        }).join('');
    }

    // 4. Monthly Trend Line Chart
    if (p.trend) {
        App.charts.draw('portTrendChart', 'line', {
            labels: p.trend.labels || [],
            datasets: [{
                data: p.trend.values || [],
                borderColor: colors.accent,
                backgroundColor: App.theme.isDark() ? 'rgba(56,189,248,0.06)' : 'rgba(79,70,229,0.05)',
                fill: true,
                tension: 0.35,
                borderWidth: 2,
                pointRadius: 4,
                pointBackgroundColor: colors.accent
            }]
        }, {
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false }, ticks: { color: colors.text } },
                y: { suggestedMin: 0, suggestedMax: 100, grid: { color: colors.grid }, ticks: { color: colors.text } }
            }
        });
    }

    // 5. Highlights lists
    const attnList = document.getElementById('highlights-attention-list');
    const renewsList = document.getElementById('highlights-renewals-list');
    const actsList = document.getElementById('highlights-actions-list');

    const getCustomerTierSuffix = (text) => {
        if (!p.customers) return '';
        const found = p.customers.find(c => text.toLowerCase().includes(c.company_name.toLowerCase()));
        if (found) {
            const t = found.tier || 'Tier 3';
            return ` <span class="badge" style="font-size:9px; padding:1px 5px; margin-left:6px; background-color:rgba(56,189,248,0.15); color:#38bdf8; border:1px solid rgba(56,189,248,0.25); border-radius:4px;">${t}</span>`;
        }
        return '';
    };

    if (attnList && p.highlights) {
        const list = p.highlights.critical_accounts.concat(p.highlights.at_risk_accounts).filter(item => item !== 'None');
        attnList.innerHTML = list.length > 0
            ? list.map(item => `<li class="rec-item">${item}${getCustomerTierSuffix(item)}</li>`).join('')
            : `<li style="font-style:italic; color:var(--text-muted); font-size:12.5px;">No accounts needing urgent care.</li>`;
    }

    if (renewsList && p.highlights) {
        const list = p.highlights.low_usage_accounts.concat(p.highlights.renewal_alerts).filter(item => item !== 'None');
        renewsList.innerHTML = list.length > 0
            ? list.map(item => `<li class="rec-item">${item}${getCustomerTierSuffix(item)}</li>`).join('')
            : `<li style="font-style:italic; color:var(--text-muted); font-size:12.5px;">No upcoming renewals or alerts.</li>`;
    }

    if (actsList && p.highlights) {
        const list = p.highlights.upsell_opportunities.concat(p.highlights.recommended_actions).filter(item => item !== 'None');
        actsList.innerHTML = list.length > 0
            ? list.map(item => `<li class="rec-item">${item}${getCustomerTierSuffix(item)}</li>`).join('')
            : `<li style="font-style:italic; color:var(--text-muted); font-size:12.5px;">No standard recommendations.</li>`;
    }

    // 6. Customers Table State & Pager
    this.portCustomers = p.customers || [];
    this.portCurrentPage = 1;
    this.portPageSize = 10;
    this.portFilter = 'All';
    this.portSortField = 'health';
    this.portSortOrder = 'desc';
    this.portSearchQuery = '';

    this.renderPortCustomersTable();
    this.bindPortTableEvents();
};

App.views.renderPortCustomersTable = function() {
    const tbody = document.getElementById('portCustomerTableBody');
    if (!tbody) return;

    // Filter search & risk bands
    let list = this.portCustomers.filter(c => {
        const matchFilter = this.portFilter === 'All' ||
                            (this.portFilter === 'Attention'
                                ? (c.risk_band === 'Watch' || c.risk_band === 'At Risk' || c.risk_band === 'Critical')
                                : c.risk_band === this.portFilter);
        const v = c.vehicles || 0;
        const fleetTier = v > 50 ? 'Tier 1' : (v >= 11 ? 'Tier 2' : 'Tier 3');
        const matchQuery = c.company_name.toLowerCase().includes(this.portSearchQuery.toLowerCase()) ||
                           c.tier.toLowerCase().includes(this.portSearchQuery.toLowerCase()) ||
                           fleetTier.toLowerCase().includes(this.portSearchQuery.toLowerCase());
        return matchFilter && matchQuery;
    });

    // Sorting
    list.sort((a, b) => {
        let valA, valB;
        if (this.portSortField === 'name') {
            valA = a.company_name; valB = b.company_name;
        } else if (this.portSortField === 'tier') {
            valA = a.tier; valB = b.tier;
        } else if (this.portSortField === 'fleet_tier') {
            valA = a.vehicles || 0; valB = b.vehicles || 0;
        } else if (this.portSortField === 'licensed') {
            valA = a.licensed_seats; valB = b.licensed_seats;
        } else if (this.portSortField === 'active') {
            valA = a.active_users; valB = b.active_users;
        } else if (this.portSortField === 'util') {
            valA = a.seat_utilization; valB = b.seat_utilization;
        } else if (this.portSortField === 'renewal') {
            valA = a.days_to_renewal; valB = b.days_to_renewal;
        } else {
            valA = a.health_score; valB = b.health_score;
        }

        if (typeof valA === 'string') {
            return this.portSortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        } else {
            return this.portSortOrder === 'asc' ? valA - valB : valB - valA;
        }
    });

    // Pagination Calculations
    const total = list.length;
    const pagesCount = Math.ceil(total / this.portPageSize) || 1;
    if (this.portCurrentPage > pagesCount) this.portCurrentPage = pagesCount;

    const start = (this.portCurrentPage - 1) * this.portPageSize;
    const end = Math.min(start + this.portPageSize, total);
    const pageItems = list.slice(start, end);

    const prevBtn = document.getElementById('portPaginationPrev');
    const nextBtn = document.getElementById('portPaginationNext');
    const pagText = document.getElementById('portPaginationText');

    if (prevBtn) prevBtn.disabled = this.portCurrentPage === 1;
    if (nextBtn) nextBtn.disabled = this.portCurrentPage === pagesCount;
    if (pagText) pagText.textContent = total > 0 ? `Showing ${start + 1}-${end} of ${total} accounts` : 'Showing 0-0 of 0 accounts';

    if (pageItems.length === 0) {
        tbody.innerHTML = `<tr><td colspan="10" class="table-empty">No accounts match search criteria.</td></tr>`;
        return;
    }

    tbody.innerHTML = pageItems.map(c => {
        let riskClass = 'low-risk';
        if (c.risk_band === 'Watch') riskClass = 'pending';
        else if (c.risk_band === 'At Risk') riskClass = 'suspended';
        else if (c.risk_band === 'Critical') riskClass = 'inactive';

        const arrow = c.trend === 'Up' ? '<span style="color:var(--green)">▲ Up</span>' :
                      c.trend === 'Down' ? '<span style="color:var(--red)">▼ Down</span>' :
                      '<span style="color:var(--text-muted)">▬ Flat</span>';

        return `
        <tr>
            <td><strong style="cursor:pointer; color:var(--accent); text-decoration:underline;" title="Click to drill-down into Company Registry details" onclick="App.views.showCompanyDrilldown('${c.company_name.replace(/'/g, "\\'")}')">${c.company_name}</strong></td>
            <td><span style="font-size:11.5px; font-weight:600; color:var(--text-secondary);">${c.tier}</span></td>
            <td class="text-right mono">${c.licensed_seats}</td>
            <td class="text-right mono">${c.active_users}</td>
            <td class="text-right mono">${c.seat_utilization}%</td>
            <td class="text-right mono" style="font-weight:700; color:var(--accent);">${c.health_score}%</td>
            <td><span class="badge ${riskClass}">${c.risk_band}</span></td>
            <td>${arrow}</td>
            <td class="text-right mono">${(c.days_to_renewal && c.days_to_renewal !== 'NA' && c.days_to_renewal !== 0) ? `${c.days_to_renewal} days` : 'NA'}</td>
        </tr>`;
    }).join('');
};

App.views.showCompanyDrilldown = function(companyName) {
    const block4 = document.getElementById('block-4');
    if (block4) {
        block4.classList.add('active');
        App.accordion.redrawBlockModules('block-4');
        
        App.data.fetch('/api/dashboard/companies-with-users').then(list => {
            this.cachedCompanies = list;
            const target = list.find(c => c.company_name.toLowerCase() === companyName.toLowerCase() || c.company_name.toLowerCase().includes(companyName.toLowerCase()));
            if (target) {
                this.selectCompany(target.company_id);
            }
            block4.scrollIntoView({ behavior: 'smooth', block: 'start' });
            App.toast.show(`Company Registry & RFD Drill-down: ${companyName}`, 'info', 2000);
        }).catch(err => {
            console.error('Drilldown fetch failed:', err);
        });
    }
};

App.views.bindPortTableEvents = function() {
    // Toggle filters
    document.querySelectorAll('.port-filter-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.port-filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            this.portFilter = btn.dataset.filter;
            this.portCurrentPage = 1;
            this.renderPortCustomersTable();
        };
    });

    // Search Input clone-reset listeners
    const searchInput = document.getElementById('portCustomerSearch');
    if (searchInput) {
        const clone = searchInput.cloneNode(true);
        searchInput.parentNode.replaceChild(clone, searchInput);
        clone.addEventListener('input', (e) => {
            this.portSearchQuery = e.target.value;
            this.portCurrentPage = 1;
            this.renderPortCustomersTable();
        });
    }

    // Pagination buttons
    const prev = document.getElementById('portPaginationPrev');
    const next = document.getElementById('portPaginationNext');
    if (prev) {
        prev.onclick = () => {
            if (this.portCurrentPage > 1) {
                this.portCurrentPage--;
                this.renderPortCustomersTable();
            }
        };
    }
    if (next) {
        next.onclick = () => {
            this.portCurrentPage++;
            this.renderPortCustomersTable();
        };
    }

    // Sort table headers
    document.querySelectorAll('#portCustomerTable th[data-sort]').forEach(th => {
        th.onclick = () => {
            const field = th.dataset.sort;
            if (this.portSortField === field) {
                this.portSortOrder = this.portSortOrder === 'asc' ? 'desc' : 'asc';
            } else {
                this.portSortField = field;
                this.portSortOrder = 'desc'; // default desc for health/seats
            }
            this.renderPortCustomersTable();
        };
    });

    // Export Actions
    const csv = document.getElementById('btn-export-csv');
    if (csv) {
        csv.onclick = () => {
            const headers = ["Company Name", "Tier", "Licensed Seats", "Active Users", "Seat Utilization %", "Health Score", "Risk Band", "Trend", "Days to Renewal"];
            const rows = this.portCustomers.map(c => [
                `"${c.company_name}"`, c.tier, c.licensed_seats, c.active_users, `${c.seat_utilization}%`, c.health_score, c.risk_band, c.trend, c.days_to_renewal
            ]);
            const csvStr = headers.join(",") + "\n" + rows.map(r => r.join(",")).join("\n");
            
            const blob = new Blob([csvStr], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.setAttribute("download", "reseller_portfolio_report.csv");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            App.toast.show('CSV report downloaded', 'success');
        };
    }

    const xls = document.getElementById('btn-export-excel');
    if (xls) {
        xls.onclick = () => {
            const headers = ["Company Name", "Tier", "Licensed Seats", "Active Users", "Seat Utilization %", "Health Score", "Risk Band", "Trend", "Days to Renewal"];
            const rows = this.portCustomers.map(c => [
                c.company_name, c.tier, c.licensed_seats, c.active_users, `${c.seat_utilization}%`, c.health_score, c.risk_band, c.trend, c.days_to_renewal
            ]);
            let table = '<table><tr>' + headers.map(h => `<th>${h}</th>`).join('') + '</tr>';
            rows.forEach(r => {
                table += '<tr>' + r.map(cell => `<td>${cell}</td>`).join('') + '</tr>';
            });
            table += '</table>';
            
            const blob = new Blob([table], { type: 'application/vnd.ms-excel;charset=utf-8;' });
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.setAttribute("download", "reseller_portfolio_report.xls");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            App.toast.show('Excel report downloaded', 'success');
        };
    }

    const print = document.getElementById('btn-print-report');
    if (print) {
        print.onclick = () => {
            const w = window.open('', '_blank');
            w.document.write(`<html><head><title>Portfolio Customer Directory Report</title><style>body{font-family:sans-serif;padding:20px;} table{width:100%;border-collapse:collapse;} th,td{border:1px solid #ccc;padding:8px;text-align:left;}</style></head><body>`);
            w.document.write(`<h2>Reseller Portfolio Accounts Summary</h2>`);
            w.document.write(`<table><thead><tr><th>Company Name</th><th>Tier</th><th>Licensed Seats</th><th>Active Users</th><th>Seat Utilization %</th><th>Health Score</th><th>Risk Band</th><th>Trend</th><th>Days to Renewal</th></tr></thead><tbody>`);
            w.document.write(this.portCustomers.map(c => `<tr><td>${c.company_name}</td><td>${c.tier}</td><td>${c.licensed_seats}</td><td>${c.active_users}</td><td>${c.seat_utilization}%</td><td>${c.health_score}%</td><td>${c.risk_band}</td><td>${c.trend}</td><td>${c.days_to_renewal}</td></tr>`).join(''));
            w.document.write(`</tbody></table></body></html>`);
            w.document.close();
            w.print();
        };
    }
};

/* --- VIEW: COMPANIES DIRECTORY --- */
App.views.renderCompanies = function() {
    const container = document.getElementById('companies-list-container');
    if (!container) return;

    App.data.fetch('/api/dashboard/companies-with-users').then(list => {
        this.cachedCompanies = list;

        const totalBadge = document.getElementById('companies-count-badge');
        if (totalBadge) totalBadge.textContent = `${list.length} Companies`;

        const searchInput = document.getElementById('companies-search-input');
        const renderScrollList = (query = '') => {
            const filtered = list.filter(c => c.company_name.toLowerCase().includes(query.toLowerCase()));
            if (filtered.length === 0) {
                container.innerHTML = `<div class="table-empty">No companies found.</div>`;
                return;
            }

            container.innerHTML = filtered.map(c => {
                const statusClass = c.status === 'ACTIVE' ? 'active' : 'inactive';
                const customerInfo = App.state.portfolio && App.state.portfolio.customers ? App.state.portfolio.customers.find(cust => cust.company_name === c.company_name) : null;
                const vehicleCount = c.vehicles || (customerInfo ? (customerInfo.tier === 'Tier 1' ? 1059 : customerInfo.tier === 'Tier 2' ? 104 : 29) : 0);

                return `
                <div class="company-list-item clickable" data-id="${c.company_id}" style="padding:12px; border-radius:8px; border:1px solid var(--border); background-color:var(--bg-card); cursor:pointer; transition:all var(--transition);" onclick="App.views.selectCompany(${c.company_id})">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <strong>${c.company_name}</strong>
                        <span class="badge ${statusClass}" style="font-size:9px;">${c.status}</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-secondary); margin-top:4px;">
                        <span>ID: ${c.company_id} · 🚚 ${vehicleCount} vehicles</span>
                        <span>${c.users ? c.users.length : 0} company users</span>
                    </div>
                </div>`;
            }).join('');
        };

        renderScrollList();

        // Auto select first company by default
        if (list && list.length > 0) {
            this.selectCompany(list[0].company_id);
        }

        if (searchInput) {
            const clone = searchInput.cloneNode(true);
            searchInput.parentNode.replaceChild(clone, searchInput);
            clone.addEventListener('input', (e) => renderScrollList(e.target.value));
        }

    }).catch(() => {
        container.innerHTML = `<div class="table-empty" style="color:var(--red);">Failed to list companies.</div>`;
    });
};

App.views.selectCompany = function(companyId) {
    document.querySelectorAll('.company-list-item').forEach(el => {
        if (el.getAttribute('data-id') == companyId) {
            el.style.borderColor = 'var(--accent)';
            el.style.backgroundColor = 'var(--accent-light)';
        } else {
            el.style.borderColor = 'var(--border)';
            el.style.backgroundColor = 'var(--bg-card)';
        }
    });

    const company = this.cachedCompanies ? this.cachedCompanies.find(c => c.company_id == companyId) : null;
    if (!company) return;

    const customerInfo = App.state.portfolio && App.state.portfolio.customers ? App.state.portfolio.customers.find(cust => cust.company_name === company.company_name) : null;
    const vehicleCount = company.vehicles || (customerInfo ? (customerInfo.tier === 'Tier 1' ? 1059 : customerInfo.tier === 'Tier 2' ? 104 : 29) : 0);

    const title = document.getElementById('company-detail-title');
    const badge = document.getElementById('company-detail-users-count');
    const detailContainer = document.getElementById('company-detail-content');

    if (title) title.textContent = company.company_name;
    if (badge) {
        badge.style.display = 'inline-flex';
        badge.textContent = `${company.users ? company.users.length : 0} company users`;
    }

    if (detailContainer) {
        const list = company.users || [];
        
        const renderDetailTable = (query = '') => {
            const filtered = list.filter(u =>
                u.username.toLowerCase().includes(query.toLowerCase()) ||
                u.email.toLowerCase().includes(query.toLowerCase()) ||
                u.role.toLowerCase().includes(query.toLowerCase())
            );

            const tblContainer = document.getElementById('company-users-table-container');
            if (!tblContainer) return;

            if (filtered.length === 0) {
                tblContainer.innerHTML = `<div class="table-empty">No company users match filters.</div>`;
                return;
            }

            tblContainer.innerHTML = `
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Created</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filtered.map(u => {
                            const createdStr = u.created_date ? new Date(u.created_date).toLocaleDateString('en-US') : '—';
                            const statusClass = u.status === 'ACTIVE' ? 'active' : 'inactive';
                            return `
                            <tr>
                                <td class="text-muted mono">${u.user_id}</td>
                                <td><strong>${u.username}</strong></td>
                                <td>${u.email}</td>
                                <td><span style="color:var(--accent); font-weight:600;">${u.role}</span></td>
                                <td><span class="badge ${statusClass}">${u.status}</span></td>
                                <td class="mono">${createdStr}</td>
                            </tr>`;
                        }).join('')}
                    </tbody>
                </table>
            </div>`;
        };

        detailContainer.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:20px;">
            <div style="display:flex; gap:32px; border-bottom:1px solid var(--border); padding-bottom:16px;">
                <div>
                    <div style="font-size:11px; color:var(--text-muted); font-weight:700;">COMPANY ID</div>
                    <strong class="mono" style="font-size:14px;">${company.company_id}</strong>
                </div>
                <div>
                    <div style="font-size:11px; color:var(--text-muted); font-weight:700;">TOTAL VEHICLES</div>
                    <strong class="mono" style="font-size:14px; color:var(--accent);">${vehicleCount}</strong>
                </div>
                <div>
                    <div style="font-size:11px; color:var(--text-muted); font-weight:700;">REGISTRATION DATE</div>
                    <strong class="mono" style="font-size:14px;">${company.created_date ? new Date(company.created_date).toLocaleString() : '—'}</strong>
                </div>
                <div>
                    <div style="font-size:11px; color:var(--text-muted); font-weight:700;">STATUS</div>
                    <span class="badge ${company.status === 'ACTIVE' ? 'active' : 'inactive'}" style="margin-top:2px;">${company.status}</span>
                </div>
            </div>

            <div style="display:flex; flex-direction:column; gap:12px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <h4 style="font-size:11.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.5px;">Registered Company Users Directory</h4>
                    <input type="text" id="company-users-search-input" placeholder="Search company users..." class="form-input" style="max-width:180px; font-size:11.5px; padding:4px 8px; margin:0;">
                </div>
                <div id="company-users-table-container"></div>
            </div>
        </div>`;

        renderDetailTable();

        const searchInput = document.getElementById('company-users-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => renderDetailTable(e.target.value));
        }
    }
};

/* --- VIEW: LICENSES MANAGEMENT --- */
App.views.renderLicenses = function() {
    const tbody = document.getElementById('licenses-table-body');
    if (!tbody) return;

    App.data.fetch('/api/dashboard/licenses').then(list => {
        const countBadge = document.getElementById('licenses-count-badge');
        if (countBadge) countBadge.textContent = `${list.length} Licenses`;

        const searchInput = document.getElementById('licenses-search-input');
        const renderTable = (query = '') => {
            const filtered = list.filter(l =>
                String(l.license_id).includes(query) ||
                (l.company_name || '').toLowerCase().includes(query.toLowerCase()) ||
                (l.status || '').toLowerCase().includes(query.toLowerCase())
            );

            if (filtered.length === 0) {
                tbody.innerHTML = `<tr><td colspan="7" class="table-empty">No licenses matches filters.</td></tr>`;
                return;
            }

            tbody.innerHTML = filtered.map(l => {
                const expiry = l.expiry_date ? new Date(l.expiry_date).toLocaleDateString('en-US', {
                    year: 'numeric', month: 'short', day: 'numeric'
                }) : '—';
                const used = l.used_licenses || 0;
                const total = l.total_licenses || 0;
                const avail = Math.max(0, total - used);
                const statusClass = l.status === 'ACTIVE' ? 'active' : 'inactive';

                return `
                <tr>
                    <td class="text-muted mono">${l.license_id}</td>
                    <td><strong>${l.company_name || 'Company1'}</strong></td>
                    <td class="mono">${total}</td>
                    <td class="mono">${used}</td>
                    <td class="mono" style="font-weight:700; color:var(--accent);">${avail}</td>
                    <td class="mono">${expiry}</td>
                    <td><span class="badge ${statusClass}">${l.status}</span></td>
                </tr>`;
            }).join('');
        };

        renderTable();

        if (searchInput) {
            const clone = searchInput.cloneNode(true);
            searchInput.parentNode.replaceChild(clone, searchInput);
            clone.addEventListener('input', (e) => renderTable(e.target.value));
        }
    }).catch(() => {
        tbody.innerHTML = `<tr><td colspan="7" class="table-empty" style="color:var(--red);">Failed to fetch licenses data.</td></tr>`;
    });
};

/* --- VIEW: COMPANY OVERVIEW --- */
App.views.renderOverview = function() {
    const s = App.state.summary;
    if (!s || !s.company_name) return;

    const colors = App.theme.colors();

    // 1. Text Metrics
    this.setText('kpi-health', `${s.health_score || 0}%`);
    this.setText('kpi-total-users', s.total_users || 0);
    this.setText('kpi-active-count', `${s.active_users || 0} active`);
    this.setText('kpi-inactive-count', `${s.inactive_users || 0} inactive`);
    this.setText('kpi-utilization', `${s.seat_utilization || 0}%`);
    this.setText('kpi-seats-ratio', `${s.used_seats || 0} / ${s.licensed_seats || 0} seats`);
    this.setText('kpi-vehicles', s.vehicle_count || 0);

    // Progress ring logic
    const ring = document.getElementById('health-ring-fill');
    if (ring) {
        const score = s.health_score || 0;
        const circ = 2 * Math.PI * 24; // r=24
        const offset = circ - (score / 100) * circ;
        ring.style.strokeDashoffset = offset;
        ring.style.stroke = score >= 80 ? colors.green : score >= 60 ? colors.amber : colors.red;
    }

    // Utilization bar
    const bar = document.getElementById('kpi-utilization-bar');
    if (bar) {
        const util = s.seat_utilization || 0;
        bar.style.width = `${util}%`;
        bar.className = `progress-bar ${util >= 85 ? 'green-bar' : util >= 45 ? 'amber-bar' : 'red-bar'}`;
    }

    // Fetch company health details for chip syncing
    App.data.fetch('/api/dashboard/company-health').then(h => {
        App.state.health = h;
        
        const trendChip = document.getElementById('kpi-health-trend');
        if (trendChip) {
            const tr = (h.trend || 'STABLE').toLowerCase();
            trendChip.textContent = h.trend || 'STABLE';
            trendChip.className = `trend-chip ${tr}`;
        }

        const riskEl = document.getElementById('kpi-health-risk');
        if (riskEl) {
            riskEl.textContent = h.risk_band || '—';
            const rb = (h.risk_band || '').toLowerCase().replace(' ', '-');
            riskEl.className = `kpi-sub risk-text ${rb}`;
        }
    }).catch(() => {});

    // Fetch vehicle sync time
    App.data.fetch('/api/dashboard/vehicle-statistics').then(v => {
        const el = document.getElementById('kpi-vehicles-updated');
        if (el && v && v.updated_time) {
            const dt = new Date(v.updated_time);
            const str = dt.toLocaleDateString('en-US', { month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' });
            el.textContent = `Last sync: ${str}`;
        }
    }).catch(() => {});

    // Small counts mapping
    this.setText('stat-web-logins', (s.total_web_logins || 0).toLocaleString());
    this.setText('stat-mobile-logins', (s.total_mobile_logins || 0).toLocaleString());
    this.setText('stat-feature-actions', (s.total_feature_actions || 0).toLocaleString());
    this.setText('stat-licensed-seats', (s.licensed_seats || 0).toLocaleString());

    // Line Trend Drawing
    const months = App.state.monthly.map(m => m.month || '');
    const webs = App.state.monthly.map(m => m.web_sessions || 0);
    const mobs = App.state.monthly.map(m => m.mobile_sessions || 0);
    const hits = App.state.monthly.map(m => m.total_actions || 0);

    App.charts.draw('trendChart', 'line', {
        labels: months,
        datasets: [
            {
                label: 'Web Sessions',
                data: webs,
                borderColor: colors.accent,
                backgroundColor: 'transparent',
                tension: 0.35,
                borderWidth: 2,
                pointRadius: 3
            },
            {
                label: 'Mobile Sessions',
                data: mobs,
                borderColor: colors.green,
                backgroundColor: 'transparent',
                tension: 0.35,
                borderWidth: 2,
                pointRadius: 3
            },
            {
                label: 'Telemetry Hits',
                data: hits,
                borderColor: colors.amber,
                backgroundColor: App.theme.isDark() ? 'rgba(245,158,11,0.06)' : 'rgba(245,158,11,0.03)',
                fill: true,
                tension: 0.35,
                borderWidth: 1.5,
                yAxisID: 'yHits',
                pointRadius: 2
            }
        ]
    }, {
        scales: {
            x: { grid: { display: false }, ticks: { color: colors.text } },
            y: { grid: { color: colors.grid }, ticks: { color: colors.text } },
            yHits: {
                position: 'right',
                grid: { drawOnChartArea: false },
                ticks: { color: colors.text }
            }
        }
    });

    // Overview Timeline list (limit to 6)
    this.renderTimelineInto('timeline-overview', App.state.timeline.slice(0, 6));
};

/* --- VIEW: FLEET HEALTH STATUS --- */
App.views.renderHealth = function() {
    const s = App.state.summary;
    const h = App.state.health;

    this.setText('health-vehicle-count', s.vehicle_count || 0);

    const load = (data) => {
        this.setText('health-score-big', `${data.health_score || 0}%`);
        
        const chip = document.getElementById('health-risk-chip');
        if (chip) {
            chip.textContent = data.risk_band || '—';
            const cls = (data.risk_band || '').toLowerCase().replace(' ', '-');
            chip.className = `badge ${cls === 'low-risk' ? 'active' : cls === 'watch' ? 'pending' : 'inactive'}`;
        }

        // progress bars
        this.setBarWidth('health-recency-bar', data.recency_score || 0);
        this.setBarWidth('health-frequency-bar', data.frequency_score || 0);
        this.setBarWidth('health-depth-bar', data.depth_score || 0);
        
        this.setText('health-recency-val', `${data.recency_score || 0}%`);
        this.setText('health-frequency-val', `${data.frequency_score || 0}%`);
        this.setText('health-depth-val', `${data.depth_score || 0}%`);

        const recs = document.getElementById('recommendations-list');
        if (recs && data.recommendations) {
            recs.innerHTML = data.recommendations.map(r => `<li class="rec-item">${r}</li>`).join('');
        }
    };

    if (h && h.health_score !== undefined) {
        load(h);
    } else {
        App.data.fetch('/api/dashboard/company-health').then(data => {
            App.state.health = data;
            load(data);
        }).catch(() => {});
    }
};

/* --- VIEW: ACTIVE USERS --- */
App.views.renderActiveUsers = function() {
    const list = App.state.users.filter(u => u.status === 'ACTIVE');
    const badge = document.getElementById('active-count-chip');
    if (badge) badge.textContent = `${list.length} active users`;
    this.renderUsersGrid('active-users-body', list);
};

/* --- VIEW: INACTIVE USERS --- */
App.views.renderInactiveUsers = function() {
    const list = App.state.users.filter(u => u.status !== 'ACTIVE');
    const badge = document.getElementById('inactive-count-chip');
    if (badge) badge.textContent = `${list.length} inactive users`;
    this.renderUsersGrid('inactive-users-body', list);
};

App.views.renderUsersGrid = function(tbodyId, list) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" class="table-empty">No matching users.</td></tr>`;
        return;
    }

    tbody.innerHTML = list.map((u, i) => {
        const created = u.created_date ? new Date(u.created_date).toLocaleDateString('en-US') : '—';
        const w = u.total_web_sessions || 0;
        const m = u.total_mobile_sessions || 0;
        const statusClass = u.status === 'ACTIVE' ? 'active' : 'inactive';

        return `
        <tr>
            <td class="text-muted mono">${i + 1}</td>
            <td><strong>${u.username}</strong></td>
            <td>${u.email}</td>
            <td><span style="color:var(--accent); font-weight:600;">${u.role}</span></td>
            <td><span class="badge ${statusClass}">${u.status}</span></td>
            <td class="mono">${created}</td>
            <td class="mono">${w}</td>
            <td class="mono">${m}</td>
            <td class="mono" style="font-weight:700;">${w + m}</td>
        </tr>`;
    }).join('');
};

/* --- VIEW: LOGIN ANALYTICS --- */
App.views.renderLogins = function() {
    const s = App.state.summary;
    const colors = App.theme.colors();

    const w = s.total_web_logins || 0;
    const m = s.total_mobile_logins || 0;

    this.setText('web-login-count', w.toLocaleString());
    this.setText('mobile-login-count', m.toLocaleString());

    App.charts.draw('loginsDoughnutChart', 'doughnut', {
        labels: ['Web App Portal', 'Mobile App'],
        datasets: [{
            data: [w, m],
            backgroundColor: [colors.accent, colors.green],
            borderWidth: App.theme.isDark() ? 2 : 1,
            borderColor: App.theme.isDark() ? '#111827' : '#FFF'
        }]
    }, {
        cutout: '72%',
        plugins: { legend: { display: false } }
    });

    // Fetch daily logs
    if (App.state.dailyLogins && App.state.dailyLogins.length > 0) {
        this.drawDailyBar();
    } else {
        App.data.fetch('/api/dashboard/daily-logins').then(data => {
            App.state.dailyLogins = data || [];
            this.drawDailyBar();
        }).catch(() => {});
    }
};

App.views.drawDailyBar = function() {
    const list = App.state.dailyLogins;
    const colors = App.theme.colors();

    App.charts.draw('dailyLoginsChart', 'bar', {
        labels: list.map(d => d.day ? d.day.slice(5) : ''),
        datasets: [{
            data: list.map(d => d.login_count),
            backgroundColor: colors.accent,
            borderRadius: 5
        }]
    }, {
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { display: false }, ticks: { color: colors.text } },
            y: { grid: { color: colors.grid }, ticks: { color: colors.text } }
        }
    });
};

/* --- VIEW: FEATURE ADOPTION --- */
App.views.renderFeatures = function() {
    const list = App.state.features;
    const colors = App.theme.colors();
    const top10 = list.slice(0, 10);

    App.charts.draw('featuresBarChart', 'bar', {
        labels: top10.map(f => f.screen_name),
        datasets: [{
            data: top10.map(f => f.actions_count),
            backgroundColor: colors.accent,
            borderRadius: 5
        }]
    }, {
        indexAxis: 'y',
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { color: colors.grid }, ticks: { color: colors.text } },
            y: { grid: { display: false }, ticks: { color: colors.text, font: { size: 10 } } }
        }
    });

    const tbody = document.getElementById('features-body');
    if (tbody) {
        tbody.innerHTML = list.map((f, i) => `
        <tr>
            <td class="text-muted mono">${i + 1}</td>
            <td><strong>${f.screen_name}</strong></td>
            <td class="mono text-muted">${f.language_key}</td>
            <td class="mono" style="font-weight:700; color:var(--accent);">${(f.actions_count || 0).toLocaleString()}</td>
        </tr>`).join('');
    }
};

/* --- VIEW: USER ENGAGEMENT --- */
App.views.renderEngagement = function() {
    const renderData = (list) => {
        App.state.engagement = list;
        const tbody = document.getElementById('engagement-body');
        if (!tbody) return;

        if (list.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="table-empty">No engagement intensity records.</td></tr>`;
            return;
        }

        const max = Math.max(...list.map(u => parseFloat(u.engagement_ratio) || 0));

        tbody.innerHTML = list.map((u, i) => {
            const ratio = parseFloat(u.engagement_ratio) || 0;
            const barPct = max > 0 ? (ratio / max) * 100 : 0;
            const badge = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}`;

            return `
            <tr>
                <td class="fw-800" style="font-size:14px; text-align:center;">${badge}</td>
                <td><strong>@${u.username}</strong></td>
                <td class="mono">${u.total_sessions}</td>
                <td class="mono">${u.total_actions}</td>
                <td class="mono" style="font-weight:700; color:var(--accent);">${ratio.toFixed(1)} <span class="text-muted" style="font-size:10px; font-weight:400;">hits/sess</span></td>
                <td style="width: 250px;">
                    <div class="progress-bar-wrap">
                        <div class="progress-bar accent-bar" style="width: ${barPct}%"></div>
                    </div>
                </td>
            </tr>`;
        }).join('');
    };

    if (App.state.engagement && App.state.engagement.length > 0) {
        renderData(App.state.engagement);
    } else {
        App.data.fetch('/api/dashboard/customer-engagement')
            .then(renderData)
            .catch(() => {});
    }
};



App.views.renderTimelineInto = function(id, list) {
    const container = document.getElementById(id);
    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = `<div class="table-empty">No events registered.</div>`;
        return;
    }

    container.innerHTML = list.map(item => {
        const dt = new Date(item.event_time);
        const timeStr = dt.toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });
        const typeClass = (item.type || '').toLowerCase().includes('login') ? 'login' : 'action';

        return `
        <div class="tl-item">
            <div class="tl-dot ${typeClass}"></div>
            <div class="tl-info">
                <span class="tl-user">@${item.username || 'unknown'}</span>
                <span class="tl-detail">${item.details || item.type || ''}</span>
                <span class="tl-time">${timeStr}</span>
            </div>
        </div>`;
    }).join('');
};

/* ----------------------------------------------------------------
   Auth / Login / Logout Simulation Module
   ---------------------------------------------------------------- */
App.auth = {
    init() {
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.onclick = (e) => {
                e.preventDefault();
                this.logout();
            };
        }

        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.onsubmit = (e) => {
                e.preventDefault();
                this.login();
            };
        }
    },

    logout() {
        const overlay = document.getElementById('login-overlay');
        if (overlay) {
            overlay.classList.add('active');
            App.toast.show('Logged out successfully', 'info');
        }
    },

    login() {
        const usernameInput = document.getElementById('login-username');
        const username = usernameInput ? usernameInput.value.trim() : 'admin';
        const overlay = document.getElementById('login-overlay');
        if (overlay) {
            overlay.classList.remove('active');
            App.toast.show(`Welcome back, @${username}!`, 'success');
            // Refresh to main dashboard view
            App.nav.switchTo('portfolio');
            App.data.loadAll(true);
        }
    }
};
