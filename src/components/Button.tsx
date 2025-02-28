import { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    className?: string
}

const Button: React.FC<ButtonProps> = ({ children, className, ...props }) => {
    return (
        <button
            {...props}
            className={`px-6 py-1 rounded-md bg-accent hover:bg-accent-hover active:bg-accent-active transition-colors text-white cursor-pointer disabled:bg-gray-700 disabled:text-gray-500  ` + className}
            aria-label={props["aria-label"] || "Botão"}
            aria-disabled={props.disabled}
        >
            {children}
        </button>
    );
};

export default Button;