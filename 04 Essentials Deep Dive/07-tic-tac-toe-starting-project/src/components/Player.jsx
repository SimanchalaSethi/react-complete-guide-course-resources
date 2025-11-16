import { useState } from "react";

export default function Player({ initialName, symbol, isActive, onChangeName }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(initialName);
  function handleEditClick() {
    setIsEditing((editing) => !editing);
  }
  function handleChange(event) {
    console.log(event)
    setName(event.target.value);
    onChangeName(symbol, event.target.value);
  }
  let plyerName = <span className="player-name">{name}</span>;
  // let btnCaption = "Edit"
  if (isEditing) {
    plyerName = (
      <input type="text" required value={name} onChange={handleChange} />
    );
    //  btnCaption = "Save"
  }

  return (
    <li className={isActive?'active': undefined}>
      {plyerName}
      <span className="player-symbol">{symbol}</span>
      <button onClick={handleEditClick}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}
