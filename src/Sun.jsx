import UserContext from "./Context.js";
import Recieve from "./Recieve.jsx";

function Variant() 
{
    return (
        <UserContext.Provider value="FAZIL">
            <Recieve />
        </UserContext.Provider>
    );
}

export default Variant;