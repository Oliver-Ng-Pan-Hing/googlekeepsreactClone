import "./Notes.css";
import Note from "./Note.jsx";

const Notes = (props) => {
  const { notes, deleteNote, toggleModal, setSelectedNote, darkMode, setIsDraggingNote, setDragPosition, setIsDeleteTargetActive, setHasReachedDeleteTarget } = props;

  return (
    <div className={darkMode ? "notes notes-dark-mode" : "notes"}>
      {notes.length === 0 ? (
        <p>Notes will appear here.</p>
      ) : (
        notes.map((note, index) => (
          <Note
            key={index}
            note={note}
           
            deleteNote={deleteNote}
            toggleModal={toggleModal}
            setSelectedNote={setSelectedNote}
            darkMode={darkMode}
            setIsDraggingNote={setIsDraggingNote}
            setDragPosition={setDragPosition}
            setIsDeleteTargetActive={setIsDeleteTargetActive}
            setHasReachedDeleteTarget={setHasReachedDeleteTarget}
          />
        ))
      )}
    </div>
  );
};

export default Notes;
