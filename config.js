// SISTEMA DE GESTIÓN DE ESTABLECIMIENTOS
class SchoolManager {
    constructor() {
        this.currentSchool = null;
        this.schools = JSON.parse(localStorage.getItem('emergency_schools')) || [];
        this.init();
    }

    init() {
        this.loadSchools();
        this.setupEventListeners();
        this.checkFirstTime();
    }

    // Cargar lista de establecimientos
    loadSchools() {
        const schoolsList = document.getElementById('schoolsList');
        if (!schoolsList) return;
        
        schoolsList.innerHTML = '';

        if (this.schools.length === 0) {
            schoolsList.innerHTML = `
                <div class="empty-state">
                    <p>No hay establecimientos registrados</p>
                    <button class="action-btn primary" onclick="showSchoolForm()">
                        ➕ Registrar Primer Establecimiento
                    </button>
                </div>
            `;
            return;
        }

        this.schools.forEach((school, index) => {
            const schoolElement = document.createElement('div');
            schoolElement.className = `school-item ${this.currentSchool === school.id ? 'active' : ''}`;
            schoolElement.innerHTML = `
                <div class="school-info">
                    <h3>🏫 ${school.name}</h3>
                    <p>📅 Registrado: ${school.registrationDate}</p>
                    <p>📊 Simulacros: ${school.drillCount || 0}</p>
                </div>
                <div class="school-actions">
                    <button class="action-btn small" onclick="selectSchool('${school.id}')">
                        ${this.currentSchool === school.id ? '✅ Seleccionado' : '🔲 Seleccionar'}
                    </button>
                    <button class="action-btn small secondary" onclick="exportSchoolData('${school.id}')">
                        📤 Exportar
                    </button>
                </div>
            `;
            schoolsList.appendChild(schoolElement);
        });
    }

    // Registrar nuevo establecimiento
    registerSchool(schoolData) {
        const newSchool = {
            id: 'school_' + Date.now(),
            name: schoolData.name,
            address: schoolData.address,
            phone: schoolData.phone,
            director: schoolData.director,
            registrationDate: new Date().toLocaleDateString('es-GT'),
            drillCount: 0,
            lastDrill: null,
            createdAt: new Date().toISOString()
        };

        this.schools.push(newSchool);
        this.saveSchools();
        this.selectSchool(newSchool.id);
        this.loadSchools();
        
        return newSchool;
    }

    // Seleccionar establecimiento activo
    selectSchool(schoolId) {
        this.currentSchool = schoolId;
        localStorage.setItem('current_school', schoolId);
        this.loadSchools();
        this.updateUI();
        
        // Cargar bitácora específica del establecimiento
        this.loadSchoolDrillHistory();
    }

    // Obtener establecimiento actual
    getCurrentSchool() {
        return this.schools.find(school => school.id === this.currentSchool);
    }

    // Guardar establecimientos en localStorage
    saveSchools() {
        localStorage.setItem('emergency_schools', JSON.stringify(this.schools));
    }

    // Verificar primer uso
    checkFirstTime() {
        if (this.schools.length === 0) {
            showSchoolForm();
        } else {
            const savedSchool = localStorage.getItem('current_school');
            if (savedSchool && this.schools.find(s => s.id === savedSchool)) {
                this.selectSchool(savedSchool);
            } else {
                this.selectSchool(this.schools[0].id);
            }
        }
    }

    // Actualizar interfaz con establecimiento actual
    updateUI() {
        const currentSchool = this.getCurrentSchool();
        const schoolHeader = document.getElementById('schoolHeader');
        const currentSchoolName = document.getElementById('currentSchoolName');
        
        if (currentSchool && schoolHeader && currentSchoolName) {
            currentSchoolName.textContent = currentSchool.name;
            schoolHeader.style.display = 'block';
        }
    }

