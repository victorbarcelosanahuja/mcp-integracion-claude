import { useEffect, useRef, useState } from 'react';
import axios from 'axios';

export default function EmotionTracker() {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [emotion, setEmotion] = useState("Analizando...");

    useEffect(() => {
        // 1. Encender la cámara
        navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
            if (videoRef.current) videoRef.current.srcObject = stream;
        });

        // 2. Intervalo de análisis (cada 3 segundos)
        const interval = setInterval(() => {
            analyzeFace();
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const analyzeFace = async () => {
        if (!videoRef.current || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const video = videoRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);

        const imageData = canvas.toDataURL('image/jpeg');

        try {
            // Enviamos la foto a nuestra ruta de Laravel que hace de puente con Python
            const response = await axios.post('/analyze-emotion-proxy', { image: imageData });
            setEmotion(response.data.emotion);
        } catch (error) {
            console.error("Error analizando emoción", error);
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-50 p-2 bg-black/80 rounded-lg shadow-xl border border-blue-500 w-48">
            <video ref={videoRef} autoPlay muted className="w-full rounded mb-2" />
            <canvas ref={canvasRef} className="hidden" />
            <div className="text-center">
                <p className="text-xs text-blue-300 uppercase font-bold">Estado de Ánimo</p>
                <p className="text-xl text-white capitalize">{emotion}</p>
            </div>
        </div>
    );
}