import styles from './ListContent.module.css';
import { TaskItem } from '../TaskItem/TaskItem';



export const ListContent=({taskList, editTask, deleteTask, incompletedTask, completedTask})=>{

    const tasksList= taskList.map((task)=>(
        <TaskItem key={task.id} task={task} editTask={editTask} deleteTask={deleteTask}/>
    ));
    return(
        <>
            <div className= { styles.contentList }>
                <h3>Voiçi vos {incompletedTask} différentes tâches 👇🏾:</h3>
                {taskList && taskList.length > 0 && (
                    <ul className={styles.elementItem}>
                        {tasksList}
                    </ul>
                )}

            </div>
            <footer>
                <code>vous avez accompli {completedTask} tâches</code>
            </footer>
        </>
    );
}