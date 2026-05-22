import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const UserContext=createContext()


function UserProvider({children}) {
    const [userAuth, setUserAuth] = useState(true);

    const navigate=useNavigate();


    const logout=()=>{
        setUserAuth(false);
        navigate("/login");
    };


    const valueProvider={userAuth, setUserAuth, logout};
    return(
        <UserContext.Provider value={valueProvider}>
            {children}
        </UserContext.Provider>
    )
}

export default UserProvider;