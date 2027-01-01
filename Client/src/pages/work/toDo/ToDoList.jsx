import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import style from "./ToDoList.module.css";
import { Trash2, EditIcon, Filter } from "lucide-react";
import Swal from "sweetalert2";
import { sortByNameAscending, sortByNameDescending, sortByPriorityAscending, sortByPriorityDescending } from "../../../utils/sorting";
import useAxiosPrivate from "../../../hooks/useAxiosPrivate";
import resetTimer from "../../../utils/resetTimer";

function ToDoList() {
  let { type, name, listid } = useParams();
  const axiosPrivate = useAxiosPrivate();
  const navigate = useNavigate()
  type = type == 1 ? true : false;
  const [tasks, setTasks] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [newTask, setNewTask] = useState(true);
  const [sortingMethod, setSortingMethod] = useState("ascending");
  const [task, setTask] = useState({ name: "", priority: 0 });
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => { document.title = "To Do List" }, []);

  useEffect(() => { resetTimer(successMessage, setSuccessMessage); }, [successMessage]);

  useEffect(() => {
    const getListItems = async () => {
      try {
        const res = await axiosPrivate.get(`/my-to-do-lists/list/${type}/${encodeURIComponent(name)}/${listid}`);
        if (res.status === 200 && res.data) {
          if (res.data.length > 0) setTasks(res.data.map(task => ({ ...task, change: false })));
        }
      } catch (error) {
        console.log(error);
        navigate("/my-to-do-lists");
      }
    }
    getListItems();
  }, []);

  function removeItem(index) {
    Swal.fire({
      titleText: "Are you sure?",
      theme: "dark",
      icon: "question",
      heightAuto: false,
      allowOutsideClick: false,
      draggable: true,
      showCancelButton: true
    }).then((result) => {
      if (result.isConfirmed) setTasks(r => r.filter((_, i) => i !== index))
    });
  }

  function changeEdit(val, index, name) {
    if (name == "task" && val.length < 1 || val.length > 20) return;
    if (name == "check") setTasks(r => r.map((task, i) => i === index ? { ...task, checked: !task.checked, change: false } : task));
    else setTasks(r => r.map((task, i) => i === index ? { ...task, [name]: val } : task));
  }

  function checkNewTask(e) {
    const { name, value } = e.target;
    if (name == "name" && value.length > 20) return;
    setTask(prev => ({ ...prev, [name]: value }));
  }

  function goBack() {
    setNewTask(true);
    setTask(p => ({ name: "", priority: 0 }));
  }

  function createTask() {
    setTasks(prev => {
      const updated = [
        ...prev,
        { task: task.name, priority: task.priority, change: false, checked: false }
      ];

      return sortTasks(sortingMethod, updated);
    });

    goBack();
  }

  function goForNewTask() {
    setNewTask(false);
    setShowFilters(false);
  }

  function sortTasks(method, list) {
    setSortingMethod(method);
    switch (method) {
      case "ascending":
        return sortByNameAscending(list);

      case "descending":
        return sortByNameDescending(list);

      case "priorityasc":
        return sortByPriorityAscending(list);

      case "prioritydesc":
        return sortByPriorityDescending(list);

      default:
        return list;
    }
  }

  async function saveChanges() {
    try {
      const res = await axiosPrivate.post(`/my-to-do-lists/list/${listid}`, tasks);
      if(res.status === 201) setSuccessMessage("The items where saved successfully");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className={`${style.flex} ${style.container}`}>
      <div className={style.title}>
        {type ? (
          <h1>To Do List</h1>
        ) : (
          <h1>List</h1>
        )}
      </div>

      <div className={`${style.flex} ${style.all}`}>
        {newTask ? (
          <div className={`${style.flex} ${style.list}`}>
            <div className={`${style.flex} ${style.listTitle}`}>{name}</div>
            <div className={style.tableContainer}>
              <table >
                <thead>
                  {type ? (
                    <tr>
                      <th style={{ width: "50%" }}>Task</th>
                      <th style={{ width: "30%" }}>Priority</th>
                      <th style={{ width: "20%" }}>Utilities</th>
                    </tr>
                  ) : (
                    <tr>
                      <th style={{ width: "60%" }}>Task</th>
                      <th style={{ width: "20%" }}>Utilities</th>
                    </tr>
                  )}
                </thead>
                <tbody>
                  {tasks.length == 0 && <tr><td colSpan={3} style={{ height: "150px" }}><div className={`${style.flexCenterCenter} ${style.noItems}`}>No Items</div></td></tr>}
                  {tasks.map((value, index) => {
                    return (
                      <tr key={index} className={value.checked ? (type ? style.completedOne : style.completedTwo) : ""}>
                        <td>
                          <div className={`${style.flex} ${style.task}`} onBlur={(e) => {
                            if (!e.currentTarget.contains(e.relatedTarget)) {
                              changeEdit(false, index, "change");
                            }
                          }}>
                            <input type="text" value={value.task} disabled={!value.change} onChange={(e) => changeEdit(e.target.value, index, "task")} />
                          </div>
                        </td>
                        {type && (
                          <td>
                            <div className={`${style.flex} ${style.priority}`}>
                              <select name="priority" value={value.priority} disabled={!value.change} onChange={(e) => changeEdit(e.target.value, index, "priority")} >
                                <option value="1">Urgent</option>
                                <option value="2">High</option>
                                <option value="3">Medium</option>
                                <option value="4">Low</option>
                              </select>
                            </div>
                          </td>
                        )}
                        <td>
                          <div className={`${style.flexCenterCenter} ${style.icons}`}>
                            <input type="checkbox" name="toDo1" title="Done" value={value.checked} checked={value.checked} onChange={() => changeEdit(0, index, "check")} />
                            <button className={`${style.flex} ${style.iconButton}`} title="Edit" disabled={value.checked} onClick={() => changeEdit(true, index, "change")}>
                              <EditIcon className={style.editDeleteIcon} />
                            </button>
                            <button className={`${style.flex} ${style.iconButton}`} title="Remove" onClick={() => removeItem(index)}>
                              <Trash2 className={style.editDeleteIcon} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className={`${style.flex} ${style.bottom}`}>
              <div className={`${style.flex} ${style.bottomUp}`}>
              {type ? (
                <button onClick={goForNewTask}>New Task</button>
              ) : (
                <button onClick={goForNewTask}>New Item</button>
              )}
              <div className={`${style.flex} ${style.bottomRight}`}>
                <button onClick={saveChanges} disabled={tasks.length === 0}>Save Changes</button>
                <div className={style.filterContainer}>
                  {showFilters &&
                    <div className={style.filtersAll}>
                      <span className={`${style.flex} ${style.filterTitle}`}>Filters</span>
                      <div className={`${style.flex} ${style.filters}`}>
                        {type && <span className={style.filter} onClick={() => setTasks(sortTasks("priorityasc", tasks))}>Priority Ascending</span>}
                        {type && <span className={style.filter} onClick={() => setTasks(sortTasks("prioritydesc", tasks))}>Priority Descending</span>}
                        <span className={style.filter} onClick={() => setTasks(sortTasks("ascending", tasks))}>Name Ascending</span>
                        <span className={style.filter} onClick={() => setTasks(sortTasks("descending", tasks))}>Name Descending</span>
                      </div>
                    </div>
                  }
                  <span title="Filter" onClick={() => setShowFilters(prev => !prev)}><Filter /></span>
                </div>
              </div>
                  </div>
              <div className={`${style.flex} ${style.bottomBottom}`}>{successMessage}</div>
            </div>
          </div>) : (
          <div className={`${style.flex} ${style.list}`}>
            <div className={`${style.flex} ${style.listTitle}`}>New Item</div>
            <div className={`${style.flexCenterCenter} ${style.newTask}`}>
              <input type="text" name="name" value={task.name} onChange={checkNewTask} autoFocus />
              {type && (
                <>
                  <select onChange={checkNewTask} name="priority" value={task.priority}>
                    <option value="0" disabled>Select Priority</option>
                    <option value="1">Urgent</option>
                    <option value="2">High</option>
                    <option value="3">Medium</option>
                    <option value="4">Low</option>
                  </select>
                  <button onClick={createTask} disabled={task.name == "" || task.priority == ""}>Create Task</button>
                </>
              )}
              {!type && <button onClick={createTask} disabled={task.name === ""}>Create Item</button>}
              <button onClick={goBack}>Go Back</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ToDoList;