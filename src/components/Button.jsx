import styles from './Button.module.css';
export default function Button({ children, variant = 'primary', onClick, disabled }) { return (<button className={`${styles.btn} ${styles[variant]}`} onClick={onClick} disabled={disabled}>{children}</button>); }
