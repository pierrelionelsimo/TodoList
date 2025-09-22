import styles from './Input.module.css';
import { useState } from 'react';

export const Input=({ addTask })=>{

const[taskTitle, setTasktitle]=useState('');

const handleChange=(e)=>{

    setTasktitle(()=>e.target.value);

}
const handleAddtask =(e)=>{
    e.preventDefault();
    if (taskTitle.trim()!==''){
         addTask(taskTitle);
         setTasktitle('');
    
    };
   


}
    
    return(
        <div className={styles.entete}> <p>📄 Ajoutez vos différentes tâches </p> 
            <form onSubmit={handleAddtask}>            
                <input type='text' placeholder='Entrez votre nouvelle tache' onChange={ handleChange } value={taskTitle}>    
                </input>

                <button type='submit' >ADD</button>
            </form>
            
        </div>
    );
}