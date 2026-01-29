import { Accelerometer, Gyroscope } from 'expo-sensors';
import { Platform } from 'react-native';

class MotionDetectionService {
    constructor() {
        this.accelerometerSubscription = null;
        this.history = [];
        this.limit = 15; // ~3 seconds of data
        this.onStateChange = null;
        this.currentMode = 'meditation';
        this.isAvailable = Platform.OS !== 'web'; // Sensors not available on web

        // Thresholds for Variance (Lower = Stricter)
        this.THRESHOLDS = {
            meditation: {
                STILL: 0.015,   // Higher strictness for zen-like stillness
                SMOOTH: 0.15,
            },
            yoga: {
                STILL: 0.04,    // More lenient stillness
                SMOOTH: 0.5,    // Wide range for controlled flow
            }
        };
    }

    async checkAvailability() {
        if (Platform.OS === 'web') {
            return false;
        }

        try {
            // Check if Accelerometer is available
            const available = await Accelerometer.isAvailableAsync();
            this.isAvailable = available;
            return available;
        } catch (error) {
            console.log('Accelerometer not available:', error);
            this.isAvailable = false;
            return false;
        }
    }

    async start(mode = 'meditation', onStateChange) {
        this.onStateChange = onStateChange;
        this.currentMode = mode;
        this.history = [];

        // Check availability first
        const available = await this.checkAvailability();
        if (!available) {
            console.log('Motion detection not available on this platform');
            // Call with default STILL state for web
            if (this.onStateChange) {
                this.onStateChange('STILL', 0);
            }
            return;
        }

        try {
            Accelerometer.setUpdateInterval(200);
            this.accelerometerSubscription = Accelerometer.addListener(data => {
                this.processData(data);
            });
        } catch (error) {
            console.error('Error starting motion detection:', error);
            // Fallback to STILL state
            if (this.onStateChange) {
                this.onStateChange('STILL', 0);
            }
        }
    }

    stop() {
        if (this.accelerometerSubscription) {
            try {
                this.accelerometerSubscription.remove();
            } catch (error) {
                console.log('Error removing accelerometer subscription:', error);
            }
            this.accelerometerSubscription = null;
        }
        this.history = [];
    }

    processData(data) {
        // Compute gravity-normalized magnitude
        // Subtract 1.0 because earth gravity is baseline
        const magnitude = Math.sqrt(data.x ** 2 + data.y ** 2 + data.z ** 2);
        const relativeMotion = Math.abs(magnitude - 1.0);

        this.history.push(relativeMotion);
        if (this.history.length > this.limit) {
            this.history.shift();
        }

        if (this.history.length === this.limit) {
            this.classifyMotion();
        }
    }

    classifyMotion() {
        const avg = this.history.reduce((a, b) => a + b) / this.history.length;
        const variance = this.history.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / this.history.length;

        const config = this.THRESHOLDS[this.currentMode];
        let state = 'STILL';

        if (variance > config.SMOOTH) {
            state = 'ERRATIC_MOVEMENT';
        } else if (variance > config.STILL) {
            state = 'SMOOTH_MOVEMENT';
        } else {
            state = 'STILL';
        }

        if (this.onStateChange) {
            this.onStateChange(state, variance);
        }
    }
}

export default new MotionDetectionService();
