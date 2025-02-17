"use client";

import { useCallback } from "react";
import { smoothScrollTo } from "../../utils/smoothScrollTo"; 
import PlayersOnline from "./PlayersOnline";

const Navbar = () => {
    const routes = [
        { ref: "inicio", label: "Início" },
        { ref: "sobre", label: "Sobre" },
        { ref: "ranking", label: "Ranking" },
        { ref: "infos", label: "Informações" },
        { ref: "downloads", label: "Download" },
    ];

    const handleScroll = useCallback((id: string) => {
        const section = document.getElementById(id);
        if (section) {
            const offsetTop = section.offsetTop;
            smoothScrollTo(offsetTop);
        }
    }, [smoothScrollTo]);

    return (
        <nav
            className="h-[60px] bg-secondary p-4 flex justify-between items-center px-4 xl:px-12"
            role="navigation"
            aria-label="Menu de Navegação"
        >
            <div className="flex flex-row items-center justify-center">
                <img src="/assets/images/logo.png" className="h-10 w-10" alt="Logo MU Dimension" />
                <span className="font-bold text-white inline-flex gap-1">
                    MU <span className="text-accent">DIMENSION</span>
                </span>
            </div>

            <ul className="hidden lg:flex gap-8 text-text">
                {routes.map((route) => (
                    <li key={route.ref}>
                        <button
                            onClick={() => handleScroll(route.ref)}
                            className="hover:border-b-[1px] px-4 border-accent rounded-md transition-colors focus:outline-none focus:border-b-[1px] cursor-pointer hover:bg-accent-hover hover:text-white"
                        >
                            {route.label}
                        </button>
                    </li>
                ))}
                <button
                    onClick={() => window.open("https://discord.gg/V78dMdmx", "_blank", "noopener,noreferrer")}
                    className="hover:border-b-[1px] px-4 border-accent rounded-md transition-colors focus:outline-none focus:border-b-[1px] cursor-pointer hover:bg-accent-hover hover:text-white"
                >
                    Discord
                </button>
            </ul>


            <PlayersOnline />
        </nav>
    );
};

export default Navbar;
