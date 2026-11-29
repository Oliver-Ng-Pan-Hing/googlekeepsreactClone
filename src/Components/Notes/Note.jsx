import { useRef, useState } from "react";
import "./Note.css"

const Note = (props) => {
  const { toggleModal, note, deleteNote, setSelectedNote, darkMode, setIsDraggingNote, setDragPosition, setIsDeleteTargetActive, setHasReachedDeleteTarget } = props
  // const [tick, setTick] = useState(false)
  const [isHover, setIsHover] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });

  const noteClickHandler = () => {
    toggleModal()
    setSelectedNote(note)
  }
  const mouseOverHandler = () => {
    setIsHover(true);
  };
  const mouseOutHandler = () => {
    setIsHover(false);
  };

  const deleteHandler = () => {
    deleteNote(note.id)
    toggleModal(false)
  }
 
  return (
    <>
      <div
        className={`note${darkMode ? " note-dark-mode" : ""}${note.priority ? ` note-priority-${note.priority}` : ""}${isDragging ? " note-dragging" : ""}`}
        onMouseOver={mouseOverHandler}
        onMouseOut={mouseOutHandler}
        id={note.id}
        onClick={noteClickHandler}
        draggable
        onDragStart={(event) => {
          const noteBounds = event.currentTarget.getBoundingClientRect();
          dragOffset.current = {
            x: event.clientX - noteBounds.left,
            y: event.clientY - noteBounds.top,
          };
          event.dataTransfer.setData("text/plain", String(note.id));
          event.dataTransfer.effectAllowed = "move";
          setIsDragging(true);
          setIsDraggingNote(true);
          setIsDeleteTargetActive(false);
          setHasReachedDeleteTarget(false);
          setDragPosition({
            x: noteBounds.left,
            y: noteBounds.top,
            width: noteBounds.width,
            height: noteBounds.height,
          });
        }}
        onDrag={(event) => {
          if (event.clientX || event.clientY) {
            setDragPosition({
              x: event.clientX - dragOffset.current.x,
              y: event.clientY - dragOffset.current.y,
              width: event.currentTarget.getBoundingClientRect().width,
              height: event.currentTarget.getBoundingClientRect().height,
            });
          }
        }}
        onDragEnd={() => {
          setIsDragging(false);
          setIsDraggingNote(false);
          setIsDeleteTargetActive(false);
          setHasReachedDeleteTarget(false);
        }}
      >
        {isHover && (
          <span className="material-symbols-outlined check-circle">
            check_circle
          </span>
        )}
        <div className="title">{note.title}</div>
        <div className="text">{note.text}</div>
        <div
          className="note-footer"
          style={{ visibility: isHover ? "visible" : "hidden" }}
        >
          <div className="tooltip">
            <span className="material-symbols-outlined hover small-icon">
              add_alert
            </span>
            <span className="tooltip-text">Remind me</span>
          </div>
          <div className="tooltip">
            <span className="material-symbols-outlined hover small-icon">
              person_add
            </span>
            <span className="tooltip-text">Collaborator</span>
          </div>
          <div className="tooltip">
            <span className="material-symbols-outlined hover small-icon">
              palette
            </span>
            <span className="tooltip-text">Change Color</span>
          </div>
          <div className="tooltip">
            <span className="material-symbols-outlined hover small-icon">
              image
            </span>
            <span className="tooltip-text">Add Image</span>
          </div>
          <div className="tooltip archive" onClick={deleteHandler}>
            <span className="material-symbols-outlined hover small-icon">
              archive
            </span> 
            <span className="tooltip-text">Archive</span>
          </div>
          <div className="tooltip">
            <span className="material-symbols-outlined hover small-icon">
              more_vert
            </span>
            <span className="tooltip-text">More</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Note;
