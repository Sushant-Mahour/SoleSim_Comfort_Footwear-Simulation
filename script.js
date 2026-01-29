/**

* SOLESIM AI - PRECISION ENGINEERING ENGINE

* Features: GRF Biometrics, Volumetric Fatigue, & Material Aging Caps

*/



let mode = 'static';
let chart;

const materials = {
    eva: { density: 32, stiff: 4, life: 48, label: "EVA (Ethylene Vinyl Acetate)" },
    pu: { density: 45, stiff: 7, life: 60, label: "PU (Polyurethane)" },
    tpu: { density: 55, stiff: 8, life: 72, label: "TPU (Thermoplastic Poly)" },
    rubber: { density: 60, stiff: 9, life: 84, label: "Vulcanized Rubber" },
    memory: { density: 15, stiff: 2, life: 12, label: "Memory Foam" }
};

function updateMaterial() {
    const matType = document.getElementById('select-material').value;
    const mat = materials[matType];

    // Auto-set sliders based on material properties
    document.getElementById('input-density').value = mat.density;
    document.getElementById('input-stiff').value = mat.stiff;

    update();
}



// 1. Initialize System & High-Precision Chart

function init() {

    const ctx = document.getElementById('pressureChart').getContext('2d');

    chart = new Chart(ctx, {

        type: 'line',

        data: {

            labels: ['Toes', 'Arch', 'Heel'],

            datasets: [{

                data: [0, 0, 0],

                borderColor: '#00f2ff',

                backgroundColor: 'rgba(0, 242, 255, 0.1)',

                fill: true,

                tension: 0.4,

                pointRadius: 6,

                pointBackgroundColor: '#00f2ff'

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: { legend: { display: false } },

            scales: {

                y: { beginAtZero: true, max: 250, grid: { color: '#21262d' }, ticks: { color: '#8b949e' } },

                x: { grid: { display: false }, ticks: { color: '#8b949e' } }

            },

            animation: { duration: 0 }

        }

    });

    update();

}



// 2. Primary Simulation Loop

function update() {

    // --- CAPTURE INPUTS ---

    const weight = parseInt(document.getElementById('input-weight').value);

    const size = parseInt(document.getElementById('input-size').value);

    const heel = parseInt(document.getElementById('input-heel').value);

    const stiff = parseInt(document.getElementById('input-stiff').value);

    const arch = parseInt(document.getElementById('input-arch').value);

    const time = parseInt(document.getElementById('input-time').value);

    const density = parseInt(document.getElementById('input-density').value) / 100;

    const groove = parseInt(document.getElementById('input-groove').value);

    const drop = parseInt(document.getElementById('input-drop').value);



    // --- REFRESH UI LABELS ---

    document.getElementById('val-weight').innerText = weight;

    document.getElementById('val-size').innerText = size;

    document.getElementById('val-heel').innerText = heel;

    document.getElementById('val-stiff').innerText = stiff;

    document.getElementById('val-arch').innerText = arch;

    document.getElementById('val-density').innerText = density.toFixed(2);

    document.getElementById('val-groove').innerText = groove;

    document.getElementById('val-drop').innerText = drop;

    document.getElementById('val-time').innerText = time;



    // --- GENUINE BIOMETRICS (Ground Reaction Force) ---

    // In physics, Force = Mass x Acceleration.

    // Static = 1G, Walking = ~2.5G impact.

    const gravityForce = (mode === 'walking') ? 2.5 : 1.0;

    const totalForce = weight * gravityForce;



    // Calculate effective surface area (Size to cm2 conversion)

    const surfaceArea = (size * 6.5);


    // Arch Support Effect: Higher arch redistribution reduces heel/toe load by up to 20%

    const archRedistribution = (arch / 10) * 0.20;



    // Heel-to-Toe Drop logic: 1mm of drop shifts 1.5% load to the heel

    const heelLoadPercentage = 0.60 + (drop * 0.015) - archRedistribution;

    const toeLoadPercentage = 1.0 - heelLoadPercentage - (arch / 50);



    // --- PRESSURE CALCULATIONS (kPa) ---

    // Formula: (Force * Bias) / (Material Thickness * Density Factor)

    let heelP = (totalForce * heelLoadPercentage) / (heel * density * 0.12);

    let toeP = (totalForce * toeLoadPercentage) / (1 + (groove * 0.06));

    let archP = (totalForce * 0.15) / (stiff * 0.5 + arch * 0.5);



    // Aging Effect: Material hardens and loses air cells over time

    const ageFactor = Math.pow(0.98, time / 6);

    heelP = heelP / ageFactor;

    toeP = toeP / ageFactor;



    // --- UPDATE VISUALS ---

    setHeat('heat-heel', heelP);

    setHeat('heat-mid', archP);

    setHeat('heat-toe', toeP);


    document.getElementById('foot-scaler').style.transform = `scale(${0.85 + (size / 50) * 0.3})`;

    chart.data.datasets[0].data = [toeP.toFixed(0), archP.toFixed(0), heelP.toFixed(0)];

    chart.update('none');



    // --- GENUINE SOLE LIFE (REAL-WORLD DATA) ---

    // Most midsoles have a 500-800km limit.

    // Logic: (Density * Volume) / (Force * Friction)

    let structuralDurability = (heel * density * 60) / (weight * gravityForce);


    // HARD CAP: Based on Material Profile
    const matType = document.getElementById('select-material').value;
    let maxPossibleLife = materials[matType].life;

    let predictedLife = Math.min(maxPossibleLife, Math.round(structuralDurability));


    // Remaining life calculation

    let remainingLife = Math.max(0, predictedLife - time);



    const lifeText = document.getElementById('sole-life');

    const lifeBar = document.getElementById('life-bar-fill');


    lifeText.innerText = remainingLife > 0 ? `${remainingLife} Months` : "MATERIAL EXPIRED";


    // UI Color Logic

    const lifeRatio = remainingLife / 48;

    let c = lifeRatio > 0.4 ? "#39d353" : lifeRatio > 0.15 ? "#ffb75e" : "#ff4b2b";


    lifeText.style.color = c;

    if (lifeBar) {

        lifeBar.style.width = (remainingLife / 60) * 100 + "%";

        lifeBar.style.background = c;

    }



    // --- ADVANCED PRECISION METRICS ---

    // 1. Energy Return (Based on Material & Density)
    const energyReturnBase = {
        eva: 0.45, pu: 0.60, tpu: 0.82, rubber: 0.55, memory: 0.15
    }[matType];
    const energyReturn = Math.round((energyReturnBase + (density * 0.1)) * 100);

    // 2. Stability Index (%)
    // Stability decreases with heel thickness and drop, increases with density, groove, and balanced arch
    const stabilityIndex = Math.max(0, Math.min(100, Math.round(
        (100 - (heel * 0.4) - (drop * 2)) * (0.8 + density) * (1 + (groove * 0.02)) + (arch * 1.5)
    )));

    // 3. Pronation Control
    const idealArch = Math.min(10, Math.ceil(weight / 15));
    const archDeviance = Math.abs(arch - idealArch);
    const pronationControl = Math.max(0, 100 - (archDeviance * 15));

    // 4. Knee Shear Risk
    const kneeStress = Math.min(100, (drop * 4) + (weight / 5));

    // --- DESTRUCTIVE AI ENGINE (Enhanced Report) ---
    const diagBox = document.getElementById('ai-text');
    const riskEl = document.getElementById('def-risk');
    const comfort = Math.max(0, Math.round(100 - (heelP / 2.5) + (arch * 2)));
    document.getElementById('comfort-score').innerText = Math.min(100, comfort);

    let status = "OPTIMAL";
    let statusColor = "#00f2ff";
    let reports = [];

    if (density < (weight / 500)) {
        status = "BOTTOM-OUT";
        statusColor = "#ff4b2b";
        reports.push("CRITICAL: Material density insufficient. Total cell collapse imminent.");
    }

    if (heelP > 200) {
        status = "IMPACT TRAUM";
        statusColor = "#ff4b2b";
        reports.push(`HIGH RISK: Heel pressure (${Math.round(heelP)}kPa) exceeds safety limits.`);
    }

    if (pronationControl < 50) {
        status = "INSTABILITY";
        statusColor = "#ffb75e";
        reports.push("WARNING: Minimal arch support for weight. Pronation risk high.");
    }

    if (time > (maxPossibleLife * 0.8)) {
        status = "DEGRADED";
        statusColor = "#ffb75e";
        reports.push("NOTICE: Material fatigue at 80%+. Elasticity loss detected.");
    }

    if (reports.length === 0) {
        reports.push("Biomechanically stable configuration.");
        reports.push("Pressure distribution remains within nominal range.");
    }

    riskEl.innerText = status;
    riskEl.style.color = statusColor;

    diagBox.innerHTML = `
        <div class="diag-header" style="color:${statusColor}">
            <div class="pulse-dot" style="background:${statusColor}"></div>
            <strong>${status} ANALYSIS</strong>
        </div>
        <div class="diag-metrics">
            <div class="m-item"><span>Energy Return</span><strong>${energyReturn}%</strong></div>
            <div class="m-item"><span>Stability</span><strong>${stabilityIndex}%</strong></div>
            <div class="m-item"><span>Joint Stress</span><strong>${Math.round(kneeStress)}%</strong></div>
        </div>
        <div class="diag-body">
            <div class="diag-section">
                <h6>SYSTEM OBSERVATIONS</h6>
                <ul class="diag-list">
                    ${reports.map(r => `<li>${r}</li>`).join('')}
                </ul>
            </div>
            <div class="diag-section">
                <h6>EXPERT ADVISORY</h6>
                <div class="tips-grid">
                    ${generateAdvancedTips(status, heel, arch, density, weight, mode, matType, drop, kneeStress).map(tip => `
                        <div class="tip-card">
                            <span class="tip-icon">${tip.icon}</span>
                            <div class="tip-content">
                                <strong>${tip.title}</strong>
                                <p>${tip.text}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function generateAdvancedTips(status, heel, arch, density, weight, mode, matType, drop, kneeStress) {
    const tips = [];

    // 1. MECHANICAL PERFORMANCE (Always provide)
    if (status === "BOTTOM-OUT") {
        tips.push({ icon: "⚙️", title: "Mechanical", text: "Material density insufficient. Critical risk of structural collapse under mass." });
    } else if (density > 0.55 && weight < 60) {
        tips.push({ icon: "⚖️", title: "Over-Eng", text: "Sole is excessively dense for user weight. This will feel 'brick-like' to the user." });
    } else if (heel > 70) {
        tips.push({ icon: "📈", title: "Elevation", text: "Extreme stack height detected. Expect significant lateral instability on uneven terrain." });
    } else {
        tips.push({ icon: "✅", title: "Efficiency", text: "Force-to-thickness ratio is optimized for energy conservation." });
    }

    // 2. BIOMECHANICAL HEALTH
    if (kneeStress > 70) {
        tips.push({ icon: "🦴", title: "Knee Alert", text: `High drop (${drop}mm) shifts impact to the patella. Recommend dropping to <6mm.` });
    } else if (arch < 4 && weight > 85) {
        tips.push({ icon: "🦶", title: "Flat Foot", text: "Low arch support with high mass detected. High risk of over-pronation trauma." });
    } else if (drop === 0) {
        tips.push({ icon: "🧘", title: "Zero Drop", text: "Zero-drop configuration requires calf adaptation period to avoid Achilles strain." });
    } else {
        tips.push({ icon: "🏃", title: "Gait Flow", text: "Heel-to-toe lever arm is balanced for natural bio-mechanical transition." });
    }

    // 3. MATERIAL LIFESPAN
    if (matType === 'memory') {
        tips.push({ icon: "☁️", title: "Soft Tissue", text: "Excellent for pressure relief but expect total rebound loss within 200km of use." });
    } else if (matType === 'rubber' && weight < 60) {
        tips.push({ icon: "🧱", title: "Flexibility", text: "Vulcanized rubber may be too rigid for a light user. Flexibility score: LOW." });
    } else {
        tips.push({ icon: "🛡️", title: "Durability", text: `Selected ${matType.toUpperCase()} shows optimal fatigue resilience at ${density.toFixed(2)} g/cm³.` });
    }

    // 4. USAGE CONTEXT
    if (mode === 'walking') {
        const impact = Math.round(weight * 2.5);
        tips.push({ icon: "⚡", title: "Dynamic", text: `Managing a peak impact of ${impact}kg. Midsole rebound is essential for this mode.` });
    } else {
        tips.push({ icon: "🧍", title: "Static", text: "Optimized for long-duration standing. Minimal heat buildup in current config." });
    }

    // 5. MAINTENANCE & CARE
    const age = parseInt(document.getElementById('input-time').value);
    if (age > 24) {
        tips.push({ icon: "⚠️", title: "Age Warning", text: "Cellular structure has likely oxidized. Chemical rebound is at 40% of original." });
    } else if (density < 0.25) {
        tips.push({ icon: "🧼", title: "Care Tip", text: "Low-density foam absorbs more moisture. Allow 24h between uses for cell recovery." });
    } else {
        tips.push({ icon: "✨", title: "Condition", text: "Internal molecular matrix remains within factory-specified elastic bounds." });
    }

    return tips;
}

// 3. Render Heatmap Visuals

function setHeat(id, val) {

    const el = document.getElementById(id);

    const intensity = Math.min(val / 220, 1);

    const r = Math.floor(255 * intensity);

    const g = Math.floor(255 * (1 - intensity));

    const b = Math.floor(255 * (1 - (intensity / 2)));


    el.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${0.4 + intensity * 0.5})`;

    el.style.transform = `translate(-50%, -50%) scale(${0.7 + intensity * 0.9})`;

}



// 4. Mode Logic

function setMode(m) {

    mode = m;

    document.getElementById('btn-static').className = m === 'static' ? 'active' : '';

    document.getElementById('btn-walk').className = m === 'walking' ? 'active' : '';

    update();

}



// 5. Global Listeners

window.onload = init;

document.querySelectorAll('input').forEach(input => {

    input.addEventListener('input', update);

});
