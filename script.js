// --- NUEVA FUNCIÓN AUXILIAR ---
/**
 * Convierte una cadena de tiempo en formato 'M:SS minutos' o 'MM:SS minutos' a milisegundos.
 * @param {string} timeString - La cadena de tiempo (ej: '3:00 minutos').
 * @returns {number} El tiempo total en milisegundos.
 */
function timeToMilliseconds(timeString) {
    const parts = timeString.match(/(\d+):(\d+)/);
    if (parts) {
        // parts[1] es minutos, parts[2] es segundos
        const minutes = parseInt(parts[1], 10);
        const seconds = parseInt(parts[2], 10);
        return (minutes * 60 + seconds) * 1000;
    }
    return 0;
}


// BASE DE DATOS COMPLETA DE PROCEDIMIENTOS
const procedures = {
    'SISMO': {
        title: '🌋 PROCEDIMIENTO ANTE SISMO',
        time: '3:00 minutos',
        steps: [
            'El director del centro educativo activa inmediatamente la alarma de emergencia y convoca al Comité Escolar de Gestión de Riesgos',
            'Cada docente da la instrucción clara y calmada a los estudiantes de cubrirse la cabeza con ambas manos',
            'Todos los estudiantes y personal deben agacharse y buscar protección bajo los escritorios o mesas más cercanas',
            'Alejarse inmediatamente de ventanas, estanterías, libreras y cualquier objeto que pueda caer o romperse',
            'Permanecer agachados y bien sujetados de las patas de los muebles mientras dura el movimiento sísmico',
            'Brindar atención prioritaria y especial a estudiantes con discapacidad o necesidades educativas especiales',
            'Esperar a que termine completamente el movimiento sísmico antes de iniciar cualquier evacuación',
            'Iniciar la evacuación utilizando exclusivamente las rutas establecidas y señalizadas previamente',
            'Durante la evacuación evitar correr, empujarse, gritar o utilizar teléfonos celulares',
            'Dirigirse ordenadamente al punto de reunión establecido (generalmente la cancha deportiva o área abierta)',
            'Cada docente realiza el conteo completo de sus estudiantes en el punto de reunión',
            'Verificar y reportar inmediatamente al director del Comité Escolar de Gestión de Riesgos si hay heridos o personas ausentes',
            'Esperar instrucciones específicas del director del Comité Escolar de Gestión de Riesgos antes de cualquier acción'
        ]
    },
    'INCENDIO': {
        title: '🔥 PROCEDIMIENTO ANTE INCENDIO',
        time: '2:30 minutos',
        steps: [
            'Evacuar inmediatamente todas las instalaciones del centro educativo sin detenerse por pertenencias personales',
            'Activar y reconocer claramente la alarma de incendio según el sistema establecido en el centro educativo',
            'Llamar inmediatamente a los bomberos utilizando los números de emergencia 122 o 123',
            'Si el fuego es pequeño y controlable, utilizar el extintor apropiado según el tipo de fuego',
            'Si hay humo visible dentro del salón de clases, agacharse cerca del piso y cubrirse nariz y boca con pañuelo húmedo',
            'Identificar rápidamente la ruta de evacuación más cercana y libre de obstáculos',
            'Cerrar todas las puertas al salir de cada ambiente para contener la propagación del fuego',
            'Proporcionar atención diferenciada a estudiantes con discapacidad para garantizar su evacuación segura',
            'Mantenerse alejado de cables eléctricos expuestos, materiales inflamables y tanques de gas',
            'Dirigirse ordenadamente al punto de reunión previamente establecido en el Plan de Seguridad Escolar',
            'Realizar el conteo completo de todos los estudiantes y personal en el punto de reunión',
            'Designar específicamente a una persona responsable del manejo de llaves y candados del centro educativo',
            'No regresar a las instalaciones hasta que los bomberos autoricen formalmente el retorno'
        ]
    },
    'INUNDACIÓN': {
        title: '💧 PROCEDIMIENTO ANTE INUNDACIÓN',
        time: '4:00 minutos',
        steps: [
            'Personal capacitado debe bajar inmediatamente los flipones de la caja de electricidad principal',
            'Desconectar completamente el cilindro de gas propano antes de iniciar cualquier evacuación',
            'Monitorear constantemente las alertas oficiales del INSIVUMEH y de la CONRED',
            'Evacuar inmediatamente hacia el punto de reunión establecido en el Plan de Seguridad Escolar',
            'Utilizar rutas alternas de evacuación si la ruta principal está obstruida o inundada',
            'Proporcionar atención específica y prioritaria a personas con discapacidad durante la evacuación',
            'En caso de ser estrictamente necesario, trasladarse a una zona alta previamente identificada como segura',
            'No intentar cruzar corrientes de agua, aunque aparenten ser poco profundas o tranquilas',
            'Realizar la verificación completa del conteo de todos los estudiantes evacuados',
            'Reportar inmediatamente al director del Comité Escolar de Gestión de Riesgos cualquier persona ausente',
            'Mantener al grupo completo unido y en la zona designada como segura',
            'Informar formalmente a las autoridades locales como la COMRED o COLRED',
            'Activar el procedimiento de entrega de estudiantes a padres o encargados si la situación lo requiere'
        ]
    },
    'CENIZA_VOLCÁNICA': {
        title: '🌫️ PROCEDIMIENTO ANTE CENIZA VOLCÁNICA',
        time: '2:00 minutos',
        steps: [
            'Indicar claramente a todos los estudiantes que deben permanecer dentro de sus aulas de clases',
            'Suspender inmediatamente todas las actividades al aire libre, incluyendo educación física y recreos',
            'Hacer regresar a las aulas a cualquier estudiante o personal que se encuentre en áreas exteriores',
            'Cerrar herméticamente todas las ventanas y puertas para evitar el contacto con la ceniza volcánica',
            'Instruir detalladamente a estudiantes y personal sobre las medidas específicas de protección respiratoria',
            'Cubrirse boca y nariz con pañuelos húmedos o prendas de vestir si es necesario salir brevemente',
            'No frotarse los ojos bajo ninguna circunstancia para evitar irritaciones o lesiones oculares',
            'El Comité Escolar de Gestión de Riesgos evalúa las condiciones estructurales del techo e informa al director',
            'Verificar que todas las áreas de ventilación y aire acondicionado estén adecuadamente cubiertas',
            'En caso de caída excesiva de ceniza, informar inmediatamente a las autoridades locales competentes',
            'Coordinar acciones con la alcaldía auxiliar, COLRED y cuerpos de socorro',
            'Informar detalladamente cuántos estudiantes, docentes y personal administrativo se encuentra en el centro educativo',
            'Esperar instrucciones formales de las autoridades correspondientes para evacuación si fuera necesaria'
        ]
    },
    'EVACUACIÓN': {
        title: '🚶 PROCEDIMIENTO DE EVACUACIÓN GENERAL',
        time: '5:00 minutos',
        steps: [
            'Escuchar atentamente las instrucciones del docente o personal del Comité Escolar de Gestión de Riesgos',
            'Activar el sistema de alarma establecido (timbre, campana, silbato) o método alterno disponible',
            'Evacuar aulas y oficinas de manera calmada, ordenada y sin precipitaciones',
            'Utilizar exclusivamente las rutas de evacuación previamente señalizadas en el centro educativo',
            'Emplear rutas alternas de evacuación si la ruta designada principal está bloqueada o es peligrosa',
            'Llevar los listados de asistencia actualizados que permitan verificar la presencia de todos',
            'Asegurar asistencia apropiada y especializada a estudiantes con discapacidad durante toda la evacuación',
            'Verificar minuciosamente que todas las áreas del centro educativo hayan sido completamente evacuadas',
            'Realizar el conteo organizado de todas las personas en el punto de reunión establecido',
            'No regresar por pertenencias personales bajo ninguna circunstancia durante la emergencia',
            'Reportar formalmente al director si existen personas heridas, atrapadas o ausentes',
            'Indicar específicamente si en el grupo hay estudiantes de otros grados, aulas o secciones',
            'Mantener a todos los estudiantes reunidos en calma mientras esperan instrucciones del director del Comité Escolar de Gestión de Riesgos'
        ]
    },
    'RESGUARDO': {
        title: '🛡️ PROCEDIMIENTO DE RESGUARDO EN AULA',
        time: '3:30 minutos',
        steps: [
            'Utilizar megáfono, silbato o timbre escolar para activar el procedimiento de resguardo en aula',
            'Llevar inmediatamente a las aulas a todos los estudiantes que se encuentren en áreas exteriores',
            'Cerrar inmediatamente y asegurar todas las ventanas y puertas de las aulas',
            'Cerrar cortinas o persianas si la situación específica de amenaza externa lo amerita',
            'Apagar las luces del aula para no llamar la atención desde el exterior',
            'Agacharse y ubicarse lejos de ventanas y puertas para mayor protección',
            'Permanecer en completo silencio para poder escuchar instrucciones del personal autorizado',
            'Asegurar asistencia especializada a personas con discapacidad durante el resguardo',
            'Cada docente toma lista completa de los estudiantes presentes en su aula',
            'Mantener el resguardo dentro del aula hasta indicación expresa del director del centro educativo',
            'No salir del aula bajo ninguna circunstancia hasta que las autoridades competentes lo autoricen',
            'En caso de amenaza externa identificada, mantener perfil bajo y evitar movimientos llamativos',
            'Comunicar cualquier incidente o situación especial inmediatamente al director del Comité Escolar de Gestión de Riesgos'
        ]
    },
    'PRIMEROS_AUXILIOS': {
        title: '🩹 PROTOCOLO DE PRIMEROS AUXILIOS',
        time: '5:00 minutos',
        steps: [
            'Evaluar minuciosamente la seguridad de la escena antes de aproximarse a la víctima',
            'Llamar inmediatamente a los servicios de emergencia (Cruz Roja 125 o Bomberos 122)',
            'Evaluar conciencia, respiración y sangrados evidentes de la persona afectada',
            'Aplicar Reanimación Cardiopulmonar solo si el personal está formalmente capacitado (30 compresiones torácicas por 2 respiraciones de rescate)',
            'Controlar hemorragias aplicando presión directa con gasa estéril o tela limpia',
            'Inmovilizar fracturas sospechosas sin mover a la persona si hay posibilidad de lesión vertebral',
            'Tratar quemaduras enfriando con agua a temperatura ambiente durante 10-15 minutos continuos',
            'Manejar convulsiones protegiendo la cabeza de la persona, sin introducir objetos en la boca',
            'Documentar hora exacta, procedimientos aplicados y signos vitales observados',
            'Mantener la calma y esperar la llegada de profesionales de la salud capacitados'
        ]
    },
    'ENFERMEDADES_RESPIRATORIAS': {
        title: '🦠 PROTOCOLO ANTE ENFERMEDADES RESPIRATORIAS',
        time: '3:00 minutos',
        steps: [
            'Aislamiento inmediato de la persona afectada en área designada con adecuada ventilación',
            'Personal de atención debe utilizar mascarilla N95 y guantes de protección',
            'Evaluar presencia de síntomas como fiebre, tos persistente o dificultad respiratoria',
            'Contactar inmediatamente a los padres o encargados e informar la situación',
            'Desinfección completa de todas las áreas que hayan tenido contacto con el estudiante afectado',
            'Abrir ventanas para garantizar circulación adecuada de aire fresco',
            'Registrar el caso específico para seguimiento epidemiológico posterior',
            'Comunicar la situación a las autoridades de salud locales correspondientes',
            'Monitorear estrechamente a otros estudiantes por aparición de síntomas similares'
        ]
    },
    'REACCIONES_ALÉRGICAS': {
        title: '⚠️ PROTOCOLO ANTE REACCIONES ALÉRGICAS SEVERAS',
        time: '2:00 minutos',
        steps: [
            'Identificar rápidamente síntomas como dificultad respiratoria, hinchazón facial o urticaria generalizada',
            'Identificar algotro sintoma de alarma',
            'Llamar inmediatamente a la Cruz Roja (125) declarando emergencia por anafilaxia',
            'Colocar a la persona en posición acostada con piernas elevadas si presenta mareo',
            'No administrar alimentos, líquidos o medicamentos por vía oral',
            'Contactar urgentemente a los padres informando la emergencia y centro de traslado',
            'Buscar en el historial médico si la persona tiene alergias conocidas previamente',
            'No dejar sola a la persona afectada en ningún momento hasta llegada de ayuda',
            'Documentar hora exacta, síntomas observados y todas las acciones tomadas'
        ]
    },
    'CRISIS_ASMÁTICA': {
        title: '🌬️ PROTOCOLO ANTE CRISIS ASMÁTICA',
        time: '3:00 minutos',
        steps: [
            'Mantener la calma y tranquilizar al estudiante durante todo el episodio',
            'Colocar al estudiante en posición sentada e inclinada ligeramente hacia adelante',
            'Administrar inhalador de rescate según prescripción médica conocida previamente',
            'Asegurar circulación de aire fresco en el ambiente donde se encuentra la persona',
            'Monitorear frecuencia respiratoria contando respiraciones por minuto',
            'Llamar a servicios de emergencia si no hay mejoría evidente en 5-10 minutos',
            'Contactar a los padres informando la situación específica y acciones implementadas',
            'Evitar exposición a desencadenantes conocidos como polvo, humo u olores fuertes',
            'Documentar toda la información relevante para posterior informe médico'
        ]
    },
    'GOLPE_CALOR': {
        title: '🌡️ PROTOCOLO ANTE GOLPE DE CALOR',
        time: '4:00 minutos',
        steps: [
            'Trasladar inmediatamente a la persona afectada a un lugar con sombra y ventilación',
            'Aflojar la ropa para facilitar la circulación sanguínea y ventilación corporal',
            'Ofrecer agua fresca para hidratación solamente si la persona está consciente',
            'Aplicar paños húmedos y frescos en frente, cuello, axilas e ingles',
            'Utilizar ventilador o crear corriente de aire suave para facilitar el enfriamiento',
            'Monitorear constantemente temperatura corporal, nivel de conciencia y respiración',
            'Llamar a servicios de emergencia si hay confusión, vómitos o pérdida de conciencia',
            'No administrar medicamentos de ningún tipo sin autorización médica expresa',
            'Recordar medidas de prevención como hidratación constante durante actividades exteriores'
        ]
    },
    'CRISIS_EMOCIONAL': {
        title: '🧠 PROTOCOLO ANTE CRISIS EMOCIONAL',
        time: '8:00 minutos',
        steps: [
            'Llevar a la persona afectada a un espacio tranquilo, privado y seguro',
            'Practicar escucha activa validando emociones sin realizar juicios',
            'Guiar ejercicios de respiración profunda y consciente para manejo de ansiedad',
            'Mantener presencia calmada y segura que transmita contención emocional',
            'Reducir estímulos externos como ruido, luces brillantes o aglomeración de personas',
            'Contactar al psicólogo escolar o personal de orientación debidamente capacitado',
            'Comunicar la situación a los padres o encargados con sensibilidad y profesionalismo',
            'Programar cita de seguimiento para evaluación posterior del estado emocional',
            'Derivar a ayuda profesional externa especializada si la situación lo requiere específicamente'
        ]
    }
};

