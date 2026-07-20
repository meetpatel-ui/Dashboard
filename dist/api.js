/* ================================================================
   Trakzee Watch Dashboard — Centralized API & JSON Data Handler
   ================================================================ */

// ======================================================
// Global Variables
// ======================================================

let RawApiData = null;
let MockDB = null;

// ======================================================
// Build MockDB from dashboard_data.json
// ======================================================

function buildMockDB(apiPayload) {

    if (!apiPayload || !apiPayload.data) {
        throw new Error("Invalid dashboard_data.json");
    }

    const d = apiPayload.data;

    return {

        summary: {
            company_name: "Trakzee Reseller Portfolio",
            health_score: d.summary.portfolio_health_score,
            total_users: d.summary.licensed_users,
            active_users: d.summary.active_users,
            inactive_users: d.summary.licensed_users - d.summary.active_users,
            seat_utilization: d.summary.seat_utilization,
            used_seats: d.summary.active_users,
            licensed_seats: d.summary.licensed_users,
            vehicle_count: d.fleet_tiers.reduce((t, x) => t + x.vehicles, 0),
            total_web_logins: 0,
            total_mobile_logins: 0,
            total_feature_actions: d.feature_chart.reduce((t, x) => t + x.total_usage, 0)
        },

        users: d.customer_summary.rows.map(r => ({
            user_id: r.customer_id,
            username: r.company_name
                .toLowerCase()
                .replace(/[^a-z0-9]/g, "_") + "_admin",

            email:
                "admin@" +
                r.company_name
                    .toLowerCase()
                    .replace(/[^a-z0-9]/g, "") +
                ".com",

            role: "COMPANY_USER",

            status:
                r.active_users > 0
                    ? "ACTIVE"
                    : "INACTIVE",

            created_date: "2025-01-01",

            total_web_sessions: r.active_users * 10,

            total_mobile_sessions: r.active_users * 5
        })),

        monthly: d.monthly_trend || [],

        features: d.feature_chart.map(f => ({
            screen_name: f.module_name,
            language_key:
                "scr_" +
                f.module_name
                    .toLowerCase()
                    .replace(/[^a-z0-9]/g, "_"),
            actions_count: f.total_usage
        })),

        timeline: d.timeline_events || [],

        portfolio: {

            summary: {
                total_customers: d.summary.total_customers,
                total_licensed_users: d.summary.licensed_users,
                active_users_30d: d.summary.active_users,
                avg_health_score: d.summary.portfolio_health_score,
                attention_accounts: d.summary.accounts_needing_attention
            },

            risk_distribution: {
                "Low Risk": d.risk_distribution.low_risk,
                "Watch": d.risk_distribution.watch,
                "At Risk": d.risk_distribution.at_risk,
                "Critical": d.risk_distribution.critical
            },

            fleet_tiers: d.fleet_tiers,

            feature_adoption: d.feature_chart.map(f => ({
                feature_name: f.module_name,
                adoption_rate: f.adoption_pct
            })),

            customers: d.customer_summary.rows.map(r => ({
                company_name: r.company_name,
                tier: r.tier,
                licensed_seats: r.licensed_users,
                active_users: r.active_users,
                seat_utilization: r.seat_utilization,
                health_score: r.health_score,
                risk_band: r.risk_band,
                trend: r.trend,
                days_to_renewal:
                    r.days_to_renew === "NA"
                        ? 0
                        : Number(r.days_to_renew)
            }))
        },

        companies: d.customer_summary.rows.map(r => ({
            company_id: r.customer_id,
            company_name: r.company_name,
            status: "ACTIVE"
        })),

        licenses: d.customer_summary.rows.map(r => ({
            license_id: r.customer_id,
            company_name: r.company_name,
            total_licenses: r.licensed_users,
            used_licenses: r.active_users,
            expiry_date: "2028-12-31",
            status: "ACTIVE"
        })),

        health: {
            trend: "UP",
            risk_band: "Critical",
            health_score: d.summary.portfolio_health_score
        },

        vehicle_statistics: {
            updated_time:
                apiPayload.company?.last_updated ??
                apiPayload.timestamp
        },

        dailyLogins: d.daily_logins || [],

        engagement: d.customer_engagement || [],

        partners: d.partners || [],

        hierarchyTree: d.hierarchy || [],

        async fetch(url) {

            switch (url) {

                case "/api/dashboard/summary":
                    return this.summary;

                case "/api/dashboard/total-users":
                    return { users: this.users };

                case "/api/dashboard/monthly-logins":
                    return this.monthly;

                case "/api/dashboard/feature-usage":
                    return this.features;

                case "/api/dashboard/user-timeline":
                    return this.timeline;

                case "/api/dashboard/portfolio-health":
                    return this.portfolio;

                case "/api/dashboard/companies-with-users":
                    return this.companies;

                case "/api/dashboard/licenses":
                    return this.licenses;

                case "/api/dashboard/company-health":
                    return this.health;

                case "/api/dashboard/vehicle-statistics":
                    return this.vehicle_statistics;

                case "/api/dashboard/daily-logins":
                    return this.dailyLogins;

                case "/api/dashboard/customer-engagement":
                    return this.engagement;

                case "/api/dashboard/hierarchy/partners":
                    return this.partners;

                case "/api/dashboard/hierarchy/tree":
                    return this.hierarchyTree;

                default:
                    throw new Error("Unknown API : " + url);
            }

        },

        async post(url, body) {
            return {
                success: true,
                message: "Operation completed successfully"
            };
        }

    };

}

