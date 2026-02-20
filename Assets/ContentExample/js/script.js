/**
 * Script avanzado para el servidor HTTP local
 * Funcionalidades interactivas y pruebas
 */

// ============================================
// MONITOR DEL SERVIDOR
// ============================================

class ServerMonitor {
    constructor() {
        this.startTime = Date.now();
        this.requestCount = 0;
        this.isOnline = true;
    }

    getUptime() {
        const elapsed = Date.now() - this.startTime;
        const seconds = Math.floor((elapsed / 1000) % 60);
        const minutes = Math.floor((elapsed / (1000 * 60)) % 60);
        const hours = Math.floor((elapsed / (1000 * 60 * 60)) % 24);
        return `${hours}h ${minutes}m ${seconds}s`;
    }

    checkServerStatus() {
        fetch('http://127.0.0.1:8080/', { method: 'HEAD' })
            .then(response => {
                this.isOnline = true;
                console.log('✓ Servidor online');
            })
            .catch(() => {
                this.isOnline = false;
                console.warn('✗ Servidor offline');
            });
    }

    logStatus() {
        console.log(`
        ╔═════════════════════════════════════╗
        ║   ESTADO DEL SERVIDOR HTTP LOCAL    ║
        ╠═════════════════════════════════════╣
        ║ Estado: ${this.isOnline ? '✓ Online' : '✗ Offline'}
        ║ Uptime: ${this.getUptime()}
        ║ URL: http://127.0.0.1:8080
        ║ Requests: ${this.requestCount}
        ╚═════════════════════════════════════╝
        `);
    }
}

// Instancia global del monitor
const monitor = new ServerMonitor();

// ============================================
// PRUEBAS DE CONECTIVIDAD
// ============================================

async function testConnectivity() {
    console.group('🧪 Prueba de Conectividad');

    try {
        // Test básico
        const response = await fetch('http://127.0.0.1:8080/');
        console.log(`✓ Conexión establecida`);
        console.log(`✓ Status: ${response.status}`);
        console.log(`✓ Content-Type: ${response.headers.get('content-type')}`);

        // Test de MIME types
        const tests = [
            { path: '/', expected: 'text/html' },
            { path: '/style.css', expected: 'text/css' },
            { path: '/script.js', expected: 'application/javascript' },
        ];

        for (const test of tests) {
            const res = await fetch(`http://127.0.0.1:8080${test.path}`, { method: 'HEAD' });
            const contentType = res.headers.get('content-type');
            console.log(`${contentType ? '✓' : '✗'} ${test.path}: ${contentType}`);
        }

        monitor.checkServerStatus();
    } catch (error) {
        console.error('✗ Error de conectividad:', error.message);
    }

    console.groupEnd();
}

// ============================================
// PERFORMANCE MONITORING
// ============================================

class PerformanceMonitor {
    constructor() {
        this.metrics = {};
    }

    startTimer(label) {
        this.metrics[label] = performance.now();
    }

    endTimer(label) {
        if (!this.metrics[label]) {
            console.warn(`Timer "${label}" no iniciado`);
            return;
        }

        const elapsed = performance.now() - this.metrics[label];
        console.log(`⏱️  ${label}: ${elapsed.toFixed(2)}ms`);
        return elapsed;
    }

    logPageMetrics() {
        const navigation = performance.getEntriesByType('navigation')[0];
        if (navigation) {
            console.log(`
            📊 Page Performance Metrics:
            • DNS: ${navigation.domainLookupEnd - navigation.domainLookupStart}ms
            • TCP: ${navigation.connectEnd - navigation.connectStart}ms
            • TTFB: ${navigation.responseStart - navigation.requestStart}ms
            • DOM Interactive: ${navigation.domInteractive - navigation.fetchStart}ms
            • DOM Complete: ${navigation.domComplete - navigation.fetchStart}ms
            • Load Complete: ${navigation.loadEventEnd - navigation.fetchStart}ms
            `);
        }
    }
}

const perfMonitor = new PerformanceMonitor();

// ============================================
// GEOLOCALIZACIÓN (Mock)
// ============================================

class LocationService {
    getMockLocation() {
        return {
            latitude: 40.7128,
            longitude: -74.0060,
            city: 'New York',
            country: 'USA'
        };
    }

    requestLocation() {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    console.log('📍 Ubicación:', position.coords);
                },
                (error) => {
                    console.log('📍 Mock Location:', this.getMockLocation());
                }
            );
        }
    }
}

const locationService = new LocationService();

// ============================================
// API HELPERS
// ============================================

class APIHelper {
    static async get(url) {
        try {
            const response = await fetch(url);
            return await response.json();
        } catch (error) {
            console.error('GET error:', error);
            return null;
        }
    }

    static async post(url, data) {
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            return await response.json();
        } catch (error) {
            console.error('POST error:', error);
            return null;
        }
    }

    static generateMockData() {
        return {
            id: Math.random(),
            timestamp: new Date().toISOString(),
            data: {
                userId: 'user123',
                action: 'test',
                status: 'success'
            }
        };
    }
}

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('%c✨ Servidor HTTP Local - Scripts cargados', 'color: #667eea; font-size: 14px; font-weight: bold;');

    // Ejecutar pruebas
    perfMonitor.startTimer('AppInitialization');
    
    // Pruebas después de un delay
    setTimeout(() => {
        testConnectivity();
        monitor.logStatus();
        perfMonitor.endTimer('AppInitialization');
        perfMonitor.logPageMetrics();
    }, 500);

    // Actualizar estado cada 10 segundos
    setInterval(() => {
        monitor.checkServerStatus();
    }, 10000);
});

// ============================================
// LISTENER DE ERRORES
// ============================================

window.addEventListener('error', function(event) {
    console.error('❌ Error:', event.error?.message || event.message);
});

window.addEventListener('unhandledrejection', function(event) {
    console.error('❌ Unhandled Promise Rejection:', event.reason);
});

// ============================================
// MANEJO DE DESCONEXIÓN
// ============================================

window.addEventListener('offline', function() {
    console.warn('⚠️  Conexión perdida');
    document.body.style.opacity = '0.6';
});

window.addEventListener('online', function() {
    console.log('✓ Conexión restaurada');
    document.body.style.opacity = '1';
});

// ============================================
// EXPORTAR FUNCIONES PARA USAR EN CONSOLA
// ============================================

window.ServerDebug = {
    test: () => testConnectivity(),
    status: () => monitor.logStatus(),
    info: () => {
        console.log('📚 Comandos disponibles:');
        console.log('• ServerDebug.test() - Probar conectividad');
        console.log('• ServerDebug.status() - Ver estado del servidor');
        console.log('• ServerDebug.uptime() - Ver uptime');
        console.log('• ServerDebug.perf() - Ver métricas de performance');
        console.log('• ServerDebug.mockData() - Generar datos mock');
    },
    uptime: () => console.log('Uptime:', monitor.getUptime()),
    perf: () => perfMonitor.logPageMetrics(),
    mockData: () => APIHelper.generateMockData()
};

console.log('%c💡 Tip: Usa ServerDebug.info() para ver comandos disponibles', 'color: #ffa500; font-size: 12px;');
