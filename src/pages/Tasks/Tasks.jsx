import React, { useState, useEffect } from "react";
import TaskSearch from "../../components/Search/TaskSearch";
import "./Tasks.scss";

const mockTasks = [
  {
    id: 1,
    status: "To-do",
    name: "Employee Details",
    description: "Create a page where there is information about employees",
    estimation: "Feb 14, 2024 - Feb 1, 2024",
    type: "Dashboard",
    people: ["AL", "DT"],
    priority: "Medium",
  },
  {
    id: 2,
    status: "To-do",
    name: "Darkmode version",
    description: "Darkmode version for all screens",
    estimation: "Feb 14, 2024 - Feb 1, 2024",
    type: "Mobile App",
    people: ["DT"],
    priority: "Low",
  },
  {
    id: 3,
    status: "To-do",
    name: "Super Admin Role",
    description: "-",
    estimation: "Feb 14, 2024 - Feb 1, 2024",
    type: "Dashboard",
    people: ["AL", "DT"],
    priority: "Medium",
  },
  {
    id: 4,
    status: "On Progress",
    name: "Super Admin Role",
    description: "-",
    estimation: "Feb 14, 2024 - Feb 1, 2024",
    type: "Dashboard",
    people: ["DT"],
    priority: "High",
  },
  {
    id: 5,
    status: "On Progress",
    name: "Settings Page",
    description: "-",
    estimation: "Feb 14, 2024 - Feb 1, 2024",
    type: "Mobile App",
    people: ["DT"],
    priority: "Medium",
  },
  {
    id: 6,
    status: "On Progress",
    name: "KPI and Employee Statistics",
    description: "Create a design that displays KPIs and employee statistics",
    estimation: "Feb 14, 2024 - Feb 1, 2024",
    type: "Dashboard",
    people: ["DT"],
    priority: "Low",
  },
  {
    id: 7,
    status: "In Review",
    name: "Task Name Example 1",
    description: "-",
    estimation: "Feb 14, 2024 - Feb 1, 2024",
    type: "Dashboard",
    people: ["AL"],
    priority: "Medium",
  },
  {
    id: 8,
    status: "In Review",
    name: "Task Name Example 2",
    description: "-",
    estimation: "Feb 14, 2022 - Feb 1, 2022",
    type: "Mobile App",
    people: ["DT"],
    priority: "Low",
  },
];

// Вспомогательные компоненты (PeopleAvatars, Tag) остаются прежними...
const PeopleAvatars = ({ people }) => (
  <div className="task-people">
    {people.map((initials, index) => (
      <span key={index} className="avatar">
        {initials}
      </span>
    ))}
  </div>
);

const Tag = ({ text, type = "type" }) => {
  const tagClass =
    type === "priority"
      ? `tag-${text.toLowerCase().replace(" ", "-")}`
      : `tag-${text.toLowerCase().replace(" ", "-")}`;
  return <span className={`task-tag ${tagClass}`}>{text}</span>;
};

const Tasks = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredTasks, setFilteredTasks] = useState(mockTasks);

  // --- ЛОГИКА ПОИСКА ---
  useEffect(() => {
    const lowercasedSearchTerm = searchTerm.toLowerCase();

    const results = mockTasks.filter(
      (task) =>
        task.name.toLowerCase().includes(lowercasedSearchTerm) ||
        task.description.toLowerCase().includes(lowercasedSearchTerm) ||
        task.priority.toLowerCase().includes(lowercasedSearchTerm)
    );
    setFilteredTasks(results);
  }, [searchTerm]);

  // Группировка отфильтрованных задач по статусу
  const groupedTasks = filteredTasks.reduce((acc, task) => {
    if (!acc[task.status]) {
      acc[task.status] = [];
    }
    acc[task.status].push(task);
    return acc;
  }, {});
  // ----------------------

  return (
    <div className="tasks-page-container">
      {/* Панель поиска и фильтров */}
      <div className="toolbar">
        {/* Интеграция компонента поиска */}
        <TaskSearch searchTerm={searchTerm} onSearch={setSearchTerm} />
      </div>

      {/* Таблица задач */}
      <div className="tasks-table">
        {Object.entries(groupedTasks).map(([status, tasks]) => (
          <div key={status} className="task-group">
            <div className="task-group-header">
              <span className="group-title">
                {status} <span className="task-count">{tasks.length}</span>
              </span>
            </div>

            {/* Заголовки столбцов */}
            <div className="task-row header-row">
              <div className="col-checkbox"></div>
              <div className="col-name">Task Name</div>
              <div className="col-description">Description</div>
              <div className="col-estimation">Estimation</div>
              <div className="col-type">Type</div>
              <div className="col-people">People</div>
              <div className="col-priority">Priority</div>
              <div className="col-more"></div>
            </div>

            {/* Строки задач */}
            {tasks.map((task) => (
              <div key={task.id} className="task-row">
                <div className="col-checkbox">
                  <input type="checkbox" />
                </div>
                <div className="col-name">{task.name}</div>
                <div className="col-description">{task.description}</div>
                <div className="col-estimation">{task.estimation}</div>
                <div className="col-type">
                  <Tag text={task.type} type="type" />
                </div>
                <div className="col-people">
                  <PeopleAvatars people={task.people} />
                </div>
                <div className="col-priority">
                  <Tag text={task.priority} type="priority" />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
