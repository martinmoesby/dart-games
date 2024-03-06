import React, {useEffect, useRef, useState } from "react";
import "./Modal.css"

interface IModalProps {
    isOpen:boolean;
    hasCloseButton?:boolean,
    onClose?: () => void;
    children: React.ReactNode
}

const Modal:React.FC<IModalProps> = (props) => {
  const { isOpen, hasCloseButton, onClose, children } = props;
  const [isModalOpen, setIsModelOpen] = useState<boolean>(isOpen);
  const modalRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {

    setIsModelOpen(isOpen);

  }, [isOpen]);


  useEffect(()=> {
    const modalElement = modalRef.current;
    if (modalElement) {
        if (isModalOpen) {
            modalElement.showModal();
        } else {
            modalElement.close();
        }
    }
  }, [isModalOpen]);

  const handleCloseModel = () => {
    if (onClose) {
        onClose();
    }
    setIsModelOpen(false);
  }

  const handleKeyDown = (event:React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key==="Escape") {
        handleCloseModel();
    }
  }


  return (
    <dialog ref={modalRef} className="modal" onKeyDown={handleKeyDown}>
        {hasCloseButton && (
            <button className="dialog-close-btn" onClick={handleCloseModel}>
                Close
            </button>
        )}
      {children}
    </dialog>
  );
}

export default Modal;