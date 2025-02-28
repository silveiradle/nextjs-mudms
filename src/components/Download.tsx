"use client"

import Button from "./Button"

const Download = () => {
    const downloadLink = process.env.NEXT_PUBLIC_CLIENT_LINK;

    return (
        <section id="downloads" className="w-full h-[320px] from-accent to-primary via-secondary bg-radial-[at_10%_150%] text-white flex flex-col items-center justify-center gap-4 p-8">

            <p className="text-3xl md:text-4xl ">Jogue agora</p>
            <span className="text-5xl md:text-6xl inline-flex gap-4 font-bold">MU <p className="text-accent">DIMENSION</p></span>
            <p className="text-text text-sm">Acesse o nosso servidor baixando e instalando o client.</p>

            <Button
                onClick={() => window.open(downloadLink, "_blank")}
                className="animate-bounce">
                Baixar instalador
            </Button>

        </section >
    )
}

export default Download