// ======================================================
// Load dashboard_data.json
// ======================================================

async function loadDashboardData() {

    try {

        const response = await fetch("dashboard_data.json");

        RawApiData = await response.json();

        MockDB = buildMockDB(RawApiData);

        console.log("Dashboard JSON Loaded");

        if (
            typeof App !== "undefined" &&
            App.data &&
            typeof App.data.loadAll === "function"
        ) {
            App.data.loadAll();
        }

    } catch (err) {

        console.error("Unable to load dashboard_data.json");

        console.error(err);

    }

}

// Auto Load
loadDashboardData();

/**
 * Common generateJsonAjax method for calling single backend endpoint in JSON format
 * @param {string} endpoint - API endpoint URI (defaults to /api/v1/dashboard/full-telemetry)
 * @param {object} options - HTTP request options (method, headers, body)
 * @returns {Promise<object>} JSON response object
 */
async function generateJsonAjax(endpoint = '/api/v1/dashboard/full-telemetry', options = {}) {
    const defaultHeaders = {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    };
    
    const config = {
        method: options.method || 'GET',
        headers: { ...defaultHeaders, ...options.headers },
        body: options.body ? JSON.stringify(options.body) : null
    };

    try {
        const response = await fetch(endpoint, config);
        if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        return await response.json();
    } catch (error) {
        console.warn(`generateJsonAjax falling back to api_schema_spec.json:`, error.message);
        const specRes = await fetch('api_schema_spec.json');
        return await specRes.json();
    }
}

// Common alias function callAjax
const callAjax = generateJsonAjax;

// Expose globally for single screen usage
window.generateJsonAjax = generateJsonAjax;
window.callAjax = callAjax;
App.api = App.api || {};
App.api.generateJsonAjax = generateJsonAjax;
App.api.callAjax = callAjax;

App.data = {
    async fetch(url) {
        if (typeof MockDB !== 'undefined') {
            return MockDB.fetch(url);
        }
        const res = await fetch(`${App.apiBase}${url}`);
        if (!res.ok) throw new Error(`Fetch ${url} failed: status ${res.status}`);
        return res.json();
    },

    async post(url, body) {
        if (typeof MockDB !== 'undefined') {
            return MockDB.post(url, body);
        }
        const res = await fetch(`${App.apiBase}${url}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        return res.json();
    },

    async loadAll(isRefresh = false) {
        if (App.loader && App.loader.start) App.loader.start();
        const refreshBtn = document.getElementById('refresh-btn');
        if (refreshBtn) refreshBtn.classList.add('spinning');

        if (isRefresh && App.toast) App.toast.show('Fetching metrics updates...', 'info', 1500);

        try {
            const [summary, users, monthly, features, timeline, portfolio] = await Promise.all([
                this.fetch('/api/dashboard/summary'),
                this.fetch('/api/dashboard/total-users'),
                this.fetch('/api/dashboard/monthly-logins'),
                this.fetch('/api/dashboard/feature-usage'),
                this.fetch('/api/dashboard/user-timeline'),
                this.fetch('/api/dashboard/portfolio-health'),
            ]);

            App.state.summary = summary || {};
            App.state.users = (users && users.users) ? users.users : [];
            App.state.monthly = monthly || [];
            App.state.features = features || [];
            App.state.timeline = timeline || [];
            App.state.portfolio = portfolio || {};

            if (App.nav && App.nav.renderSidebar) App.nav.renderSidebar();

            const sub = document.getElementById('header-view-subtitle');
            if (sub && App.nav) {
                const currentView = App.nav.currentView;
                const meta = (App.nav.titles && App.nav.titles[currentView]) || {};
                let baseSub = meta.sub || '';
                sub.textContent = baseSub;
            }

            if (App.views && App.views.renderAll) {
                App.views.renderAll();
            } else if (App.views && App.views.render && App.nav) {
                App.views.render(App.nav.currentView);
            }
            if (isRefresh && App.toast) App.toast.show('Metrics refreshed successfully', 'success', 2000);

        } catch (e) {
            console.error('Error during data loadAll:', e);
            if (App.toast) App.toast.show('Unable to sync telemetry endpoints', 'error');
        } finally {
            if (App.loader && App.loader.done) App.loader.done();
            if (refreshBtn) refreshBtn.classList.remove('spinning');
        }
    }
};