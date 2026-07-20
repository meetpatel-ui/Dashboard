/* ================================================================
   Trakzee Watch Dashboard — Chart.js Drawing Wrappers
   ================================================================ */

App.charts = {
    draw(id, type, data, options = {}) {
        if (this[id]) {
            try { this[id].destroy(); } catch(e) {}
            delete this[id];
        }

        const ctx = document.getElementById(id);
        if (!ctx) return;

        const colors = App.theme.colors();
        const baseOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: colors.text,
                        font: { family: 'Inter', size: 11, weight: 500 }
                    }
                }
            },
            ...options
        };

        const chartInstance = new Chart(ctx, {
            type,
            data,
            options: baseOptions
        });
        
        this[id] = chartInstance;
        return chartInstance;
    },

    refreshAll() {
        App.views.render(App.nav.currentView);
    }
};
