import React from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import '../../styles/extra.css';

const Button = ({ children }) => (
  <div className="uiverse-container">
    <button className="uiverse-btn flex items-center space-x-2">
      <FaShoppingCart className="w-6" />
      <span>{children}</span>
    </button>
  </div>
);

export default Button;
