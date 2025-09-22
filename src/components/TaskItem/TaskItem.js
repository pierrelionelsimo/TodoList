import styles from './TaskItem.module.css';

export const TaskItem=({task, editTask, deleteTask})=>{

    return(
        <>
            <div className= { styles.itemContent }>
                
                <div className={` ${styles.elementItemDefault} ${task?.completed ? styles.elementItemComplete: styles.elementItemDefault}`} onClick={()=>editTask(task.id, !task.completed)}>
                    <div className={`${styles.idDefault} ${task?.completed ?  styles.idComplete : styles.idDefault}`} > {task.id} </div>
                    
                    <div className={`${styles.itemDefault} ${task?.completed ?  styles.itemComplete : styles.itemDefault }`}>{task.title}</div>
                    <button id={styles.delete} onClick={
                        
                        (e)=> {e.stopPropagation();
                         deleteTask(task.id);
                         }
                         }>
                            ❌</button>
                </div>
            </div>
        </>
    );
}