    // Cargar historial de simulacros del establecimiento
    loadSchoolDrillHistory() {
        const school = this.getCurrentSchool();
        if (!school) return;

        const schoolHistory = JSON.parse(localStorage.getItem(`drill_history_${school.id}`)) || [];
        const historyList = document.getElementById('schoolHistoryList');
        
        if (!historyList) return;
        
        historyList.innerHTML = '';

        if (schoolHistory.length === 0) {
            historyList.innerHTML = `
                <div class="empty-state">
                    <p>No hay simulacros registrados para este establecimiento</p>
                </div>
            `;
            return;
        }

        schoolHistory.forEach(record => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item school-history-item';
            historyItem.innerHTML = `
                <strong>${record.procedureTitle}</strong>
                <div class="history-details">
                    <small>📅 ${record.date}</small>
                    <small>⏱️ ${record.duration}</small>
                    <small>👥 ${record.participants} participantes</small>
                </div>
                <div class="history-notes">
                    <p>${record.notes || 'Sin observaciones'}</p>
                </div>
                <div class="history-actions">
                    <button class="action-btn small" onclick="generateDrillReport('${record.id}')">
                        📄 Generar Reporte
                    </button>
                </div>
            `;
            historyList.appendChild(historyItem);
        });
    }

    // Registrar nuevo simulacro
    registerDrill(drillData) {
        const school = this.getCurrentSchool();
        if (!school) {
            alert('Por favor, selecciona un establecimiento primero.');
            return;
        }

        const drillRecord = {
            id: 'drill_' + Date.now(),
            schoolId: school.id,
            schoolName: school.name,
            procedure: drillData.procedure,
            procedureTitle: drillData.procedureTitle,
            date: new Date().toLocaleString('es-GT'),
            duration: drillData.duration,
            participants: drillData.participants || 0,
            notes: drillData.notes || '',
            stepsCompleted: drillData.stepsCompleted || [],
            actualDuration: drillData.actualDuration || 0,
            completedAt: drillData.completedAt || new Date().toISOString()
        };

        // Guardar en historial del establecimiento
        const schoolHistory = JSON.parse(localStorage.getItem(`drill_history_${school.id}`)) || [];
        schoolHistory.unshift(drillRecord);
        localStorage.setItem(`drill_history_${school.id}`, JSON.stringify(schoolHistory));

        // Actualizar contador del establecimiento
        school.drillCount = (school.drillCount || 0) + 1;
        school.lastDrill = new Date().toISOString();
        this.saveSchools();

        this.loadSchoolDrillHistory();
        return drillRecord;
    }

    // Exportar datos del establecimiento
    exportSchoolData(schoolId) {
        const school = this.schools.find(s => s.id === schoolId);
        if (!school) return;

        const schoolHistory = JSON.parse(localStorage.getItem(`drill_history_${schoolId}`)) || [];
        
        const exportData = {
            school: school,
            drills: schoolHistory,
            exportDate: new Date().toISOString(),
            totalDrills: schoolHistory.length
        };

        this.downloadJSON(exportData, `establecimiento_${school.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.json`);
    }

    // Exportar todos los datos para GitHub
    exportAllForGitHub() {
        const allData = {
            version: '1.0.0',
            exportDate: new Date().toISOString(),
            schools: this.schools.map(school => {
                const history = JSON.parse(localStorage.getItem(`drill_history_${school.id}`)) || [];
                return {
                    ...school,
                    drillHistory: history
                };
            })
        };

        this.downloadJSON(allData, 'bitacora_emergencia_escolar_completa.json');
        
        // Generar también un archivo README para GitHub
        this.generateGitHubReadme(allData);
    }

    // Descargar archivo JSON
    downloadJSON(data, filename) {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", filename);
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    }

    // Generar README para GitHub
    generateGitHubReadme(data) {
        const readmeContent = `# Bitácora de Emergencia Escolar

## Resumen de Establecimientos

${data.schools.map(school => `
### 🏫 ${school.name}
- **Dirección:** ${school.address || 'No especificada'}
- **Director:** ${school.director || 'No especificado'}
- **Total de simulacros:** ${school.drillHistory.length}
- **Último simulacro:** ${school.lastDrill ? new Date(school.lastDrill).toLocaleDateString('es-GT') : 'Ninguno'}

#### Simulacros Realizados:
${school.drillHistory.map(drill => `- ${drill.procedureTitle} - ${new Date(drill.createdAt).toLocaleDateString('es-GT')}`).join('\n')}

---`).join('\n')}

## 📊 Estadísticas Generales
- **Total de establecimientos:** ${data.schools.length}
- **Total de simulacros:** ${data.schools.reduce((total, school) => total + school.drillHistory.length, 0)}
- **Fecha de exportación:** ${new Date(data.exportDate).toLocaleString('es-GT')}

---

*Exportado automáticamente desde la App de Procedimientos de Emergencia Escolar*`;

        const readmeDataStr = "data:text/markdown;charset=utf-8," + encodeURIComponent(readmeContent);
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", readmeDataStr);
        downloadAnchorNode.setAttribute("download", "README.md");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    }

    setupEventListeners() {
        // Configurar eventos del formulario
        const schoolForm = document.getElementById('schoolForm');
        if (schoolForm) {
            schoolForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSchoolSubmit(e);
            });
        }
    }

    handleSchoolSubmit(e) {
        const formData = new FormData(e.target);
        const schoolData = {
            name: formData.get('schoolName'),
            address: formData.get('schoolAddress'),
            phone: formData.get('schoolPhone'),
            director: formData.get('schoolDirector')
        };

        if (schoolData.name) {
            this.registerSchool(schoolData);
            hideSchoolForm();
            showNotification('Establecimiento registrado exitosamente!', 'success');
        }
    }
}

// Instancia global del gestor de establecimientos
const schoolManager = new SchoolManager();

// FUNCIONES GLOBALES PARA GESTIÓN DE ESTABLECIMIENTOS
function showSchoolsManagement() {
    hideAllSections();
    document.getElementById('schoolsSection').style.display = 'block';
    schoolManager.loadSchools();
}

function showSchoolForm() {
    document.getElementById('schoolFormSection').style.display = 'flex';
}

function hideSchoolForm() {
    document.getElementById('schoolFormSection').style.display = 'none';
}

function selectSchool(schoolId) {
    schoolManager.selectSchool(schoolId);
    showNotification('Establecimiento seleccionado', 'success');
}

function exportSchoolData(schoolId) {
    schoolManager.exportSchoolData(schoolId);
    showNotification('Datos exportados correctamente', 'success');
}

function showSchoolHistory() {
    hideAllSections();
    document.getElementById('schoolHistorySection').style.display = 'block';
    
    const school = schoolManager.getCurrentSchool();
    if (school) {
        document.getElementById('totalDrills').textContent = school.drillCount || 0;
        document.getElementById('lastDrillDate').textContent = 
            school.lastDrill ? new Date(school.lastDrill).toLocaleDateString('es-GT') : '-';
    }
    
    schoolManager.loadSchoolDrillHistory();
}

function hideSchoolHistory() {
    document.getElementById('schoolHistorySection').style.display = 'none';
    showSchoolsManagement();
}

function generateDrillReport(drillId) {
    showNotification('Función de reporte en desarrollo', 'success');
}

function showNotification(message, type = 'success') {
    // Crear elemento de notificación si no existe
    let notification = document.getElementById('globalNotification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'globalNotification';
        notification.className = `notification ${type}`;
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}