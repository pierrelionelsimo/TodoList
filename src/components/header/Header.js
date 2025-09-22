import styles from './Header.module.css';
import todo from '../../image/todolist.jpg';

export const Header=()=>{

    return(
    <>
        <header className={styles.header}>

            <div className={styles.image}>
                <img src={todo} alt='image_todo' width={50} height={50}/>
                
            </div>

            <div>
                <div className={styles.title}>TodoList</div>
                <code>🎯gestion efficace des taches</code>
            </div>
        </header>
    </>
    );
}