import Link from "next/link";

const NotFound = () => {
    return (
        <section className="h-screen w-full from-accent to-primary via-secondary bg-radial-[at_75%_100%] flex flex-col justify-center items-center gap-4">
            <span className="text-5xl md:text-6xl inline-flex gap-4 font-bold text-white">MU <p className="text-accent">DIMENSION</p></span>

            <hr className="border-b border-[1px] w-1/3 border-primary"/>
            <p className="text-white text-5xl font-bold">Ops! </p>
            <p className="text-xl text-gray-400">Parece que não há nada por aqui...</p>
            <Link
                href={"/"}
                className="w-fit my-8 animate-bounce px-4 py-1 rounded-md border-[1px] border-accent bg-accent text-white flex flex-row items-center justify-center gap-4 transition-colors cursor-pointer"
            >← Voltar para o Início</Link>
        </section>
    )
}

export default NotFound;