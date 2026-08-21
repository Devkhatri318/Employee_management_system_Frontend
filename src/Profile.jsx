import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { UserContext } from "./context/UserContext";

const Profile = ({ loggedInUser }) => {
    const navigate = useNavigate();
    const userContext = useContext(UserContext);
    const HandleSignOut = async () => {
        const result = await fetch(`http://localhost:5024/auth/signOut`, {
            method: 'POST',
            credentials: 'include',
        });

        let Jsonresult = result.json();
        Jsonresult.then((response) => {
            if (response.status_code == 200) {
                toast.success("SignOut sucessful!");
                userContext.setCurrentUser(null);
                localStorage.removeItem("last_selected_option");
                navigate("/login");
            } else {
                toast.error("Something went wrong in signout!");
            }
        }).catch((error) => {
            console.log(error);
        })
    }


    return (
        <div className="mb-4">
            <div className="name flex gap-x-3">
                <p>Name : </p>
                <p>{loggedInUser.first_name} {loggedInUser.last_name} </p>
            </div>
            <div className="email flex gap-x-3">
                <p>Email : </p>
                <p>{loggedInUser.email} </p>
            </div>
            <div className="department flex justify-between gap-x-3 mb-2 ">
                {loggedInUser.department != null && (
                    <div>
                        <p>Department : </p>
                        <p>{loggedInUser.department} </p>
                    </div>
                )}

            </div>
            <div className="w-full"><button className="bg-red-500 px-3 py-1 rounded-md w-full mb-2" onClick={HandleSignOut}>SignOut</button></div>
            <hr />
        </div>
    )
}

export default Profile;