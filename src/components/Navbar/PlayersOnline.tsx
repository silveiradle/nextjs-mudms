import { useState, useEffect } from "react";

const PlayersOnline = () => {

    const [playersOnline, setPlayersOnline] = useState<number | null>(null);
    const [isLoadingPlayers, setLoadingPlayers] = useState<Boolean>(true);

    useEffect(() => {
        async function fetchOnlinePlayers() {
            try {
                const response = await fetch("/api/info/online");

                if (!response.ok) {
                    const errorMessage = `Erro ${response.status}: ${response.statusText}`;
                    throw new Error(errorMessage);
                }

                const data = await response.json();

                if (!data || typeof data.online !== "number") {
                    setPlayersOnline(null);
                    setLoadingPlayers(false);
                    throw new Error("Resposta inválida do servidor.");
                }

                setPlayersOnline(data.online);
                setLoadingPlayers(false);
            } catch (error) {
                console.error("Erro ao carregar os jogadores online:", error);
                setPlayersOnline(null);
            }
        }

        fetchOnlinePlayers();

        const interval = setInterval(fetchOnlinePlayers, 5000);

        return () => clearInterval(interval);
    })

    return (
        <div className="px-6 py-1 rounded-md text-white flex flex-col items-center gap-2 text-sm tracking-wide">
            {
                isLoadingPlayers ?
                    <p>Carregando...</p>
                    :
                    playersOnline !== null ? <span className="flex flex-row gap-2 items-center">
                        <div className="flex flex-col items-center justify-center relative">
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-ping absolute"></div>
                            <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></div>
                        </div>
                        <b className="text-green-400">{playersOnline} Jogadores</b>
                    </span>
                        :
                        <span className="flex flex-row gap-2 items-center">
                            <div className="flex flex-col items-center justify-center relative">
                                <div className="h-2 w-2 rounded-full bg-red-500 animate-ping absolute"></div>
                                <div className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse"></div>
                            </div>
                            <b className="text-red-400">Servidor Offline</b>
                        </span>
            }
        </div>
    )
}

export default PlayersOnline;