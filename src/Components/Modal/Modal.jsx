import React, { useState } from "react";
import Form from "../Form/Form.jsx";
import "./Modal.css";

const Modal = (props) => {
  const { isModalOpen, selectedNote, toggleModal, editNote, darkMode, deleteNote } = props;


  const handleCloseModal = (event) => {
  if (event.target === event.currentTarget) {
    editNote({
      id: selectedNote.id,
      title: selectedNote.title,
      text: selectedNote.text,
      priority: selectedNote.priority,
    });

    toggleModal();
  }
};


  return (
    <div
      className={
        isModalOpen
          ? darkMode
            ? "modal open-modal modal-dark-mode"
            : "modal open-modal"
          : "modal"
      }
      onClick={handleCloseModal}
    >
      {/* <div className={`modal ${isModalOpen ? "open-modal" : ""}`} onClick={handleCloseModal}> */}
      <div className="modal-content">
        <Form
          deleteNote={deleteNote}
          darkMode={darkMode}
          editNote={editNote}
          selectedNote={selectedNote}
          toggleModal={toggleModal}
          edit
        />
      </div>
    </div>
  );
};

export default Modal;
