"use client";

import Button from "@/components/Button";
import Image from "next/image";
import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/dist/client/link";

const LoginPage = () => {
    const router = useRouter();
    const [formData, setFormData] = useState({
        login: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [erro, setErro] = useState("");

    const handleInputChange = useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            const { name, value } = event.target;
            setFormData((prev) => ({ ...prev, [name]: value }));
        },
        []
    );

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErro("");
        setLoading(true);

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    login: formData.login,
                    password: formData.password,
                }),
                credentials: "include",
            });

            if (res.ok) {
                console.log("Logado: ", res);
                router.push("/painel");
            } else {
                const data = await res.json();
                setErro(data.message || "Falha no login");
            }
        } catch (err) {
            console.log("Login: ", err)
            setLoading(false);
            setErro("Erro ao tentar fazer login.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen from-accent to-primary via-secondary bg-radial-[at_75%_100%] flex flex-col items-center justify-center">
            <div className="w-full flex flex-col gap-8 items-center justify-center">
                <figure className="flex flex-col items-center">
                    <Image
                        src="/assets/images/logo.png"
                        alt="Logotipo do servidor MU Dimension"
                        width={150}
                        height={150}
                        style={{ width: "auto", height: "auto" }}
                    />
                    <h1 id="header-title" className="inline-flex gap-2 text-4xl font-bold">
                        <span className="text-white">MU</span>
                        <span className="text-accent">DIMENSION</span>
                    </h1>
                </figure>

                <div className="mx-4 h-fit bg-secondary rounded-lg border-border border-[1px] p-8 shadow-2xl transition-transform">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <span className="flex flex-col gap-4">
                            <p className="text-3xl text-white font-bold tracking-wider">
                                Fazer login
                            </p>
                            <p className="text-gray-500">
                                Preencha os dados para acessar sua conta.
                            </p>
                        </span>

                        <hr className="text-border" />

                        <div className="flex flex-col">
                            <p className="text-gray-600">Login</p>
                            <input
                                name="login"
                                maxLength={10}
                                placeholder="Digite seu login..."
                                value={formData.login}
                                onChange={handleInputChange}
                                className="text-gray-400 w-full px-4 py-2 bg-primary border-[1px] placeholder:text-gray-800 border-border rounded-lg focus:border-accent"
                                disabled={loading}
                            />

                        </div>

                        <div className="flex flex-col">
                            <p className="text-gray-600">Senha</p>
                            <input
                                name="password"
                                maxLength={10}
                                placeholder="Digite sua senha..."
                                type="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                className="text-gray-400 w-full px-4 py-2 bg-primary border-[1px] placeholder:text-gray-800 border-border rounded-lg focus:border-accent"
                                disabled={loading}
                            />

                        </div>
                        {/* Mensagem de erro, se houver */}
                        {erro && <p className="px-3 py-1 border-[1px] border-red-500 rounded-md text-white bg-red-700">{erro}</p>}
                        <hr className="text-border" />

                        <Button
                            type="submit"
                            disabled={
                                loading || formData.login.length < 3 || formData.password.length < 3
                            }
                        >
                            {loading ? "Acessando..." : "Acessar →"}
                        </Button>

                        <Link href="/" className="w-full py-1 rounded-md border-[1px] border-white text-white text-center" >
                            ← Voltar
                        </Link>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
