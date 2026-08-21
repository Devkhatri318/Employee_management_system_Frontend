import { useContext, useEffect } from "react";
import EmployeeRecords from "./EmployeeRecords";
import Sidebar from "./Sidebar";
import { UserContext } from "./context/UserContext";
import Profile from "./Profile";
import ApplyForLeaveRequest from "./ApplyForLeaveRequest";
import ViewMyLeaveRequests from "./ViewMyLeaveRequests";
import ViewAllLeaveRequests from "./ViewAllLeaveRequests";
import UpdateEmployeeModal from "./UpdateEmployeeModal";
import UpdateProfile from "./UpdateProfile";

const Home = () => {
    const userContext = useContext(UserContext);
    useEffect(()=> {
        const last_selected_option = localStorage.getItem("last_selected_option")
        if(last_selected_option != null){
            userContext.SetCurrentSelectedOption(last_selected_option);
        } else userContext.SetCurrentSelectedOption("UPDATE_OWN_PROFILE");
    },[]);
    return (
        <>
            <Sidebar />
            <div class="p-4 sm:ml-50">
                {userContext.currentSelectedOption == "VIEW_EMPLOYEES_RECORDS" ? (
                  <EmployeeRecords />
                ): userContext.currentSelectedOption == "APPLY_FOR_LEAVE_REQUEST" ? (
                    <ApplyForLeaveRequest/>
                ) : userContext.currentSelectedOption == "VIEW_MY_LEAVE_REQUEST" ? (
                    <ViewMyLeaveRequests/>
                ): userContext.currentSelectedOption == "VIEW_ALL_LEAVE_REQUESTS" ? (
                    <ViewAllLeaveRequests/>
                ): userContext.currentSelectedOption == "UPDATE_OWN_PROFILE" && (
                    <UpdateProfile employeeToUpdate={userContext.currentUser} isLoggedInUser={true}/>
                )}
            </div>

        </>
    )
}

export default Home;