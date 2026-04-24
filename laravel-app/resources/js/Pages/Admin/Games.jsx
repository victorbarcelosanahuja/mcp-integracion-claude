import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm, Head } from '@inertiajs/react';

export default function Games() { // Eliminamos { auth } de aquí
    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        url: '',
        description: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('games.store'), { 
            onSuccess: () => reset(),
            forceFormData: true // Recomendado para Laravel
        });
    };

    return (
        // No pasamos user={auth.user} porque AuthenticatedLayout ya lo coge internamente
        <AuthenticatedLayout
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Administrar Juegos</h2>}
        >
            <Head title="Administrar Juegos" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <form onSubmit={submit}>
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Publicar un nuevo juego</h3>
                            
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">Título</label>
                                <input 
                                    type="text" 
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                                    value={data.title} 
                                    onChange={e => setData('title', e.target.value)} 
                                />
                                {errors.title && <div className="text-red-500 text-xs mt-1">{errors.title}</div>}
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">URL del Juego (URL de Iframe)</label>
                                <input 
                                    type="url" 
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                                    value={data.url} 
                                    onChange={e => setData('url', e.target.value)} 
                                />
                                {errors.url && <div className="text-red-500 text-xs mt-1">{errors.url}</div>}
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">Descripción</label>
                                <textarea 
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                                    value={data.description} 
                                    onChange={e => setData('description', e.target.value)} 
                                />
                                {errors.description && <div className="text-red-500 text-xs mt-1">{errors.description}</div>}
                            </div>

                            <div className="flex items-center justify-end">
                                <button 
                                    type="submit" 
                                    disabled={processing} 
                                    className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-700 active:bg-blue-900 focus:outline-none focus:border-blue-900 focus:ring ring-blue-300 disabled:opacity-25 transition ease-in-out duration-150"
                                >
                                    {processing ? 'Guardando...' : 'Publicar Juego'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}