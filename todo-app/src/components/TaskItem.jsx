function TaskItem({task, onToggle, onDelete}){
    return(
        <li style={{display:'flex', gap:'8px', alignItems: "center", marginBottom:'8px'}}>
            <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)}/>
            <span style={{textDecoration: task.completed? 'line-through': 'none'}}>
                {task.text}
            </span>
            <button onClick={() => onDelete(task.id)}>Delete</button>
        </li>
    );
}

export default TaskItem;