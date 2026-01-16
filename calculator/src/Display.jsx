import inputStyle from "./components/input.module.css"
const Display=({curvalue})=>{
    return (
        <input type="text" 
        readOnly
        className={inputStyle.input}
        value={curvalue}/>
    );
};
export default Display