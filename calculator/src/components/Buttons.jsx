import style from "./Buttons.module.css";
const Buttons = ({handleonKey}) => {
  const list = [
    "c",
    "/",
    "*",
    "-",
    "7",
    "8",
    "+",
    "9",
    "4",
    "5",
    "6",
    "1",
    "2",
    "3",
    "0",
    ".",
     "=",
  ];
  return (
    <div className={style.buttonsContainer}>
      {list.map((items) => (
        <button className={`${style.buttons}  `}
        onClick={(event)=>handleonKey(event)}
        
        >
          {items}
        </button>
      ))}
    </div>
  );
};
export default Buttons;