// VARIABLES GLOBALES
let currentProcedure = null;
let practiceHistory = JSON.parse(localStorage.getItem('practiceHistory')) || [];

// ELEMENTOS DOM PRINCIPALES
const mainMenu = document.getElementById('mainMenu');
const procedureDetail = document.getElementById('procedureDetail');
const contactsSection = document.getElementById('contactsSection');
const historySection = document.getElementById('historySection');
const schoolsSection = document.getElementById('schoolsSection');
const drillInterface = document.getElementById('drillInterface');

// SISTEMA DE ESTABLECIMIENTOS SIMPLIFICADO
let schoolManager = {
    currentSchool: null,
    schools: JSON.parse(localStorage.getItem('emergency_schools')) || [],
    
    init: function() {
        this.loadSchools();
        this.checkFirstTime();
    },
    
    loadSchools: function() {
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

        this.schools.forEach((school) => {
            const schoolElement = document.createElement('div');
            schoolElement.className = 'school-item';
            // **AÑADIDO: Botón de eliminar con el onclick**
            schoolElement.innerHTML = `
                <div class="school-info">
                    <h3>🏫 ${school.name}</h3>
                    <p>📅 ${school.registrationDate}</p>
                    <p>📊 ${school.drillCount || 0} simulacros</p>
                </div>
                <div class="school-actions">
                    <button class="action-btn small" onclick="selectSchool('${school.id}')">
                        ${this.currentSchool === school.id ? '✅ Seleccionado' : 'Seleccionar'}
                    </button>
                    <button class="action-btn small danger" onclick="deleteSchool('${school.id}')">
                        🗑️
                    </button>
                </div>
            `;
            schoolsList.appendChild(schoolElement);
        });
    },
    
    registerSchool: function(schoolData) {
        const newSchool = {
            id: 'school_' + Date.now(),
            name: schoolData.name,
            address: schoolData.address,
            phone: schoolData.phone,
            director: schoolData.director,
            registrationDate: new Date().toLocaleDateString('es-GT'),
            drillCount: 0,
            lastDrill: null
        };

        this.schools.push(newSchool);
        this.saveSchools();
        this.selectSchool(newSchool.id);
        this.loadSchools();
        
        return newSchool;
    },

    deleteSchool: function(schoolId) {
        // Filtra el arreglo para remover la escuela con el ID correspondiente
        this.schools = this.schools.filter(school => school.id !== schoolId);
        this.saveSchools();

        // Si la escuela eliminada era la que estaba seleccionada...
        if (this.currentSchool === schoolId) {
            // Si todavía quedan escuelas, selecciona la primera
            if (this.schools.length > 0) {
                this.selectSchool(this.schools[0].id);
            } else {
                // Si no quedan escuelas, limpia la selección
                this.currentSchool = null;
                localStorage.removeItem('current_school');
                const schoolHeader = document.getElementById('schoolHeader');
                if (schoolHeader) schoolHeader.style.display = 'none';
            }
        }
        
        // Recarga la lista en la UI
        this.loadSchools();
    },
    
    selectSchool: function(schoolId) {
        this.currentSchool = schoolId;
        localStorage.setItem('current_school', schoolId);
        this.loadSchools();
        this.updateUI();
    },
    
    getCurrentSchool: function() {
        return this.schools.find(school => school.id === this.currentSchool);
    },
    
    saveSchools: function() {
        localStorage.setItem('emergency_schools', JSON.stringify(this.schools));
    },
    
    checkFirstTime: function() {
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
    },
    
    updateUI: function() {
        const currentSchool = this.getCurrentSchool();
        const schoolHeader = document.getElementById('schoolHeader');
        const currentSchoolName = document.getElementById('currentSchoolName');
        
        if (currentSchool && schoolHeader && currentSchoolName) {
            currentSchoolName.textContent = currentSchool.name;
            schoolHeader.style.display = 'block';
        } else if (schoolHeader) {
            schoolHeader.style.display = 'none';
        }
    }
};

