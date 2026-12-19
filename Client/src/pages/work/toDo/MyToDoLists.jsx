import style from "./MyToDoLists.module.css";
import { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { HelpCircle, Trash } from "lucide-react";
import useAxiosPrivate from "../../../hooks/useAxiosPrivate";
import Swal from "sweetalert2";

function MyToDoLists() {
  const [lists, setLists] = useState([]);
  const [newListForm, setNewListForm] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [newListOptions, setNewListOptions] = useState({ name: "", type: "" });
  const navigate = useNavigate();
  const axiosPrivate = useAxiosPrivate();

  useEffect(() => { document.title = "My To Do Lists" }, []);

  useEffect(() => {
    const getMyLists = async () => {
      try {
        const res = await axiosPrivate.get("/my-to-do-lists");
        if (res.data) setLists(res.data);
      } catch (error) {
        console.log(error);
      }
    }
    getMyLists();
  }, []);

  function checkChanges(e) {
    const { name, value } = e.target;
    if (value.length > 15) return;
    if (name === "name" && lists.some(l => l.listname == value.trim())) return;
    setNewListOptions(p => ({ ...p, [name]: name === "type" ? value === "true" : value }));
  }

  function removeList(index) {
    Swal.fire({
      titleText: "Are you sure, you want to delete this list?",
      theme: "dark",
      icon: "question",
      heightAuto: false,
      allowOutsideClick: false,
      draggable: true,
      showCancelButton: true
    }).then(async (result) => {
      try {
        if (result.isConfirmed) {
          const res = await axiosPrivate.delete(`/my-to-do-lists/${index}`);
          if (res.status === 204) setLists(r => r.filter(l => l.listid !== index));
        }
      } catch (error) {
        console.log(error);
      }
    });
  }

  async function addNewList() {
    try {
      const res = await axiosPrivate.post("/my-to-do-lists", { type: newListOptions.type, name: newListOptions.name });
      if (res.status === 200 && res.data) {
        setNewListOptions(p => ({ ...p, type: "", name: "" }));
        navigate(`/to-do-list/${newListOptions.type}/${newListOptions.name}/${res.data.listid}`);
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className={`${style.flex} ${style.container}`}>
      <div className={style.title}><h1>My To Do Lists</h1></div>

      <div className={style.all}>
        <div className={style.addListContainer}>
          <div title="Add New List" className={`${style.flexCenterCenter} ${style.addList}`} onClick={() => setNewListForm(p => !p)}> + </div>
          {newListForm &&
            <div className={`${style.flex} ${style.newListForm}`}>
              <input type="text" name="name" placeholder="List name" autoFocus value={newListOptions.name} onChange={checkChanges} />
              <div className={`${style.flex} ${style.radioButtons}`}>
                <div className={`${style.flex} ${style.radioLabels}`}>
                  <input type="radio" id="type1" name="type" value="true" checked={newListOptions.type === true} onChange={checkChanges} />
                  <label htmlFor="type1">To Do List</label>
                </div>
                <div className={`${style.flex} ${style.radioLabels}`}>
                  <input type="radio" id="type2" name="type" value="false" checked={newListOptions.type === false} onChange={checkChanges} />
                  <label htmlFor="type2">Item List</label>
                </div>
                <div className={style.helpContainer}>
                  <div className={style.help}>
                    <HelpCircle size={15} onMouseLeave={() => setShowHelp(false)} onMouseOver={() => setShowHelp(true)} />
                  </div>
                  {showHelp &&
                    <div className={`${style.flex} ${style.helpText}`}><p>You can have only 15 characters for the name of the list and you need to choose the type of the list. In the next page you need to add at least one item for the list to be saved. You can't the same list name again.</p></div>
                  }
                </div>
              </div>

              <button disabled={newListOptions.name === "" || newListOptions.type === ""} onClick={addNewList}>Add New List</button>
            </div>
          }
        </div>

        {lists.map((value) => (
          <div className={style.list} title={value.name} key={value.listid}>
            <div className={`${style.flex} ${style.insideList}`}>
              <div className={`${style.flex} ${style.settings}`}>
                <Trash onClick={() => removeList(value.listid)} />
              </div>
              <div className={`${style.flexCenterCenter} ${style.insideListName}`}>
                <Link to={`/to-do-list/list/${value.listtype}/${value.listname}/${value.listid}`}>
                  {value.listname}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyToDoLists;