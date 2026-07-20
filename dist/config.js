/* ================================================================
   Trakzee Watch Dashboard — Global Application Namespace & Config
   ================================================================ */

const App = {
    apiBase: '',        // Same-origin, relative calls
    charts: {},         // Chart.js instances keyed by canvas ID
    state: {            // Shared cached metrics
        summary: {},
        users: [],
        monthly: [],
        features: [],
        timeline: [],
        portfolio: {},
        dailyLogins: [],
        health: {},
        currentUserRole: 'SUPER_ADMIN',
    },
    formReady: false,       // Double-init form submission guards
    cachedCompanies: [],

    // Dynamic Modules driven by Fake Data
    modules: [
        { id: 'portfolio',      name: 'Partner Portfolio',    icon: 'grid',      section: 'Reseller Telematics' },
        { id: 'companies',      name: 'Companies Directory',   icon: 'companies', section: 'Reseller Telematics' },
        { id: 'licenses',       name: 'Licenses Management',   icon: 'licenses',  section: 'Reseller Telematics' },
        { id: 'overview',       name: 'Company Overview',      icon: 'home',      section: 'Company Telemetry' },
        { id: 'health',         name: 'Fleet Health Status',   icon: 'health',    section: 'Company Telemetry' },
        { id: 'active-users',   name: 'Active Users',          icon: 'active',    section: 'Company Telemetry', badgeId: 'badge-active' },
        { id: 'inactive-users', name: 'Inactive Users',        icon: 'inactive',  section: 'Company Telemetry', badgeId: 'badge-inactive' },
        { id: 'logins',         name: 'Login Analytics',       icon: 'logins',    section: 'Company Telemetry' },
        { id: 'features',       name: 'Feature Adoption',      icon: 'features',  section: 'Company Telemetry' },
        { id: 'engagement',     name: 'User Engagement',       icon: 'star',      section: 'Company Telemetry' }
    ]
};
