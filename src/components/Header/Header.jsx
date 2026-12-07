import React from 'react';
import './Header.css';

const Header = ({ handleFilterByDate }) => {
  return (
    <nav>
      <h1>GYM Planner</h1>
      <div className='dateFilter'>
        <label htmlFor='filterDate'>Filter by Date:</label>
        <input type="date" id='filterDate' onChange={(e) => handleFilterByDate(e.target.value)} />
      </div>
    </nav>
  )
}

export default Header;
