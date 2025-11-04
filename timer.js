// SISTEMA DE CRONÓMETRO AUTOMÁTICO PARA SIMULACROS
class DrillTimer {
    constructor() {
        this.isRunning = false;
        this.startTime = null;
        this.elapsedTime = 0;
        this.timerInterval = null;
        this.currentStepIndex = 0;
        this.totalSteps = 0;
        this.stepIntervals = [];
        this.onStepChange = null;
        this.onTimerUpdate = null;
        this.onDrillComplete = null;
    }

    // Iniciar simulacro con pasos automáticos
    startDrill(steps, stepDurations = []) {
        if (this.isRunning) return;

        this.isRunning = true;
        this.startTime = Date.now() - this.elapsedTime;
        this.currentStepIndex = 0;
        this.totalSteps = steps.length;
        
        // Configurar duraciones de pasos (por defecto 10 segundos)
        this.stepIntervals = stepDurations.length > 0 ? 
            stepDurations : 
            Array(steps.length).fill(10000); // 10 segundos por paso

        // Iniciar cronómetro principal
        this.timerInterval = setInterval(() => {
            this.updateTimer();
        }, 1000);

        // Ejecutar primer paso inmediatamente
        this.executeCurrentStep(steps);

        // Programar pasos siguientes
        this.scheduleSteps(steps);
    }

    // Programar ejecución automática de pasos
    scheduleSteps(steps) {
        let accumulatedTime = 0;

        steps.forEach((_, index) => {
            if (index > 0) { // El primer paso ya se ejecutó
                accumulatedTime += this.stepIntervals[index - 1];
                
                setTimeout(() => {
                    if (this.isRunning && index < steps.length) {
                        this.currentStepIndex = index;
                        this.executeCurrentStep(steps);
                    }
                }, accumulatedTime);
            }
        });

        // Programar finalización
        const totalDuration = this.stepIntervals.reduce((sum, duration) => sum + duration, 0);
        setTimeout(() => {
            if (this.isRunning) {
                this.completeDrill();
            }
        }, totalDuration);
    }

    // Ejecutar paso actual
    executeCurrentStep(steps) {
        if (this.currentStepIndex < steps.length) {
            const currentStep = steps[this.currentStepIndex];
            
            if (this.onStepChange) {
                this.onStepChange({
                    stepNumber: this.currentStepIndex + 1,
                    totalSteps: this.totalSteps,
                    stepText: currentStep,
                    progress: ((this.currentStepIndex + 1) / this.totalSteps) * 100
                });
            }

            // Mostrar notificación del paso
            this.showStepNotification(currentStep);
        }
    }

    // Mostrar notificación del paso actual
    showStepNotification(stepText) {
        // Usar la API de notificaciones si está disponible
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(`Paso ${this.currentStepIndex + 1}/${this.totalSteps}`, {
                body: stepText.substring(0, 100) + '...',
                icon: '/assets/icons/icon-192.png'
            });
        }
        
        // También mostrar notificación en la interfaz
        if (typeof showStepNotification === 'function') {
            showStepNotification(stepText, this.currentStepIndex + 1, this.totalSteps);
        }
    }

    // Actualizar cronómetro
    updateTimer() {
        this.elapsedTime = Date.now() - this.startTime;
        
        if (this.onTimerUpdate) {
            this.onTimerUpdate({
                elapsed: this.elapsedTime,
                formatted: this.formatTime(this.elapsedTime),
                currentStep: this.currentStepIndex + 1,
                totalSteps: this.totalSteps
            });
        }
    }

    // Formatear tiempo (mm:ss)
    formatTime(milliseconds) {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    // Completar simulacro
    completeDrill() {
        this.stop();
        
        if (this.onDrillComplete) {
            this.onDrillComplete({
                totalTime: this.elapsedTime,
                formattedTime: this.formatTime(this.elapsedTime),
                totalSteps: this.totalSteps
            });
        }
    }

    // Pausar simulacro
    pause() {
        if (this.isRunning) {
            clearInterval(this.timerInterval);
            this.isRunning = false;
        }
    }

    // Reanudar simulacro
    resume() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.startTime = Date.now() - this.elapsedTime;
            this.timerInterval = setInterval(() => {
                this.updateTimer();
            }, 1000);
        }
    }

    // Detener simulacro
    stop() {
        this.isRunning = false;
        clearInterval(this.timerInterval);
        this.elapsedTime = 0;
        this.currentStepIndex = 0;
    }

    // Saltar al siguiente paso
    nextStep(steps) {
        if (this.currentStepIndex < steps.length - 1) {
            this.currentStepIndex++;
            this.executeCurrentStep(steps);
        }
    }

    // Saltar al paso anterior
    previousStep(steps) {
        if (this.currentStepIndex > 0) {
            this.currentStepIndex--;
            this.executeCurrentStep(steps);
        }
    }

    // Obtener estado actual
    getStatus() {
        return {
            isRunning: this.isRunning,
            currentStep: this.currentStepIndex + 1,
            totalSteps: this.totalSteps,
            elapsedTime: this.elapsedTime,
            formattedTime: this.formatTime(this.elapsedTime)
        };
    }
}

// Instancia global del cronómetro
const drillTimer = new DrillTimer();