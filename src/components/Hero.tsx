"use client";

import Image from "next/image";  
import RegisterForm from "./RegisterForm";

const Hero = () => {
    return (
        <section className="min-h-[60vh] from-accent to-primary via-secondary bg-radial-[at_75%_100%] relative flex flex-col justify-center overflow-hidden">
            <article className="grid grid-cols-1 md:grid-cols-2 p-8 gap-4 xl:w-4/5 mx-auto items-center">
                <div className="flex flex-col items-center justify-center gap-4 text-white w-3/5 mx-auto">
                    <figure className="flex flex-col items-center">
                        <Image
                            src="/assets/images/logo.png"
                            alt="Logotipo do servidor MU Dimension"
                            width={300}
                            height={150} 
                            style={{ width: "auto", height: "auto" }}
                        />
                        <figcaption className="sr-only">Logotipo do servidor MU Dimension</figcaption>
                    </figure>

                    <h1 id="header-title" className="inline-flex gap-2 text-4xl font-bold">
                        <span>MU</span>
                        <span className="text-accent">DIMENSION</span>
                    </h1>

                    <h2 className="md:text-lg lg:text-xl">Sua diversão começa aqui!</h2>

                    <button
                        onClick={() => window.open("https://discord.gg/V78dMdmx", "_blank", "noopener,noreferrer")}
                        className="w-fit my-8 animate-bounce px-4 py-2 rounded-md border-[1px] border-accent text-white flex flex-row items-center justify-center gap-4 hover:bg-accent transition-colors hover:cursor-pointer"
                    >
                        <Image
                            src="/assets/images/discord.svg" // Caminho correto para a imagem do Discord
                            alt="Ícone do Discord"
                            width={16} // Define tamanho para melhor renderização
                            height={16}
                        />
                        <b>Discord</b> →
                    </button>
                </div>

                <RegisterForm />
            </article>
        </section>
    );
};

export default Hero;