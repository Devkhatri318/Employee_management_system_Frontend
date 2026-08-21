import { createContext, useState } from "react";

export const UserContext = createContext(undefined);


export const UserContextProvider = (props) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [currentSelectedOption, SetCurrentSelectedOption] = useState(false);
    return (
        <UserContext.Provider value={{currentUser, setCurrentUser, currentSelectedOption, SetCurrentSelectedOption}}>
            {props.children}
        </UserContext.Provider>
    )
}