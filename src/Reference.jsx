import { useRef } from "react";
function Refer()
{
    const inputref = useRef();
    const uber = ()=>{
        inputref.current.focus();
    };
    return(
        <>
        <label>Name:</label>
        <input ref={inputref} type="text" />
        <button onClick={uber}>SUBMIT</button>
        </>
    );
}
export default Refer;