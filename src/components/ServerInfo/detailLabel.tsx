import Image from "next/image";

interface DetailLabelProps {
    label: string;
    value: string | number;
}

const DetailLabel: React.FC<DetailLabelProps> = ({ label, value }) => {
    const color: Record<string, string> = {
        ON: "text-green-500",
        OFF: "text-red-500",
        default: "text-white",
    };

    const textColor =
        typeof value === "string" && color[value.toUpperCase()]
            ? color[value.toUpperCase()]
            : color.default;

    return (
        <div className="flex items-center gap-4">
            <Image
                width={16}
                height={16}
                src="/assets/images/chaos.png" className="h-[16px] w-[16px]" alt="Chaos" />

            <dl className="flex items-center gap-2" aria-label="Detalhe do Servidor">
                <dt className="text-gray-500 font-semibold">{label}:</dt>
                <dd className={`font-bold ${textColor}`}>
                    {value}
                </dd>
            </dl>
        </div>
    );
};

export default DetailLabel;