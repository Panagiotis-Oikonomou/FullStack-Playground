import style from "./MyToDoLists.module.css";
import { useState, useEffect } from 'react';
import { HelpCircle, Trash } from "lucide-react";


function MyToDoLists() {
  const [lists, setLists] = useState(["listkkkkkkkkkkkk1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3", "list1", "list2", "list3",]);
  const [newListForm, setNewListForm] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [newListOptions, setNewListOptions] = useState({ name: "", type: "" });

  useEffect(() => { document.title = "Secret Santa" }, []);

  function checkChanges(e) {
    const { name, value } = e.target;
    if (value.length > 15) return;
    setNewListOptions(p => ({ ...p, [name]: name === "type" ? value === "true" : value }));
  }

  console.log(newListOptions.type, typeof newListOptions.type);

  return (
    <div className={`${style.flex} ${style.container}`}>
      <div className={style.title}><h1>My To Do Lists</h1></div>

      <div className={style.all}>
        <div className={style.addListContainer}>
          <div title="Add New List" className={`${style.flexCenterCenter} ${style.addList}`} onClick={() => setNewListForm(p => !p)}> + </div>
          {newListForm &&
            <div className={`${style.flex} ${style.newListForm}`}>
              <input type="text" name="name" placeholder="List name" value={newListOptions.name} onChange={checkChanges} />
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
                    <div className={`${style.flex} ${style.helpText}`}><p>You can have only 15 characters for the name of the list and you need to choose the type of the list.</p></div>
                  }
                </div>
              </div>

              <button disabled={newListOptions.name === "" || newListOptions.type === ""}>Add New List</button>
            </div>
          }
        </div>

        {lists.map((value, index) => (
          <div className={style.list} title={value} key={index}>
            <div className={`${style.flex} ${style.insideList}`}>
              <div className={`${style.flex} ${style.settings}`}>
                <Trash />
              </div>
              <div className={`${style.flexCenterCenter} ${style.insideListName}`}>
                {value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyToDoLists;