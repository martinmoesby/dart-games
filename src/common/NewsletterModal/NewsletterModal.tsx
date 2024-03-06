import React, { useState, useEffect, useRef } from 'react';
import './Newsletter.css';
import Modal from '../Modal/Modal';

export interface INewsletterModalData {
    email:string;
    digestType: string;
}

interface INewsletterModalProps {
    isOpen: boolean;
    onSubmit: (data: INewsletterModalData) => void;
    onClose: () => void;
}

const initialNewsletterModalData:INewsletterModalData = {
    email: '',
    digestType: 'weekly'
}

const NewsletterModal:React.FC<INewsletterModalProps> = (props) => {

    const { onSubmit, isOpen, onClose} = props;

    const focusInputRef = useRef<HTMLInputElement | null>(null);
    const [formState, setFormState] = useState<INewsletterModalData>(initialNewsletterModalData);

    useEffect(() => {
        if (isOpen && focusInputRef.current) {
          setTimeout(() => {
            focusInputRef.current!.focus();
          }, 0);
        }
      }, [isOpen]);

      const handleInputChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
      ): void => {
        const { name, value } = event.target;
        setFormState((prevFormData) => ({
          ...prevFormData,
          [name]: value,
        }));
      };

      const handleSubmit = (event: React.FormEvent): void => {
        event.preventDefault();
        onSubmit(formState);
        setFormState(initialNewsletterModalData);
      };

    return (
      <Modal hasCloseButton={true} isOpen={isOpen} onClose={onClose}>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input
              ref={focusInputRef}
              type="email"
              id="email"
              name="email"
              value={formState.email}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="digestType">Digest Type</label>
            <select
              id="digestType"
              name="digestType"
              value={formState.digestType}
              onChange={handleInputChange}
              required
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
          <div className="form-row">
            <button type="submit">Submit</button>
          </div>
        </form>
      </Modal>
    );
}

export default NewsletterModal;