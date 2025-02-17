"use client";

import { useEffect, useState } from "react";
import Status, { ServerStatusProps } from "./Status";

const ServerStatus = () => {
    const [serversStatus, setServersStatus] = useState<ServerStatusProps[] | null>(null);

    useEffect(() => {
        async function fetchServerStatus() {
            try {
                const response = await fetch("/api/information/status");
                if (!response.ok) {
                    throw new Error("Failed to fetch server status");
                }
                const data = await response.json();

                if (data.status && Array.isArray(data.status)) {
                    const formattedData: ServerStatusProps[] = data.status.map((server: { label: string, status: string }) => ({
                        label: server.label,
                        status: server.status === "online",
                    }));

                    setServersStatus(formattedData);
                } else {
                    throw new Error("Invalid API response format");
                }
            } catch (error) {
                console.error("Error fetching server status:", error);
                setServersStatus([]);
            }
        }

        fetchServerStatus();
        const interval = setInterval(fetchServerStatus, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full flex flex-row items-center justify-center gap-2 mx-auto">            
            {serversStatus && serversStatus.length > 0 ? (
                serversStatus.map((server) => (
                    <Status key={server.label} label={server.label} status={server.status} />
                ))
            ) : (
                <p className="text-white">Desconectado</p>
            )}
        </div>
    );
};

export default ServerStatus;
