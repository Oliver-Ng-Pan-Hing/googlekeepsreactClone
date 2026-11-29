import React, { useState } from "react";
import Navbar from "./Components/Navbar/Navbar.jsx";
import Sidebar from "./Components/Sidebar/Sidebar.jsx";
import Form from "./Components/Form/Form.jsx";
import Notes from "./Components/Notes/Notes.jsx";
import Modal from "./Components/Modal/Modal.jsx";
import "./AppStyles.css"

const NOTES = [];

const App = () => {
  const [notes, setNotes] = useState(JSON.parse(localStorage.getItem("notes")) || []);
  const [selectedNote, setSelectedNote] = useState({})
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(JSON.parse(localStorage.getItem("mode-status")) || false)
  const [bigSidebar, setBigSidebar] = useState(false)
  const [isDraggingNote, setIsDraggingNote] = useState(false)
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0, width: 0, height: 0 })
  const [isDeleteTargetActive, setIsDeleteTargetActive] = useState(false)
  const [hasReachedDeleteTarget, setHasReachedDeleteTarget] = useState(false)

  const addNote = (note) => {
    setNotes((prevNotes) => {
      const arrayWithAddedNote = [...prevNotes, note];
      localStorage.setItem("notes", JSON.stringify(arrayWithAddedNote))
      return arrayWithAddedNote
    });
  };
 
  const deleteNote = (id) => {
    setNotes((prevNotes) => {
      const arrayAfterDeletedNotes = prevNotes.filter((prevNotes) => { 
        return prevNotes.id !== id});
      localStorage.setItem("notes", JSON.stringify(arrayAfterDeletedNotes))
      return arrayAfterDeletedNotes
    }); 
  };

  const editNote = (editedNote) => {
    setNotes(prevNotes => {
      const newArray = prevNotes.map((note) => {
      if(editedNote.id === note.id){
        
         note.title = editedNote.title
         note.text = editedNote.text
      }
      return note      
    })
      localStorage.setItem("notes", JSON.stringify(newArray))
      return newArray
    })
    
  }

  const toggleModal = () => {
    setIsModalOpen((prevState) => {
      return !prevState;
    });    
  };

  return (
    <div className={darkMode ? "app-dark-mode" : ""}>
      
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode}/>
      <Sidebar
        bigSidebar={bigSidebar}
        setBigSidebar={setBigSidebar}
        darkMode={darkMode}
        deleteNote={deleteNote}
        isDraggingNote={isDraggingNote}
        dragPosition={dragPosition}
        isDeleteTargetActive={isDeleteTargetActive}
        setIsDeleteTargetActive={setIsDeleteTargetActive}
        hasReachedDeleteTarget={hasReachedDeleteTarget}
        setHasReachedDeleteTarget={setHasReachedDeleteTarget}
      />
      <Form deleteNote={deleteNote} darkMode={darkMode} addNote={addNote} />
      <Notes
        darkMode={darkMode}
        notes={notes}
        deleteNote={deleteNote}
        toggleModal={toggleModal}
        setSelectedNote={setSelectedNote}
        setIsDraggingNote={setIsDraggingNote}
        setDragPosition={setDragPosition}
        setIsDeleteTargetActive={setIsDeleteTargetActive}
        setHasReachedDeleteTarget={setHasReachedDeleteTarget}
      />
      {
        isModalOpen && <Modal isModalOpen={isModalOpen} selectedNote={selectedNote} toggleModal={toggleModal} editNote={editNote} darkMode={darkMode} deleteNote={deleteNote}/>
      }
      
    </div>
  );
};

export default App;
