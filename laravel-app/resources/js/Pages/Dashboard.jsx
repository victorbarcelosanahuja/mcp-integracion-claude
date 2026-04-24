import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import EmotionTracker from '@/Components/EmotionTracker';
import { useEffect, useState, useRef } from 'react';

export default function Dashboard({ initialGames }) {
    const [games, setGames] = useState(initialGames || []);
    const [playingGameId, setPlayingGameId] = useState(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const iframeRef = useRef(null);

    const { data, setData, post, processing, reset } = useForm({
        body: '',
        game_id: null,
    });

    // --- FUNCIÓN QUE FALTABA: ACTIVAR PANTALLA GRANDE ---
    const toggleExpand = (id) => {
        setPlayingGameId(id);
        setIsExpanded(true);
    };

    // --- BLOQUEO DE SCROLL (Para jugar con flechas) ---
    useEffect(() => {
        if (isExpanded) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => { document.body.style.overflow = 'auto'; };
    }, [isExpanded]);

    useEffect(() => {
        window.Echo.channel('lobby')
            .listen('GameAdded', (e) => {
                const newGame = { ...e.game, comments: [] };
                setGames((prev) => [newGame, ...prev]);
            })
            .listen('CommentSent', (e) => {
                setGames((prevGames) => 
                    prevGames.map((game) => {
                        if (game.id === e.comment.game_id) {
                            return {
                                ...game,
                                comments: [e.comment, ...(game.comments || [])]
                            };
                        }
                        return game;
                    })
                );
            });

        return () => window.Echo.leave('lobby');
    }, []);

    const submitComment = (e, gameId) => {
        e.preventDefault();
        // Aseguramos que el game_id esté en los datos antes de enviar
        post(route('comments.store'), {
            preserveScroll: true,
            onSuccess: () => reset('body'),
        });
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold text-gray-800">Centro de Juegos Real-Time</h2>}>
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    
                    {/* MODO CINE / PANTALLA GRANDE */}
                    {isExpanded && playingGameId && (
                        <div className="fixed inset-0 z-50 flex flex-col bg-black p-4">
                            <div className="flex justify-between items-center mb-4 text-white">
                                <h3 className="text-2xl font-bold">{games.find(g => g.id === playingGameId)?.title}</h3>
                                <button 
                                    onClick={() => { setIsExpanded(false); setPlayingGameId(null); }} 
                                    className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-full font-bold transition"
                                >
                                    CERRAR JUEGO
                                </button>
                            </div>
                            <div className="flex-grow bg-black rounded-xl overflow-hidden border-2 border-blue-500">
                                <iframe 
                                    ref={iframeRef} 
                                    src={games.find(g => g.id === playingGameId)?.url} 
                                    className="w-full h-full" 
                                    allow="autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </div>
                    )}

                    {/* GRILLA DE JUEGOS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {games.map((game) => (
                            <div key={game.id} className="bg-white rounded-2xl shadow-xl overflow-hidden border flex flex-col transition-all hover:shadow-2xl">
                                {/* Portada / Preview */}
                                <div className="relative aspect-video bg-slate-900">
                                    <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                                        <svg className="w-12 h-12 text-blue-500 opacity-50" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4l12 6-12 6z"/></svg>
                                    </div>
                                </div>

                                <div className="p-5 flex flex-col flex-grow">
                                    <h3 className="text-xl font-bold text-blue-600 truncate">{game.title}</h3>
                                    <p className="text-gray-500 text-sm mb-4 h-10 overflow-hidden line-clamp-2">{game.description}</p>
                                    
                                    <div className="flex gap-2 mb-6">
                                        <button 
                                            onClick={() => toggleExpand(game.id)} 
                                            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-bold text-sm transition"
                                        >
                                            PANTALLA GRANDE
                                        </button>
                                    </div>

                                    {/* SECCIÓN DE COMENTARIOS */}
                                    <div className="border-t pt-4">
                                        <h4 className="font-bold text-sm mb-3">Comunidad</h4>
                                        
                                        <form onSubmit={(e) => {
                                            data.game_id = game.id; // Asignamos el ID al vuelo
                                            submitComment(e, game.id);
                                        }} className="mb-4">
                                            <input 
                                                type="text" 
                                                placeholder="Escribe un comentario..." 
                                                className="w-full text-sm border-gray-300 rounded-lg focus:ring-blue-500"
                                                value={data.game_id === game.id ? data.body : ''}
                                                onChange={(e) => setData({ ...data, body: e.target.value, game_id: game.id })}
                                            />
                                        </form>

                                        <div className="space-y-3 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                                            {game.comments && game.comments.length > 0 ? (
                                                game.comments.map((comment) => (
                                                    <div key={comment.id} className="bg-gray-50 p-2 rounded-lg border border-gray-100">
                                                        <p className="text-[10px] font-bold text-blue-700 uppercase">{comment.user?.name}</p>
                                                        <p className="text-xs text-gray-700">{comment.body}</p>
                                                    </div>
                                                ))
                                            ) : (
                                                <p className="text-xs text-gray-400 italic">No hay comentarios aún.</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <EmotionTracker />
        </AuthenticatedLayout>
    );
}