// CRONÓMETRO CORREGIDO Y SECUENCIAL
let drillTimer = {
    isRunning: false,
    startTime: null,
    elapsedTime: 0,
    
    // Se usarán dos intervalos separados para mayor control
    clockInterval: null,   // Para actualizar el reloj cada segundo
    stepInterval: null,    // Para ejecutar los pasos secuencialmente
    
    currentStepIndex: 0,
    totalSteps: 0,
    currentSteps: [],

    startDrill: function(steps) {
        if (this.isRunning) return;

        const procedure = procedures[currentProcedure];
        const totalDurationMs = timeToMilliseconds(procedure.time);
        
        // --- INICIALIZACIÓN DEL ESTADO ---
        this.isRunning = true;
        this.startTime = Date.now();
        this.elapsedTime = 0;
        this.currentStepIndex = 0;
        this.totalSteps = steps.length;
        this.currentSteps = steps;

        // --- RESETEO DE LA INTERFAZ ---
        document.getElementById('currentTimer').textContent = '00:00';
        document.getElementById('progressFill').style.width = '0%';
        document.getElementById('progressText').textContent = `Paso 0/${this.totalSteps}`;
        document.getElementById('currentStepNumber').textContent = '1';
        document.getElementById('pauseResumeBtn').textContent = '⏸️ Pausar';

        // --- INICIAR EL RELOJ VISUAL ---
        this.clockInterval = setInterval(() => {
            this.updateTimer();
        }, 1000);

        // --- LÓGICA DE EJECUCIÓN SECUENCIAL ---
        if (this.totalSteps > 0) {
            // 1. Ejecutar el primer paso inmediatamente
            this.executeCurrentStep(); 
            
            // 2. Calcular el tiempo que debe durar cada paso
            const averageTimePerStep = Math.floor(totalDurationMs / this.totalSteps);

            // 3. Programar la ejecución de los siguientes pasos de forma secuencial
            this.stepInterval = setInterval(() => {
                this.currentStepIndex++; // Avanzar al siguiente paso
                
                if (this.currentStepIndex < this.totalSteps) {
                    this.executeCurrentStep();
                } else {
                    // Si ya no hay más pasos, completar el simulacro
                    this.completeDrill();
                }
            }, averageTimePerStep);

        } else {
             // Si no hay pasos, finalizar después del tiempo total
            setTimeout(() => this.completeDrill(), totalDurationMs);
        }
    },

    executeCurrentStep: function() {
        if (this.currentStepIndex >= this.currentSteps.length) return;

        const currentStep = this.currentSteps[this.currentStepIndex];
        const stepNumber = this.currentStepIndex + 1;
        
        // Actualizar interfaz
        document.getElementById('currentStepBadge').textContent = stepNumber;
        document.getElementById('currentStepText').textContent = currentStep;
        document.getElementById('currentStepNumber').textContent = stepNumber;
        document.getElementById('progressText').textContent = `Paso ${stepNumber}/${this.totalSteps}`;
        
        // Actualizar progreso
        const progress = (stepNumber / this.totalSteps) * 100;
        document.getElementById('progressFill').style.width = `${progress}%`;
        
        // Mostrar notificación
        this.showStepNotification(currentStep);
    },
    
    showStepNotification: function(stepText) {
        const notification = document.getElementById('stepNotification');
        const notificationText = document.getElementById('notificationText');
        
        notification.style.opacity = '0';
        notification.style.display = 'block';

        setTimeout(() => {
            notificationText.textContent = stepText.substring(0, 100) + '...';
            notification.style.opacity = '1';  
        }, 50);

        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                notification.style.display = 'none';
            }, 500);
        }, 4000);
    },
    
    updateTimer: function() {
        this.elapsedTime = Date.now() - this.startTime;
        document.getElementById('currentTimer').textContent = this.formatTime(this.elapsedTime);
    },
    
    formatTime: function(milliseconds) {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    },
    
    completeDrill: function() {
        if (!this.isRunning) {
            this.elapsedTime = Date.now() - this.startTime;
        }

        const school = schoolManager.getCurrentSchool();
        const procedure = procedures[currentProcedure];
        
        if (procedure && school) {
            const practiceRecord = {
                procedure: currentProcedure,
                title: procedure.title,
                date: new Date().toLocaleString('es-GT'),
                time: this.formatTime(this.elapsedTime),
                school: school.name
            };
            
            practiceHistory.unshift(practiceRecord);
            localStorage.setItem('practiceHistory', JSON.stringify(practiceHistory));
            
            school.drillCount = (school.drillCount || 0) + 1;
            schoolManager.saveSchools();
        }
        
        alert(`✅ SIMULACRO COMPLETADO\n\n⏱️ Duración: ${this.formatTime(this.elapsedTime)}\n📊 Pasos: ${this.totalSteps}`);
        this.stop(); 
        backToMenu();
    },
    
    pause: function() {
        if (this.isRunning) {
            this.isRunning = false;
            clearInterval(this.clockInterval);
            clearInterval(this.stepInterval);
            this.elapsedTime = Date.now() - this.startTime;
        }
    },
    
    resume: function() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.startTime = Date.now() - this.elapsedTime;
            
            this.clockInterval = setInterval(() => {
                this.updateTimer();
            }, 1000);
            
            const procedure = procedures[currentProcedure];
            const totalDurationMs = timeToMilliseconds(procedure.time);
            const averageTimePerStep = Math.floor(totalDurationMs / this.totalSteps);

            this.stepInterval = setInterval(() => {
                this.currentStepIndex++;
                if (this.currentStepIndex < this.totalSteps) {
                    this.executeCurrentStep();
                } else {
                    this.completeDrill();
                }
            }, averageTimePerStep);
        }
    },
    
    stop: function() {
        this.isRunning = false;
        clearInterval(this.clockInterval);
        clearInterval(this.stepInterval);
        
        this.elapsedTime = 0;
        this.currentStepIndex = 0;
    }
};


