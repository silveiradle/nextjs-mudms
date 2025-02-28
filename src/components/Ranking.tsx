"use client";

import { useEffect, useState } from "react";
import RankingCard from "./RankingCard";
import getClassName from "@/utils/getClassName";

interface Player {
    name: string;
    class: number;
    count: number;
}

const Ranking = () => {
    const [ranking, setRanking] = useState<Player[] | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        async function fetchRanking() {
            try {
                const response = await fetch("/api/ranking/reset");

                setIsLoading(false);

                if (!response.ok) return setRanking(null);

                const text = await response.text();

                if (!text) return setRanking(null);

                const data = JSON.parse(text);

                if (!data || !Array.isArray(data.ranking)) return setRanking(null);

                setRanking(data.ranking);
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (err) {
                setIsLoading(false);
                return setRanking(null);
            } finally {
                setIsLoading(false);
            }
        }

        fetchRanking();
    }, []);

    return (
        <div
            id="ranking"
            className=" p-4 grid grid-cols-1 gap-4 md:gap-12 md:flex md:flex-row md:justify-center md:items-center mx-auto w-full place-items-center"
        >  {
                isLoading ? <p className="text-accent animate-pulse">Calculando ranking ...</p>
                    : ranking === null ?
                        <p className="bg-red-500 text-white px-2 py-1 rounded-sm">Não foi possível carregar o ranking.</p>
                        : ranking.map((player, index) => (
                            <RankingCard
                                key={index}
                                charRank={index + 1}
                                charClass={getClassName(player.class)}
                                name={player.name}
                                label="Resets"
                                value={String(player.count)}
                            />))
            }

        </div>
    );
};

export default Ranking;
