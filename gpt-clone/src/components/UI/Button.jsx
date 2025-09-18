import styles from "./Button.module.css";
import clsx from "clsx";

const Button = ({ children, variant = "primary", type = "button", onClick, disabled }) => {
    return (
        <button
            className={clsx(styles.button, styles[variant], disabled && styles.disabled)}
            type={type}
            onClick={onClick}
            disabled={disabled}
            >
            {children}
        </button>
    );
};

export default Button;