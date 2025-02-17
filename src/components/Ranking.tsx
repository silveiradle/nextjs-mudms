"use client";

import { useEffect, useState } from "react";
import RankingCard from "./RankingCard";

interface Player {
    name: string;
    class: string;
    count: number;
}

const Ranking = () => {
    const [ranking, setRanking] = useState<Player[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchRanking() {
            try {
                const response = await fetch("/api/ranking/reset", { cache: "no-store" });

                if (!response.ok) {
                    throw new Error(`Erro ${response.status}: ${response.statusText}`);
                }

                const data = await response.json();
                
                setRanking(data.ranking);
            } catch (err: any) {
                console.error("Erro ao carregar o ranking:", err);
                setError(err.message || "Erro ao carregar ranking.");
            } finally {
                setIsLoading(false);
            }
        }

        fetchRanking();
    }, []);

    return (
        <div
            id="ranking"
            className="p-4 grid grid-cols-1 gap-4 md:gap-12 md:flex md:flex-row md:justify-center md:items-center mx-auto w-full place-items-center"
        >
            {isLoading ? (
                <p className="text-gray-500">Carregando ranking...</p>
            ) : error ? (
                <p className="text-red-500">{error}</p>
            ) : ranking.length === 0 ? (
                <p className="text-gray-500">Nenhum jogador no ranking.</p>
            ) : (
                ranking.map((player, index) => (
                    <RankingCard
                        key={index}
                        charRank={index + 1}
                        charClass={player.class}
                        name={player.name}
                        label="Resets"
                        value={String(player.count)}
                    />
                ))
            )}
        </div>
    );
};

export default Ranking;
