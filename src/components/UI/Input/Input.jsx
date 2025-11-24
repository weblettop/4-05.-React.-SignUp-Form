import styles from "./Input.module.css";

const EyeIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" >
    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const EyeOffIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" >
    <path d="M17.94 17.94A10.94 10.94 0 0112 19c-7 0-11-7-11-7a21.47 21.47 0 014.89-5.26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M1 1l22 22" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function Input({ name, type = "text", placeholder, value, onChange, hasError, show, onToggle }) {
  const inputClass = `${styles.input} ${hasError ? styles.error : ""}`;
  const isPassword = type === "password";

  return (
    <div className={styles.wrapper}>
      <input
        className={inputClass}
        type={isPassword ? (show ? "text" : "password") : type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
            />
      {isPassword && (
        <button type="button" className={styles.eye} onClick={onToggle}>
          {show ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      )}
    </div>
  );
}