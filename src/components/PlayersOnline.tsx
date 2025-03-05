"use client"

import { useState, useEffect } from "react";

const PlayersOnline = () => {

    const [playersOnline, setPlayersOnline] = useState<number | null>(null);
    const [isLoadingPlayers, setLoadingPlayers] = useState<boolean>(true);

    useEffect(() => {
        async function fetchOnlinePlayers() {
            try {
                const response = await fetch("/api/info/online");

                setLoadingPlayers(false);

                if (!response.ok || !response) return setPlayersOnline(null);

                const data = await response.json();

                if (!data || data.online === null) return setPlayersOnline(null);

                setPlayersOnline(data.online);
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (error) {
                setPlayersOnline(null);
                setLoadingPlayers(false);
            }
        }
        fetchOnlinePlayers();
    })

    return (
        <div className="px-6 py-1 rounded-md text-white flex flex-col items-center gap-2 text-sm tracking-wide">
            {
                isLoadingPlayers
                    ? <p className="animate-pulse text-green-400">... Conectando</p>
                    : playersOnline !== null ? <span className="flex flex-row gap-2 items-center">
                        <div className="flex flex-col items-center justify-center relative">
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-ping absolute"></div>
                            <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></div>
                        </div>
                        <b className="text-green-400 font-normal">{playersOnline} Jogadores</b>
                    </span>
                        : <b className="bg-red-500 text-white px-2 py-1 rounded-sm font-normal">Erro</b>
            }
        </div>
    )
}

export default PlayersOnline;