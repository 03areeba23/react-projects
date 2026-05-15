import {useState} from 'react';

function TaskInput({onAdd}){
    const [value, setvalue] = useState('');

    const handleAdd = ()=>{
        onAdd(value);
        setvalue('');
    };

    const handleKeyDown = (e)=>{
        if(e.key === 'Enter') handleAdd();
    };

    return(
        <div>
            <input type= "text" value={value} onChange={(e) => setvalue(e.target.value)} onKeyDown={handleKeyDown} placeholder="Add a new Task.."/>
            <button onClick={handleAdd}>Add</button>
        </div>
    );
}

export default TaskInput;