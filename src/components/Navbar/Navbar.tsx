"use client";

import Image from "next/image";
import { smoothScrollTo } from "../../utils/smoothScrollTo";
import Link from "next/link";
import PlayersOnline from "../PlayersOnline";

const Navbar = () => {
    const routes = [
        { ref: "inicio", label: "Início" },
        { ref: "sobre", label: "Sobre" },
        { ref: "ranking", label: "Ranking" },
        { ref: "infos", label: "Informações" },
        { ref: "downloads", label: "Download" },
    ];

    const discordLink = process.env.NEXT_PUBLIC_DISCORD_LINK;

    const handleScroll = (id: string) => {
        const section = document.getElementById(id);
        if (section) {
            const offsetTop = section.offsetTop;
            smoothScrollTo(offsetTop);
        }
    };

    return (
        <nav
            className="h-[60px] bg-secondary p-4 flex justify-between items-center px-4 xl:px-12"
            role="navigation"
            aria-label="Menu de Navegação"
        >
            <div className="flex flex-row items-center justify-center">
                <Image
                    width={45}
                    height={45}
                    src="/assets/images/logo.png"
                    alt="Logo MU Dimension"
                    style={{ width: "auto", height: "auto" }}
                />
                <span className="font-bold text-white inline-flex gap-1">
                    MU <span className="text-accent">DIMENSION</span>
                </span>
            </div>

            <ul className="hidden lg:flex gap-8 text-text">
                {routes.map((route) => (
                    <li key={route.ref}>
                        <button
                            onClick={() => handleScroll(route.ref)}
                            className="px-4 py-1 rounded-md transition-colors focus:outline-none cursor-pointer hover:bg-accent-hover hover:text-white"
                        >
                            {route.label}
                        </button>
                    </li>
                ))}

                <button
                    onClick={() => window.open(discordLink, "_blank", "noopener,noreferrer")}
                    className="px-4 py-1 rounded-md transition-colors focus:outline-none cursor-pointer hover:bg-accent-hover hover:text-white"
                >
                    Discord
                </button>

            </ul>

            <div className="flex flex-row items-center justify-center gap-2">
                <PlayersOnline />

                <Link href={"/login"} className="hidden px-4 py-1 text-white bg-gradient-to-r from-accent hover:bg-gradient-r hover:from-accent hover:to-accent transition-colors to-secondary rounded-md border-[1px] border-accent">
                    Painel →
                </Link>
            </div>



        </nav>
    );
};

export default Navbar;
