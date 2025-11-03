import React from 'react';

const Spinner = ({small}) => {
  const size = small ? "h-4 w-4" : "h-8 w-8";

  return (
    <div className='flex justify-center items-center'>
      <div className={`animate-spin rounded-full border-2 border-t-transpparent border-blue-600 ${size}`}></div>
    </div>
  );
}

export default Spinner;
