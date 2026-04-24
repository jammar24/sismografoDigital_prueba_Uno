interface AccelerometerData {
    x: number;
    y: number;
    z: number;
}

// Constantes físicas
const GRAVITY = 9.81;

/**
 * Genera datos simulados del acelerómetro basándose en una onda senoidal y ruido.
 * Asumimos que el dispositivo está sobre una mesa. En reposo, leería ~9.81 en el eje Z y 0 en X e Y.
 * Simulamos un sismo añadiendo ondas senoidales y ruido (random).
 */
function simulateAccelerometer(timeMs: number): AccelerometerData {
    const frequency = 2.0; // Hz (frecuencia de la onda sísmica simulada)
    const amplitude = 0.5; // m/s^2 (amplitud de la vibración)
    
    // Convertir tiempo a segundos
    const t = timeMs / 1000;
    
    // Función anónima para generar ruido blanco entre -0.05 y 0.05
    const noise = () => (Math.random() - 0.5) * 0.1;
    
    // Simulación por eje:
    // Eje X: vibración principal (onda senoidal) + ruido
    const x = Math.sin(2 * Math.PI * frequency * t) * amplitude + noise();
    
    // Eje Y: vibración secundaria diferente desfase y menor amplitud + ruido
    const y = Math.sin(2 * Math.PI * frequency * t + Math.PI/4) * (amplitude * 0.3) + noise();
    
    // Eje Z: Gravedad base + pequeña vibración vertical + ruido
    const z = GRAVITY + Math.sin(2 * Math.PI * frequency * t * 1.5) * (amplitude * 0.1) + noise();
    
    return { x, y, z };
}

/**
 * Calcula la magnitud de la vibración sísmica.
 * MAGNITUD = sqrt(x^2 + y^2 + z^2) - gravedad
 */
function calculateSeismicMagnitude(data: AccelerometerData): number {
    const totalMagnitude = Math.sqrt(data.x ** 2 + data.y ** 2 + data.z ** 2);
    // Restamos la magnitud de la gravedad para aislar la componente dinámica (sismo)
    return totalMagnitude - GRAVITY;
}

// Función principal para ejecutar la simulación
function runSimulation(iterations: number, intervalMs: number) {
    console.log("Iniciando validación lógica del sismógrafo...");
    console.log("-------------------------------------------------------------------------");
    console.log(`| Tiempo(s) | X (m/s²) | Y (m/s²) | Z (m/s²) | Magnitud Sismo (m/s²) |`);
    console.log("-------------------------------------------------------------------------");
    
    let currentTimeMs = 0;
    
    for (let i = 0; i < iterations; i++) {
        const data = simulateAccelerometer(currentTimeMs);
        const seismicMagnitude = calculateSeismicMagnitude(data);
        
        // Impresión formateada por consola
        console.log(
            `| ${(currentTimeMs / 1000).toFixed(2).padStart(9)} ` +
            `| ${data.x.toFixed(4).padStart(8)} ` +
            `| ${data.y.toFixed(4).padStart(8)} ` +
            `| ${data.z.toFixed(4).padStart(8)} ` +
            `| ${seismicMagnitude.toFixed(6).padStart(21)} |`
        );
        
        currentTimeMs += intervalMs;
    }
    console.log("-------------------------------------------------------------------------");
    console.log("Validación finalizada.");
}

// Ejecutar nuestra prueba: simulamos 25 lecturas (una lectura cada 50ms = 1.25 segundos de datos)
runSimulation(25, 50);
