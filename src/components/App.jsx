import Header from "./Header.jsx"
import Footer from "./Footer.jsx";
import Note from "./Note.jsx";
import CreateArea from "./CreateArea.jsx"
import { useState } from "react";

function App() {

  const [note , setNote] = useState([{title:"deleg" , content:"hello"}]);

  function addNote(noteToAdd){
    setNote((prevVal) => {
      return (
        [...prevVal , noteToAdd]
      )
    });
  }

  function deleteNode(idxToDel){
    setNote((prevVal)=>{
      return prevVal.filter((value , idx)=>{
        return idxToDel != idx;
      })
    })
  }

  function renderNotes(noteData,index){
    return <Note key={index} id = {index} deleteNode = {deleteNode} title = {noteData.title} content = {noteData.content} />
  }

  return (

    <div>
      <Header />
      <CreateArea addNote = {addNote}/>
      {note.map(renderNotes)}
      <Footer/>
    </div>
  )
  }

  export default App;