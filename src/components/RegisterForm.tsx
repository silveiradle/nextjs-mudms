"use client";

import { useState, useCallback, useMemo } from "react";
import Button from "./Button";
import SuccessLottie from "../../public/assets/lottie/success.json";
import Image from "next/image";
import dynamic from "next/dynamic";

const Lottie = dynamic(() => import("react-lottie"), { ssr: false });

const RegisterForm = () => {
    const [formData, setFormData] = useState({
        login: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean | null>(null);

    const isFormValid = useCallback((): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return (
            formData.login.length > 0 &&
            emailRegex.test(formData.email) &&
            formData.password.length >= 6 &&
            formData.confirmPassword.length >= 6 &&
            formData.password === formData.confirmPassword
        );
    }, [formData]);

    const handleInputChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }, []);

    const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!isFormValid()) {
            setError("Por favor, preencha o formulário corretamente.");
            return;
        }

        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            const response = await fetch("/api/account/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const text = await response.text();
            let data = null;

            if (text) {
                try {
                    data = JSON.parse(text);
                } catch (error) {
                    console.error("Erro ao fazer parse do JSON:", text, error);
                    throw new Error("Resposta do servidor inválida.");
                }
            }

            if (!response.ok) {
                throw new Error(data?.error || "Erro ao registrar. Tente novamente.");
            }

            setSuccess(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro inesperado. Tente novamente.");
        } finally {
            setLoading(false);
        }
    }, [formData, isFormValid]);

    const inputFields = useMemo(() => [
        { label: "Login", name: "login", type: "text", placeholder: "Digite o seu login..." },
        { label: "Email", name: "email", type: "text", placeholder: "Digite o seu Email..." },
        { label: "Senha", name: "password", type: "password", placeholder: "Digite sua senha..." },
        { label: "Confirme sua senha", name: "confirmPassword", type: "password", placeholder: "Confirme a senha..." },
    ], []);

    const maxInputLength: Record<string, number> = {
        login: 10,
        password: 10,
        confirmPassword: 10,
        email: 50,
    };

    return (
        <div className="w-full lg:w-4/4 xl:w-4/5 h-fit bg-secondary rounded-lg border-border border-[1px] p-4 lg:p-8 shadow-2xl transition-transform">
            <form onSubmit={handleSubmit} className={success ? "hidden" : "flex flex-col gap-4"}>
                <span className="flex flex-col gap-4">
                    <p className="text-3xl text-white font-bold tracking-wider">Criar conta</p>
                    <p className="text-gray-500 hidden lg:flex">Preencha o formulário abaixo para cadastrar sua conta.</p>
                </span>

                <hr className="text-border" />

                {inputFields.map(({ label, name, type, placeholder }) => (
                    <div key={name} className="flex flex-col">
                        <p className="text-gray-600">{label}</p>
                        <input
                            name={name}
                            type={type}
                            maxLength={maxInputLength[name]}
                            placeholder={placeholder}
                            value={formData[name as keyof typeof formData]}
                            onChange={handleInputChange}
                            className="text-gray-400 w-full px-4 py-2 bg-primary border-[1px] placeholder:text-gray-800 border-border rounded-lg focus:border-accent "
                            disabled={loading}
                        />
                        <div className="flex flex-row justify-between items-center">
                            <p className="text-xs text-gray-500 text-end">
                                {name === "login" && "Apenas letras (A-Z, a-z) e números (0-9) são permitidos."}
                                {(name === "password" || name === "confirmPassword") && "Mínimo 6 caracteres."}
                            </p>
                            <p className={`text-xs ${formData[name as keyof typeof formData]?.length === maxInputLength[name] ? "text-green-500" : "text-gray-500"}`}>
                                {formData[name as keyof typeof formData]?.length ?? 0}/{maxInputLength[name]}
                            </p>
                        </div>
                    </div>
                ))}

                <hr className="text-border" />

                {error && <p className="bg-red-500 text-white px-2 py-1 rounded-sm">{error}</p>}
                {success && <p className="text-green-500">Conta criada com sucesso!</p>}

                <Button disabled={loading || !isFormValid()}>
                    {loading ? "Registrando..." : "Registrar conta"}
                </Button>
            </form>

            {success && <SuccessResult />}
        </div>
    );
};

export default RegisterForm;

const SuccessResult = () => {
    const downloadLink = process.env.NEXT_PUBLIC_CLIENT_LINK;
    const discordLink = process.env.NEXT_PUBLIC_DISCORD_LINK;

    return (
        <span className="flex flex-col gap-4 items-center">
            <Lottie options={{ animationData: SuccessLottie, loop: false }} style={{ background: "transparent", width: "300px", height: "300px" }} />
            <p className="text-5xl text-green-500 font-bold">Parabéns!</p>
            <p className="text-text hidden lg:flex">Você está a um passo de entrar nessa aventura!</p>
            <p className="text-white">Baixe nosso instalador e comece sua jornada!</p>

            <Button onClick={() => window.open(downloadLink, "_blank")}>
                Baixar instalador
            </Button>

            <p className="text-text hidden lg:flex">Acesse nosso Discord!</p><button
                onClick={() => window.open(discordLink, "_blank", "noopener,noreferrer")}
                className="w-fit my-8 animate-bounce px-4 py-2 rounded-md border-[1px] border-accent text-white flex flex-row items-center justify-center gap-4 hover:bg-accent transition-colors hover:cursor-pointer"
            >
                <Image
                    src="/assets/images/discord.svg" // Caminho correto para a imagem do Discord
                    alt="Ícone do Discord"
                    width={16} // Define tamanho para melhor renderização
                    height={16}
                />
                Acesse agora o nosso
                <b>Discord</b> →
            </button>
        </span>
    );
};
