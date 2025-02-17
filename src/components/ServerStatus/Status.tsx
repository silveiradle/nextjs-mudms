export interface ServerStatusProps {
    label: string;
    status: boolean;
}

const Status: React.FC<ServerStatusProps> = ({ label, status }) => {
    return (
        <div className="flex flex-row gap-2 items-center"> 
            <div className="flex flex-col items-center justify-center relative">
                <div className={`h-2 w-2 rounded-full ${status ? "bg-green-500" : "bg-red-500"} animate-ping absolute`}></div>
                <div className={`h-1.5 w-1.5 rounded-full ${status ? "bg-green-500" : "bg-red-500"} animate-pulse`}></div>
            </div>
            <p className={`text-xs animate-pulse ${status ? "text-green-500" : "text-red-500"}`}>
                {label}
            </p>
        </div>
    )
}

export default Status;