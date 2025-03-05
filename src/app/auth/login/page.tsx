"use client"

import { useState } from "react";
import { Input } from "antd";
import Button from "@/components/Button";

export default function LoginPage() {
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
    };

    return (
        <form onSubmit={handleLogin}>
            <Input type="text" placeholder="Usuário" value={login} onChange={(e) => setLogin(e.target.value)} />
            <Input type="password" placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} />
            <Button type="submit" >Entrar</Button>
        </form>
    );
}