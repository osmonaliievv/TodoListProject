import React from "react";

const TaskSearch = ({ searchTerm, onSearch }) => {
  const handleChange = (event) => {
    // Вызов функции поиска, переданной из родительского компонента (Tasks.jsx)
    onSearch(event.target.value);
  };

  return (
    <div className="search-filter-group">
      <input
        type="text"
        placeholder="Search..."
        className="search-input"
        value={searchTerm}
        onChange={handleChange}
      />
    </div>
  );
};

export default TaskSearch;
