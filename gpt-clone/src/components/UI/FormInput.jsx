import styles from "./FormInput.module.css";

const FormInput = ({ label, name, type = "text", value, onChange, placeholder, error }) => {
    return (
        <div className={styles.inputGroup}>
            {label && <label htmlFor={name}>{label}</label>}
            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`${styles.input} ${error ? styles.errorInput : ""}`}
            />
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    );
};

export default FormInput;