// FUNCIONES PRINCIPALES
function selectProcedure(procedureKey) {
    currentProcedure = procedureKey;
    const procedure = procedures[procedureKey];
    
    document.getElementById('procedureTitle').textContent = procedure.title;
    document.getElementById('procedureTime').textContent = `⏱️ ${procedure.time}`;
    
    const stepsContainer = document.getElementById('stepsContainer');
    stepsContainer.innerHTML = '';
    
    procedure.steps.forEach((step, index) => {
        const stepElement = document.createElement('div');
        stepElement.className = 'step-card';
        stepElement.innerHTML = `
            <span class="step-number">${index + 1}</span>
            <span class="step-text">${step}</span>
        `;
        stepsContainer.appendChild(stepElement);
    });
    
    hideAllSections();
    procedureDetail.style.display = 'block';
}

function startPractice() {
    if (!currentProcedure) {
        alert('⚠️ Por favor, selecciona un procedimiento primero.');
        return;
    }
    
    const school = schoolManager.getCurrentSchool();
    if (!school) {
        alert('⚠️ Por favor, selecciona un establecimiento primero.');
        showSchoolsManagement();
        return;
    }
    
    const procedure = procedures[currentProcedure];
    
    document.getElementById('drillProcedureName').textContent = procedure.title;
    document.getElementById('drillSchoolName').textContent = school.name;
    document.getElementById('drillEstimatedTime').textContent = procedure.time;

    showDrillInterface();
    drillTimer.startDrill(procedure.steps);
}

