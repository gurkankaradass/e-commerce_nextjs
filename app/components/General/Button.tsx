import { Icon } from "@mui/material";
import { IconType } from "react-icons";

interface ButtonProps {
    text: string,
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
    small?: boolean,
    outline?: boolean,
    // icon: IconType,
    disabled?: boolean
}

const Button: React.FC<ButtonProps> = ({ text, onClick, small, outline, disabled }) => {
    return (
        <button disabled={disabled} className={`rounded-lg p-3 cursor-pointer ${small ? "w-[250px]" : "w-full"} ${outline ? "border text-black" : "bg-black text-white"}`} onClick={onClick}>
            {text}
        </button>
    )
}

export default Button