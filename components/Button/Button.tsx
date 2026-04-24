import styles from './Button.module.css'
import { ReactNode, MouseEvent } from 'react';
interface ButtonProps{
    children: ReactNode;
    onClick?: () => void | ((e: MouseEvent<HTMLButtonElement>) => void);

}
const Button = ({ children, onClick }:ButtonProps) => {
    return (
        <button onClick={onClick} className={styles.button}>
            {children }
</button>
    )
}
export default Button;