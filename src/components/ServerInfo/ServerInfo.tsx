import { useMemo } from "react"; 
import rates from "@/app/serverRates";
import DetailLabel from "./detailLabel";

const ServerInfo = () => {
    const infoSections = useMemo(() => [
        {
            title: "Detalhes",
            details: [
                { label: "Season", value: rates.season },
                { label: "Experiência", value: rates.experience },
                { label: "Drop de Monstros", value: rates.monsterDrop },
                { label: "Reset", value: rates.reset },
                { label: "Master Reset", value: rates.masterReset },
                { label: "Max Stats", value: rates.maxStats.toLocaleString() },
            ],
        },
        {
            title: "Success Rates",
            details: [
                { label: "Chaos Machine", value: rates.successRates.chaosMachine },
                { label: "Bless Success", value: rates.successRates.blessSuccess },
                { label: "Soul Success", value: rates.successRates.soulSuccess },
                { label: "Life Success", value: rates.successRates.lifeSuccess },
                { label: "D. Raven Success", value: rates.successRates.darkRavenSuccess },
                { label: "D. Horse Success", value: rates.successRates.darkHorseSuccess },
            ],
        },
        {
            title: "Eventos",
            details: [
                { label: "Golden Dragon", value: rates.events.goldenDragon },
                { label: "Castle Siege", value: rates.events.castleSiege },
                { label: "Blood Castle", value: rates.events.bloodCastle },
                { label: "Chaos Castle", value: rates.events.chaosCastle },
                { label: "Kanturu", value: rates.events.kanturu },
                { label: "Raklion", value: rates.events.raklion },
            ],
        },
    ], []);

    return (
        <section
            id="infos"
            className="from-accent to-primary via-secondary bg-radial-[at_100%_10%] grid grid-flow-col grid-cols-12"
            aria-labelledby="info-section-title"
        >
            <div className="hidden md:flex md:col-span-1 lg:col-span-2 min-h-full"></div>

            <div className="p-8 col-span-12 md:col-span-10 lg:col-span-8 min-h-full flex flex-col items-center">


                <h2 id="ranking-section-title" className="text-gray-500 pb-4">
                    Informações do Servidor
                </h2>

                <div className="w-full 2xl:w-[90%] gap-4 border-[1px] border-accent rounded-lg items-start justify-center flex flex-row flex-wrap">
                    {infoSections.map((section, index) => (
                        <article
                            key={index}
                            className="w-[280px] flex flex-col items-center justify-center gap-12 p-8"
                            aria-labelledby={`section-title-${index}`}
                        >
                            <h3 id={`section-title-${index}`} className="text-2xl font-semibold tracking-wider text-accent">
                                {section.title}
                            </h3>

                            <dl className="h-full flex flex-col items-start justify-center gap-8">
                                {section.details.map((detail, i) => (
                                    <div key={i} className="flex gap-4">
                                        <DetailLabel label={detail.label} value={detail.value} />
                                    </div>
                                ))}
                            </dl>
                        </article>
                    ))}
                </div>
            </div>

            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>
        </section>
    );
};

export default ServerInfo;
