import "./Sidebar.css"


const Sidebar = (props) => {

  const {
    darkMode,
    setBigSidebar,
    bigSidebar,
    deleteNote,
    isDraggingNote,
    dragPosition,
    isDeleteTargetActive,
    setIsDeleteTargetActive,
    hasReachedDeleteTarget,
    setHasReachedDeleteTarget,
  } = props


  const toggleOnSidebarHandler = () => {
    setBigSidebar(true)
  }

  const toggleOffSidebarHandler = () => {
    setBigSidebar(false)
  }

  const allowNoteDrop = (event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = "move"
    setIsDeleteTargetActive(true)
    setHasReachedDeleteTarget(true)
  }

  const stopNoteDrop = () => {
    setIsDeleteTargetActive(false)
  }

  const deleteDroppedNote = (event) => {
    event.preventDefault()
    stopNoteDrop()
    const noteId = event.dataTransfer.getData("text/plain")
    if (noteId) {
      deleteNote(noteId)
    }
  }

    return (
        
        <div className={darkMode ? "sidebar sidebar-dark-mode dark-mode" : "sidebar"} onMouseEnter={toggleOnSidebarHandler} onMouseLeave={toggleOffSidebarHandler} id={bigSidebar ? "big-sidebar" : ""}>
        <div className="sidebar-item active-item">
          <span className="material-symbols-outlined hover active">
            lightbulb
          </span>
          <span className="sidebar-text">Notes</span>
        </div>
        <div className="sidebar-item">
          <span className="material-symbols-outlined hover"> notifications </span>
          <span className="sidebar-text">Reminders</span>
        </div>
        <div className="sidebar-item">
          <span className="material-symbols-outlined hover"> edit </span>
          <span className="sidebar-text">Edit Labels</span>
        </div>
        <div className="sidebar-item">
          <span className="material-symbols-outlined hover"> archive </span>
          <span className="sidebar-text">Archive</span>
        </div>
        <div className="sidebar-item">
          <span
            className={`material-symbols-outlined hover${isDraggingNote && !hasReachedDeleteTarget ? " delete-drop-ready" : ""}${isDeleteTargetActive ? " delete-drop-active" : ""}`}
            id="delete"
            onDragOver={allowNoteDrop}
            onDragLeave={stopNoteDrop}
            onDrop={deleteDroppedNote}
            aria-label="Drop a note here to delete it"
          >
            delete
          </span>
          <span className="sidebar-text">Trash</span>
          {isDeleteTargetActive && (
            <span
              className="trash-drop-tooltip"
              style={{
                left: dragPosition.x + dragPosition.width * 0.65,
                top: dragPosition.y + dragPosition.height + 8,
              }}
            >
              Add to trash
            </span>
          )}
        </div>
      </div>

    )

}

export default Sidebar