// **MODIFICADO: showHistory AHORA CONTROLA LA VISIBILIDAD DEL BOTÓN**
function showHistory() {
    const historyList = document.getElementById('historyList');
    const clearButton = historySection.querySelector('.action-btn.danger');
    historyList.innerHTML = '';
    
    if (practiceHistory.length === 0) {
        historyList.innerHTML = '<div class="empty-state"><p>No hay prácticas registradas todavía.</p></div>';
        if (clearButton) clearButton.style.display = 'none'; // Oculta el botón si no hay historial
    } else {
        if (clearButton) clearButton.style.display = 'block'; // Muestra el botón si hay historial
        practiceHistory.forEach(record => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <strong>${record.title}</strong>
                <small>📅 ${record.date}</small>
                <small>⏱️ ${record.time}</small>
                ${record.school ? `<small>🏫 ${record.school}</small>` : ''}
            `;
            historyList.appendChild(historyItem);
        });
    }
    
    hideAllSections();
    historySection.style.display = 'block';
}

// **NUEVA FUNCIÓN: Para borrar el historial**
function clearHistory() {
    if (confirm('¿Estás seguro de que quieres borrar todo el historial de prácticas? Esta acción no se puede deshacer.')) {
        practiceHistory = []; // Vacía el arreglo del historial
        localStorage.removeItem('practiceHistory'); // Elimina el historial del almacenamiento
        showHistory(); // Actualiza la vista para mostrar que está vacía
        alert('✅ Historial borrado exitosamente.');
    }
}

function showContacts() {
    hideAllSections();
    contactsSection.style.display = 'block';
}

function showSchoolsManagement() {
    hideAllSections();
    schoolsSection.style.display = 'block';
    schoolManager.loadSchools();
}

function showSchoolForm() {
    document.getElementById('schoolFormSection').style.display = 'flex';
}

function hideSchoolForm() {
    document.getElementById('schoolFormSection').style.display = 'none';
}

function showDrillInterface() {
    hideAllSections();
    drillInterface.style.display = 'block';
}

// FUNCIONES DE NAVEGACIÓN
function backToMenu() {
    hideAllSections();
    mainMenu.style.display = 'block';
}

function backToProcedure() {
    if (currentProcedure) {
        hideAllSections();
        procedureDetail.style.display = 'block';
    } else {
        backToMenu();
    }
}

function hideAllSections() {
    const sections = [mainMenu, procedureDetail, contactsSection, historySection, schoolsSection, drillInterface];
    sections.forEach(section => {
        if (section) section.style.display = 'none';
    });
}

// FUNCIONES DE CRONÓMETRO Y ACCIONES
function pauseResumeDrill() {
    const btn = document.getElementById('pauseResumeBtn');
    
    if (drillTimer.isRunning) {
        drillTimer.pause();
        btn.textContent = '▶️ Reanudar';
    } else {
        drillTimer.resume();
        btn.textContent = '⏸️ Pausar';
    }
}

function stopDrill() {
    if (confirm('¿Estás seguro de que quieres detener el simulacro?')) {
        drillTimer.stop();
        backToMenu();
    }
}

function selectSchool(schoolId) {
    schoolManager.selectSchool(schoolId);
    alert('Establecimiento seleccionado correctamente.');
}

// **NUEVA FUNCIÓN: Para eliminar un centro educativo**
function deleteSchool(schoolId) {
    // Busca el nombre de la escuela para mostrarlo en el mensaje de confirmación
    const schoolToDelete = schoolManager.schools.find(school => school.id === schoolId);
    if (schoolToDelete && confirm(`¿Estás seguro de que quieres eliminar el establecimiento "${schoolToDelete.name}"? Esta acción es irreversible.`)) {
        schoolManager.deleteSchool(schoolId);
    }
}

function callEmergency(number) {
    if (confirm(`¿Deseas llamar al ${number}?`)) {
        alert(`📞 LLAMANDO AL ${number}...\n\nEn una aplicación real, se abriría el marcador telefónico.`);
    }
}

// MANEJADOR DE FORMULARIO
document.addEventListener('DOMContentLoaded', function() {
    const schoolForm = document.getElementById('schoolForm');
    if (schoolForm) {
        schoolForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            const schoolData = {
                name: formData.get('schoolName'),
                address: formData.get('schoolAddress'),
                phone: formData.get('schoolPhone'),
                director: formData.get('schoolDirector')
            };

            if (schoolData.name) {
                schoolManager.registerSchool(schoolData);
                hideSchoolForm();
                this.reset(); // Limpia el formulario
                alert('✅ Establecimiento registrado exitosamente!');
            }
        });
    }
    
    // INICIALIZACIÓN
    schoolManager.init();
    console.log('🚀 App cargada correctamente');
});