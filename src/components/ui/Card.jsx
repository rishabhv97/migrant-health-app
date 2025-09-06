import React from 'react';
import PropTypes from 'prop-types';

const Card = ({ children, title, className = '' }) => {
  return (
    <div className={`bg-white rounded-xl shadow-md p-6 ${className}`}>
      {title && <h3 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-3">{title}</h3>}
      {children}
    </div>
  );
};

Card.propTypes = {
    children: PropTypes.node.isRequired,
    title: PropTypes.string,
    className: PropTypes.string,
};

export default Card;
