import style from "./MyToDoLists.module.css";
import { useState, useEffect } from 'react';


function MyToDoLists() {
  const [lists, setLists] = useState(["listkkkkkkkkkkkk1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3",]);
  const [newListForm, setNewListForm] = useState(false);
  const [newListOptions, setNewListOptions] = useState({ name: "", type: "" });

  useEffect(() => { document.title = "Secret Santa" }, []);

  function checkChanges(e){
    const {name, value} = e.target;
    setNewListOptions(p => ({...p, [name]:value}));
  }

  return (
    <div className={`${style.flex} ${style.container}`}>
      <div className={style.title}><h1>My To Do Lists</h1></div>

      <div className={style.all}>
        <div className={style.addListContainer}>
          <div title="Add New List" className={`${style.flexCenterCenter} ${style.addList}`} onClick={() => setNewListForm(p => !p)}> + </div>
          {newListForm &&
            <div className={style.newListForm}>
              <input type="text" name="name" value={newListOptions.name} onChange={checkChanges} />
              <div className={style.radioButtons}>
                <input type="radio" id="type1" name="type" value={1} onChange={checkChanges} />
                <label htmlFor="type1">To Do List</label><br />
                <input type="radio" id="type2" name="type" value={2} onChange={checkChanges} />
                <label htmlFor="type2">Item List</label>
              </div>

              <button disabled={newListOptions.name == "" || newListOptions.type == ""}>Add New List</button>
            </div>
          }
        </div>

        {lists.map((value, index) => (
          <div className={`${style.flexCenterCenter} ${style.list}`} title={value} key={index}>{value}</div>
        ))}
      </div>
    </div>
  );
}

export default MyToDoLists;