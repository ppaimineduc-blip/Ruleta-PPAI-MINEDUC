// DICCIONARIO DE TÉRMINOS LOCALES PARA GUATEMALA
class TermsDictionary {
    constructor() {
        this.termsMap = this.loadTermsMap();
        this.customTerms = JSON.parse(localStorage.getItem('custom_terms')) || {};
        this.initializeDefaultTerms();
    }

    // Mapa de términos por defecto
    initializeDefaultTerms() {
        const defaultTerms = {
            // Términos eléctricos
            'breaker': 'flippon',
            'breakers': 'flippones',
            'breaker switch': 'flippon',
            'electrical breaker': 'flippon eléctrico',
            'circuit breaker': 'flippon de circuito',
            
            // Términos de seguridad
            'evacuation': 'desalojación',
            'shelter': 'resguardo',
            'drill': 'simulacro',
            'emergency': 'emergencia',
            'procedure': 'procedimiento',
            
            // Términos educativos
            'principal': 'director',
            'teacher': 'maestro',
            'student': 'alumno',
            'classroom': 'aula',
            'school': 'escuela',
            
            // Términos de emergencia
            'earthquake': 'terremoto',
            'fire': 'incendio',
            'flood': 'inundación',
            'volcano': 'volcán',
            'volcanic ash': 'ceniza volcánica',
            
            // Instituciones
            'CONRED': 'CONRED',
            'COMRED': 'COMRED',
            'COLRED': 'COLRED',
            'INSIVUMEH': 'INSIVUMEH',
            'MINEDUC': 'MINEDUC'
        };

        // Combinar términos por defecto con personalizados
        this.termsMap = { ...defaultTerms, ...this.customTerms };
    }

    // Cargar mapa de términos
    loadTermsMap() {
        return JSON.parse(localStorage.getItem('terms_dictionary')) || {};
    }

    // Guardar términos
    saveTerms() {
        localStorage.setItem('terms_dictionary', JSON.stringify(this.termsMap));
        localStorage.setItem('custom_terms', JSON.stringify(this.customTerms));
    }

    // Agregar término personalizado
    addCustomTerm(original, local) {
        this.customTerms[original.toLowerCase()] = local;
        this.termsMap[original.toLowerCase()] = local;
        this.saveTerms();
        return true;
    }

    // Eliminar término personalizado
    removeCustomTerm(original) {
        if (this.customTerms[original.toLowerCase()]) {
            delete this.customTerms[original.toLowerCase()];
            delete this.termsMap[original.toLowerCase()];
            this.saveTerms();
            return true;
        }
        return false;
    }

    // Traducir texto
    translateText(text) {
        if (!text || typeof text !== 'string') return text;

        let translated = text;
        
        // Reemplazar términos manteniendo capitalización
        Object.keys(this.termsMap).forEach(term => {
            const localTerm = this.termsMap[term];
            const regex = new RegExp(`\\b${term}\\b`, 'gi');
            
            translated = translated.replace(regex, (match) => {
                // Mantener capitalización original
                if (match === match.toUpperCase()) {
                    return localTerm.toUpperCase();
                } else if (match === match.charAt(0).toUpperCase() + match.slice(1).toLowerCase()) {
                    return localTerm.charAt(0).toUpperCase() + localTerm.slice(1);
                } else {
                    return localTerm;
                }
            });
        });

        return translated;
    }

    // Traducir procedimiento completo
    translateProcedure(procedure) {
        const translated = { ...procedure };
        
        if (translated.title) {
            translated.title = this.translateText(translated.title);
        }
        
        if (translated.steps && Array.isArray(translated.steps)) {
            translated.steps = translated.steps.map(step => this.translateText(step));
        }
        
        return translated;
    }

    // Obtener todos los términos
    getAllTerms() {
        return this.termsMap;
    }

    // Obtener términos personalizados
    getCustomTerms() {
        return this.customTerms;
    }

    // Buscar términos
    searchTerms(query) {
        return Object.entries(this.termsMap)
            .filter(([original, local]) => 
                original.toLowerCase().includes(query.toLowerCase()) || 
                local.toLowerCase().includes(query.toLowerCase())
            )
            .reduce((result, [original, local]) => {
                result[original] = local;
                return result;
            }, {});
    }

    // Exportar diccionario
    exportDictionary() {
        const exportData = {
            terms: this.termsMap,
            customTerms: this.customTerms,
            exportDate: new Date().toISOString(),
            totalTerms: Object.keys(this.termsMap).length
        };

        this.downloadJSON(exportData, 'diccionario_terminos_emergencia.json');
    }

    // Importar diccionario
    importDictionary(jsonData) {
        if (jsonData.terms) {
            this.termsMap = { ...this.termsMap, ...jsonData.terms };
        }
        if (jsonData.customTerms) {
            this.customTerms = { ...this.customTerms, ...jsonData.customTerms };
        }
        this.saveTerms();
        return true;
    }

    // Descargar JSON
    downloadJSON(data, filename) {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", filename);
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    }
}

// Instancia global del diccionario
const termsDictionary = new TermsDictionary();

// FUNCIONES GLOBALES PARA TÉRMINOS
function showTermsSection() {
    hideAllSections();
    document.getElementById('termsSection').style.display = 'block';
    loadTermsList();
}

function hideTermsSection() {
    document.getElementById('termsSection').style.display = 'none';
    backToMenu();
}

function showAddTermForm() {
    document.getElementById('addTermSection').style.display = 'block';
}

function hideAddTermForm() {
    document.getElementById('addTermSection').style.display = 'none';
}

function loadTermsList() {
    const termsList = document.getElementById('termsList');
    if (!termsList) return;
    
    const allTerms = termsDictionary.getAllTerms();
    
    termsList.innerHTML = '';
    
    Object.entries(allTerms).forEach(([original, local]) => {
        const termItem = document.createElement('div');
        termItem.className = 'term-item';
        termItem.innerHTML = `
            <div class="term-content">
                <span class="term-original">${original}</span>
                <span class="term-local">→ ${local}</span>
            </div>
            <div class="term-actions">
                <button class="action-btn small secondary" onclick="deleteTerm('${original}')">
                    🗑️
                </button>
            </div>
        `;
        termsList.appendChild(termItem);
    });
    
    // Actualizar estadísticas
    document.getElementById('totalTerms').textContent = Object.keys(allTerms).length;
    document.getElementById('customTerms').textContent = Object.keys(termsDictionary.getCustomTerms()).length;
}

function searchTerms() {
    const query = document.getElementById('termSearch').value;
    const results = termsDictionary.searchTerms(query);
    const termsList = document.getElementById('termsList');
    
    if (!termsList) return;
    
    termsList.innerHTML = '';
    
    Object.entries(results).forEach(([original, local]) => {
        const termItem = document.createElement('div');
        termItem.className = 'term-item highlight';
        termItem.innerHTML = `
            <div class="term-content">
                <span class="term-original">${original}</span>
                <span class="term-local">→ ${local}</span>
            </div>
        `;
        termsList.appendChild(termItem);
    });
}

function deleteTerm(original) {
    if (confirm(`¿Eliminar el término "${original}"?`)) {
        if (termsDictionary.removeCustomTerm(original)) {
            loadTermsList();
            showNotification('Término eliminado correctamente', 'success');
        }
    }
}

// Configurar formulario de términos
document.addEventListener('DOMContentLoaded', function() {
    const addTermForm = document.getElementById('addTermForm');
    if (addTermForm) {
        addTermForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            
            const termData = {
                original: formData.get('originalTerm'),
                local: formData.get('localTerm'),
                category: formData.get('termCategory'),
                notes: formData.get('termNotes')
            };
            
            if (termsDictionary.addCustomTerm(termData.original, termData.local)) {
                showNotification('Término agregado correctamente', 'success');
                hideAddTermForm();
                loadTermsList();
            }
        });
    }
});

function importDictionary() {
    document.getElementById('importDictionaryFile').click();
}

function handleDictionaryImport(file) {
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const dictionaryData = JSON.parse(e.target.result);
            if (termsDictionary.importDictionary(dictionaryData)) {
                showNotification('Diccionario importado correctamente', 'success');
                loadTermsList();
            }
        } catch (error) {
            showNotification('Error al importar el diccionario', 'error');
        }
    };
    reader.readAsText(file);
}