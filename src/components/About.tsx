const About = () => {
    return (
        <section
            id="sobre"
            className="bg-secondary grid grid-flow-col grid-cols-12"
            aria-labelledby="info-section-title"
        >
            <div className="hidden md:flex md:col-span-1 lg:col-span-2 min-h-full"></div>

            <div className="col-span-12 md:col-span-10 lg:col-span-8 min-h-full flex flex-col gap-4 p-8 mx-12 my-4">

                <h3 className="text-xl text-gray-300">Entenda a</h3>
                <h2 className="text-6xl font-bold tracking-wide text-red-500">NOSSA HISTÓRIA</h2>

                <p className="mt-6 text-lg leading-relaxed text-text">
                    Em meados de <b> 2009</b>, três amigos compartilharam uma paixão que marcou uma geração: <strong>MU Online</strong>.
                    Durante anos, mergulharam em aventuras épicas nos lendários servidores <strong>Reflect MU</strong> e <strong>MuAway</strong>,
                    explorando cada canto do jogo, conquistando desafios e construindo memórias inesquecíveis.
                </p>

                <p className="mt-4 text-lg leading-relaxed text-text">
                    Com o passar do tempo, a nostalgia e a vontade de reviver aqueles momentos nunca desapareceram.
                    Vez ou outra, a ideia de voltar a jogar surgia em conversas, mas sempre ficava no papel. Até que, motivados pelo desejo
                    de trazer de volta a essência do verdadeiro <strong>MU Online</strong>, decidiram transformar esse sonho em realidade e criar o próprio servidor.
                </p>

                <p className="mt-4 text-lg leading-relaxed text-text">
                    Nosso objetivo é simples: unir o melhor do <strong>Reflect MU</strong> e do <strong>MuAway</strong> em um único servidor, equilibrando
                    nostalgia com inovação. Queremos proporcionar uma experiência de jogo única, fiel às origens, mas com melhorias que tornam
                    a jornada ainda mais empolgante.
                </p>

                <p className="mt-6 text-lg leading-relaxed font-semibold text-white">
                    Seja bem-vindo a essa nova era do <strong>MU Online</strong>. A lenda está de volta – e você faz parte dela! 🚀🔥
                </p>

            </div>

            <div className="hidden md:flex md:col-span-1 lg:col-span-2 h-full"></div>
        </section>
    )
}

export default About