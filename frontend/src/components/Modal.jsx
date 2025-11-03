import React from 'react';

const Modal = ({isOpen, onClose, title, children}) => {
  if(!isOpen) return null;
  
  return (
    <div className='fixed inset-0 bg-black/60 flex justify-center items-center z-50'>
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg w-[90%] max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">X</button>

        {title && (
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">{title}</h2>
        )}

        <div>{children}</div>
      </div>
    </div>
  );
}

export default Modal;
