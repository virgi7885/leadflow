/**
 * LeadFlow - High Performance Lead Generation Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // ── INITIAL LOAD ───────────────────────────────────────────
    const cfg = JSON.parse(localStorage.getItem('leadflow_config') || '{}');
    if (cfg.webhook)  document.getElementById('cfg-webhook').value  = cfg.webhook;
    if (cfg.password) document.getElementById('cfg-password').value = cfg.password;

    // ── TABS LOGIC ─────────────────────────────────────────────
    window.switchTab = (tabId) => {
        document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        
        document.getElementById(`panel-${tabId}`).classList.add('active');
        document.getElementById(`tab-${tabId}`).classList.add('active');
    };

    // ── PILLS LOGIC ────────────────────────────────────────────
    window.selectPill = (el, fieldId) => {
        const parent = el.closest('.quick-pills');
        parent.querySelectorAll('.pill').forEach(p => p.classList.remove('selected'));
        el.classList.add('selected');
        document.getElementById(fieldId).value = el.textContent;
    };

    // ── CONFIGURATION SAVE ─────────────────────────────────────
    window.guardarConfig = () => {
        const cfg = {
            webhook:  document.getElementById('cfg-webhook').value.trim(),
            password: document.getElementById('cfg-password').value.trim(),
        };
        
        if (!cfg.webhook) {
            showToast('⚠️ La URL del Webhook es obligatoria');
            return;
        }

        localStorage.setItem('leadflow_config', JSON.stringify(cfg));
        showToast('✅ Configuración guardada correctamente');
        
        const badge = document.getElementById('saved-badge');
        if (badge) {
            badge.style.opacity = '1';
            setTimeout(() => badge.style.opacity = '0', 3000);
        }
    };

    // ── TOAST UI ───────────────────────────────────────────────
    window.showToast = (msg) => {
        const t = document.getElementById('toast');
        t.textContent = msg;
        t.classList.add('show');
        setTimeout(() => t.classList.remove('show'), 4000);
    };

    // ── PROGRESS UI ────────────────────────────────────────────
    function setStep(n) {
        const steps = document.querySelectorAll('.step-item');
        const fill = document.getElementById('progress-fill');
        
        steps.forEach((step, i) => {
            step.classList.remove('active', 'success');
            if (i + 1 < n) step.classList.add('success');
            if (i + 1 === n) step.classList.add('active');
        });
        
        if (fill) fill.style.width = `${((n - 1) / (steps.length - 1)) * 100}%`;
    }

    function setFinalStatus(isSuccess, errorMsg = '') {
        const icon = document.getElementById('status-icon');
        const title = document.getElementById('status-title');
        const sub = document.getElementById('status-sub');
        const fill = document.getElementById('progress-fill');
        
        if (isSuccess) {
            icon.textContent = '✅';
            icon.className = 'status-icon success';
            title.textContent = '¡Búsqueda completada!';
            sub.textContent = 'Resultados procesados y enviados exitosamente.';
            if (fill) fill.style.width = '100%';
            document.querySelectorAll('.step-item').forEach(s => {
                s.classList.remove('active');
                s.classList.add('success');
            });
        } else {
            icon.textContent = '❌';
            icon.className = 'status-icon error';
            title.textContent = 'Error en el proceso';
            sub.textContent = errorMsg || 'Hubo un problema al conectar con n8n.';
        }
    }

    // ── LAUNCH SEARCH ──────────────────────────────────────────
    window.lanzarBusqueda = async () => {
        const tipo = document.getElementById('tipo_negocio').value.trim();
        const ciudad = document.getElementById('ciudad').value.trim();
        
        if (!tipo || !ciudad) {
            showToast('⚠️ Introduce el tipo de negocio y la ciudad');
            return;
        }

        const config = JSON.parse(localStorage.getItem('leadflow_config') || '{}');
        if (!config.webhook) {
            showToast('⚠️ Configura el Webhook en la sección de ajustes');
            switchTab('config');
            return;
        }

        // Reset UI
        const btn = document.getElementById('btn-launch');
        const statusCard = document.getElementById('status-card');
        
        btn.disabled = true;
        btn.innerHTML = '<div class="loader"></div> <span>Procesando...</span>';
        statusCard.classList.add('active');
        setStep(1);

        // Visual simulators
        const timers = [
            setTimeout(() => setStep(2), 1500),
            setTimeout(() => setStep(3), 4000),
            setTimeout(() => setStep(4), 7000)
        ];

        try {
            const response = await fetch(config.webhook, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    tipo_negocio: tipo,
                    ciudad:       ciudad,
                    password:     config.password,
                    timestamp:    new Date().toISOString()
                })
            });

            timers.forEach(clearTimeout);

            if (response.ok) {
                setFinalStatus(true);
                showToast('✅ ¡Éxito! La automatización ha comenzado');
            } else {
                throw new Error(`Error HTTP: ${response.status}`);
            }
        } catch (error) {
            timers.forEach(clearTimeout);
            setFinalStatus(false, 'No se pudo contactar con n8n. Revisa el Webhook.');
            showToast('❌ Error al lanzar la búsqueda');
        } finally {
            btn.disabled = false;
            btn.innerHTML = '<span>⚡ Nueva búsqueda</span>';
        }
    };
});
