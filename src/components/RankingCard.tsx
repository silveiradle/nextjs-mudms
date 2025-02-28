import React from "react";
import { useMemo } from "react";

interface RankingCardProps {
    charRank: number;
    name: string;
    charClass: string;
    label: string;
    value: string;
    isLoading?: boolean;
}

const RankingCard: React.FC<RankingCardProps> = React.memo(({ charRank, name, charClass, label, value, isLoading }) => {
    const formattedRank = useMemo(() => `#${charRank}`, [charRank]);

    const renderRankColor = (rank: number) => {
        switch (rank) {
            case 1:
                return "text-yellow-500";
            case 2:
                return "text-stone-400";
            case 3:
                return "text-orange-600";
            default:
                return "text-white";
        }
    }

    return (
        <article
            className="h-[150px] w-[300px] bg-gradient-to-br from-primary to-secondary hover:scale-105 transition-transform p-4 rounded-lg border-[1px] border-border flex flex-row items-center cursor-default text-white "
            aria-label={`Ranking ${charRank} - ${name ?? "desconhecido"}`}
        >
            <div className="h-full w-full flex flex-col">
                <div className="w-full h-1/5">
                    <h3 className="inline-flex items-center gap-2 text-gray-600 text-xl">
                        <span className={renderRankColor(charRank) + ` font-bold`}>{isLoading ? "Carregando..." : (formattedRank ?? "Desconhecido")}</span>
                        Lugar
                    </h3>
                </div>

                <div className="w-full h-full flex flex-col justify-end">
                    <p className="text-xl font-bold tracking-wider">{isLoading ? "Carregando..." : (name ?? "Desconhecido")}</p>
                    <p className="text-gray-600 text-sm">{isLoading ? "Carregando..." : (charClass ?? "Desconhecido")}</p>
                </div>
            </div>

            <div className="h-full w-2/3 flex flex-col items-center justify-center">
                <p className="text-gray-600">{isLoading ? "Carregando..." : (label ?? "")}</p>
                <p className="text-6xl text-accent font-bold">{isLoading ? "Carregando..." : (value ?? "")}</p>
            </div>
        </article>
    );
});

RankingCard.displayName = "RankingCard";

export default RankingCard;
