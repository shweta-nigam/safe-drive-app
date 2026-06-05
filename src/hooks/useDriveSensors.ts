import {
    Accelerometer,
    Gyroscope,
    DeviceMotion,
} from "expo-sensors";
import { useDrive }
    from "../context/DriveContext";
import { useRef } from "react";




export const useDriveSensors = () => {
    const { setScore, setStats, setIsDriving, setDuration, setEvents } = useDrive()

    const accelerometerSub = useRef<any>(null);
    const gyroscopeSub = useRef<any>(null);
    const motionSub = useRef<any>(null);

    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const detectHarshBrake = () => {
        setStats((prev) => ({
            ...prev,
            harshBraking: prev.harshBraking + 1,
        }))
        setEvents(prev => [
            ...prev,
            "Harsh Brake Detected"
        ])

        setScore((prev) => Math.max(prev - 5, 0))
    }

    const detectHarshAcceleration = () => {
        setStats((prev) => ({
            ...prev,
            harshAcceleration: prev.harshAcceleration + 1,
        }))

        setEvents(prev => [
            ...prev,
            "Harsh Acceleration Detected",
        ]);

        setScore((prev) => Math.max(prev - 5, 0))
    }

    const detectSharpTurn = () => {
        setStats((prev) => ({
            ...prev,
            sharpTurns: prev.sharpTurns + 1,
        }))
        setEvents(prev => [
            ...prev,
            "Sharp Turn Detected",
        ]);

        setScore((prev) => Math.max(prev - 10, 0))
    }

    const detectPhoneHandling = () => {
        setStats((prev) => ({
            ...prev,
            phoneHandling: prev.phoneHandling + 1,
        }))

        setEvents(prev => [
  ...prev,
  "Phone Handling Detected",
]);

        setScore((prev) => Math.max(prev - 5, 0))
    }


    const startAccelerometer = () => {
        Accelerometer.setUpdateInterval(500)

        accelerometerSub.current = Accelerometer.addListener((data) => {
            const y = data.y;

            if (y < - 2.5) {   // why 2.5 ? ---> A sudden negative acceleration often indicates braking.
                detectHarshBrake()
            }

            if (y > 2.5) { // Positive acceleration spike.
                detectHarshAcceleration();
            }

        })
    }



    const startGyroscope = () => {
        Gyroscope.setUpdateInterval(500);
        gyroscopeSub.current = Gyroscope.addListener(
            (data) => {
                const turn = Math.abs(data.z);
                if (turn > 2) {
                    detectSharpTurn()
                }
            }
        )
    }

    const startMotion = () => {
        DeviceMotion.setUpdateInterval(500);
        motionSub.current = DeviceMotion.addListener((data) => {
            const beta = Math.abs(data.rotation?.beta ?? 0);
            const gamma = Math.abs(data.rotation?.gamma ?? 0);

            if (beta > 1.2 || gamma > 1.2) {
                detectPhoneHandling();
            }
        })
    }

    const startTimer = () => {
        timerRef.current = setInterval(() => {
            setDuration(prev => prev + 1);
        }, 1000);
    }

    const stopTimer = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
        }
    }

    const startDrive = () => {
        setDuration(0);
        setIsDriving(true)

        startTimer()

        startAccelerometer();
        startGyroscope();
        startMotion();
        setStats(prev => ({
            ...prev,
            trips: prev.trips + 1,
        }));
    }

    const stopDrive = () => {
        stopTimer();

        accelerometerSub.current?.remove();
        gyroscopeSub.current?.remove();
        motionSub.current?.remove();

        setIsDriving(false);
    }



    return {
        startDrive,
        stopDrive,
    };
}


