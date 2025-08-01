import React, { useState } from 'react'

const CreateArea = (props) => {

    const [newNote, setNewNote] = useState({ title: "", content: "" });

    function handleChange(e){
        const { name, value } = e.target;
        setNewNote((prevVal) => ({
            ...prevVal,
            [name]: value
        }));
    }

    function handleSubmit(e){
        e.preventDefault() ; 
        props.addNote(newNote);
        setNewNote({ title: "", content: "" });
    }

    return (
        <div>
            <form onSubmit={(e)=>{ handleSubmit(e)}}>
                <input onChange={handleChange} value={newNote.title} name='title' type="text" placeholder='Title'/>
                <textarea onChange={handleChange} value={newNote.content} placeholder='Take a Note' name="content" id="1"></textarea>
                <button>Add</button>
            </form>
        </div>
    )
}

export default CreateArea
