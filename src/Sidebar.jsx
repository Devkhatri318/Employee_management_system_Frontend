import { useContext, useEffect } from "react";
import { UserContext } from "./context/UserContext";
import Profile from "./Profile";

const Sidebar = () => {
    const userContext = useContext(UserContext);
    const currentUser = userContext.currentUser;
    return  (
        <>
            <aside id="default-sidebar" class="fixed top-0 left-0 z-40 w-52 h-full transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
                <div class="h-[65%] px py-4 overflow-y-auto bg-neutral-primary-soft border-e border-default">
                    <ul class="space-y-2 font-medium">
                        { (currentUser.permissions.includes("ALLOWED_TO_UPDATE_ALL_USERS_PROFILES") || currentUser.permissions.includes("ALLOWED_TO_VIEW_EMPLOYEES_RECORDS") || userContext.currentUser.permissions.includes("ALLOWED_TO_GIVE_PERMISSIONS_TO_OTHERS")) && (
                        <li onClick={() => {userContext.SetCurrentSelectedOption("VIEW_EMPLOYEES_RECORDS"); localStorage.setItem("last_selected_option", "VIEW_EMPLOYEES_RECORDS") }}>
                            <p class="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                                <span class="ms-3">View Employee details</span>
                            </p>
                        </li>
                        )}
                         {(currentUser.permissions.includes("ALLOWED_TO_VIEW_ALL_USERS_LEAVE_REQUESTS") || userContext.currentUser.permissions.includes("ALLOWED_TO_GIVE_PERMISSIONS_TO_OTHERS")) && (
                        <li onClick={() => {userContext.SetCurrentSelectedOption("VIEW_ALL_LEAVE_REQUESTS"); localStorage.setItem("last_selected_option", "VIEW_ALL_LEAVE_REQUESTS")}}>
                            <p class="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                                <span class="ms-3">View All Leave Requests</span>
                            </p>
                        </li>
                        )}

                        {(currentUser.permissions.includes("ALLOWED_TO_APPLY_FOR_LEAVE_REQUEST")  || userContext.currentUser.permissions.includes("ALLOWED_TO_GIVE_PERMISSIONS_TO_OTHERS"))  && (
                        <li onClick={() => {userContext.SetCurrentSelectedOption("APPLY_FOR_LEAVE_REQUEST"); localStorage.setItem("last_selected_option", "APPLY_FOR_LEAVE_REQUEST") }}>
                            <p class="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                                <span class="flex-1 ms-3 whitespace-nowrap">Apply for leave</span>
                            </p>
                        </li>
                        )}
                        {(currentUser.permissions.includes("ALLOWED_TO_VIEW_OWN_LEAVE_REQUESTS")  ||  userContext.currentUser.permissions.includes("ALLOWED_TO_GIVE_PERMISSIONS_TO_OTHERS")) && (
                        <li onClick={()=> { userContext.SetCurrentSelectedOption("VIEW_MY_LEAVE_REQUEST"); localStorage.setItem("last_selected_option", "VIEW_MY_LEAVE_REQUEST") }}>
                            <p class="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                                <span class="flex-1 ms-3 whitespace-nowrap">View My Leave requests</span>
                            </p>
                        </li>
                        )}
                        {(currentUser.permissions.includes("ALLOWED_TO_UPDATE_OWN_PROFILE")  || userContext.currentUser.permissions.includes("ALLOWED_TO_GIVE_PERMISSIONS_TO_OTHERS")) && (
                        <li onClick={()=> { userContext.SetCurrentSelectedOption("UPDATE_OWN_PROFILE"); localStorage.setItem("last_selected_option", "UPDATE_OWN_PROFILE") }}>
                            <p class="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                                <span class="flex-1 ms-3 whitespace-nowrap">Update Profile</span>
                            </p>
                        </li>
                        )}

                    </ul>
                </div>
                <Profile loggedInUser = {currentUser}/>
            </aside>

        </>
    )
}

export default Sidebar;