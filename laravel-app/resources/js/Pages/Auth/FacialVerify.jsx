import { useState, useRef, useEffect } from 'react';
import { useForm, Head } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import PrimaryButton from '@/Components/PrimaryButton';

export default function FacialVerify() {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [capturedImage, setCapturedImage] = useState(null);
    const [cameraReady, setCameraReady] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        live_image: '',
        document_image: '',
    });

    // Iniciar la cámara al cargar la página
    useEffect(() => {
        navigator.mediaDevices.getUserMedia({ video: { width: 400, height: 300 } })
            .then(stream => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    setCameraReady(true);
                }
            })
            .catch(err => console.error("Error con la cámara:", err));
    }, []);

    const capture = () => {
        const context = canvasRef.current.getContext('2d');
        context.drawImage(videoRef.current, 0, 0, 400, 300);
        const image = canvasRef.current.toDataURL('image/jpeg', 0.7); // 0.7 para comprimir un poco
        setCapturedImage(image);
        setData('live_image', image);
    };

    const submit = (e) => {
        e.preventDefault();
        if (!data.document_image) {
            alert("Por favor, sube primero una foto de referencia.");
            return;
        }
        post(route('facial.verify.post'));
    };

    return (
        <GuestLayout>
            <Head title="Verificación Facial" />
            
            <div className="mb-6 text-center">
                <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                    Seguridad Biométrica
                </h2>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Sube una foto de tu DNI o perfil y captura tu cara actual para entrar.
                </p>
            </div>

            <div className="space-y-4">
                {/* 1. Subir foto de referencia */}
                <div>
                    <label className="block font-medium text-sm text-gray-700 dark:text-gray-300 mb-1">
                        Foto de referencia (DNI/Perfil):
                    </label>
                    <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => {
                            const reader = new FileReader();
                            reader.onload = (f) => setData('document_image', f.target.result);
                            reader.readAsDataURL(e.target.files[0]);
                        }}
                        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                </div>

                {/* 2. Video en directo */}
                <div className="relative bg-black rounded-lg overflow-hidden border-2 border-gray-700">
                    <video ref={videoRef} autoPlay playsInline className="w-full h-auto" />
                    <canvas ref={canvasRef} width="400" height="300" className="hidden" />
                    {!cameraReady && <p className="text-white p-4">Cargando cámara...</p>}
                </div>

                {/* 3. Botones de acción */}
                <div className="flex flex-col gap-3">
                    <button 
                        type="button"
                        onClick={capture}
                        className="inline-flex justify-center items-center px-4 py-2 bg-gray-800 dark:bg-gray-200 border border-transparent rounded-md font-semibold text-xs text-white dark:text-gray-800 uppercase tracking-widest hover:bg-gray-700 dark:hover:bg-white focus:bg-gray-700 dark:focus:bg-white active:bg-gray-900 dark:active:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition ease-in-out duration-150"
                    >
                        📸 Capturar Foto Actual
                    </button>

                    {capturedImage && (
                        <div className="mt-2 text-center">
                            <p className="text-xs text-green-500 mb-2">¡Foto capturada con éxito!</p>
                            <PrimaryButton 
                                onClick={submit} 
                                disabled={processing}
                                className="w-full justify-center"
                            >
                                {processing ? 'Procesando IA...' : 'Verificar e Identificar'}
                            </PrimaryButton>
                        </div>
                    )}
                </div>

                {errors.facial && (
                    <div className="mt-4 p-2 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
                        {errors.facial}
                    </div>
                )}
            </div>
        </GuestLayout>
    );
}