import { useState, useEffect } from "react";
import { toast } from "react-toastify";

const GiveNewPermissions = ({ selectedEmployee, setIsOpen, IsOpen, GetAllEmployee }) => {

    const [existingPermissions, setExistingPermissions] = useState(selectedEmployee.assigned_permissions);
    const [permissionsToRemove, setPermissionsToRemove] = useState([]);
    const [selectedPermissionId, setSelectedPermissionId] = useState('');
    const [isLoading, setIsLoading] = useState(false);



    const APP_PERMISSIONS = ["ALLOWED_TO_UPDATE_ALL_USERS_PROFILES",
        "ALLOWED_TO_UPDATE_SALARY", "ALLOWED_TO_UPDATE_OWN_PROFILE",
        "ALLOWED_TO_APPROVE_OR_REJECT_LEAVE_REQUESTS", "ALLOWED_TO_APPLY_FOR_LEAVE_REQUEST",
        "ALLOWED_TO_VIEW_EMPLOYEES_RECORDS", "ALLOWED_TO_VIEW_ALL_USERS_LEAVE_REQUESTS",
        "ALLOWED_TO_DELETE_RECORD"
    ]

    const [NonAssignedPermissions, setNonAssignedPermissions] = useState([]);
    const [PermissionsToAdd, setPermissionsToAdd] = useState([]);

    const FilterPermissions = () => {
        const permission_non_assigned = APP_PERMISSIONS.filter((permission) => {
            if (!existingPermissions.includes(permission)) return permission;
        });
        setNonAssignedPermissions(permission_non_assigned);
    }


    useEffect(() => {
        FilterPermissions();
    }, [])



    // 1. Add selected permission from dropdown to pending list
    const handleSelectPermission = (e) => {
       setPermissionsToAdd([...PermissionsToAdd, e.target.value])
       setNonAssignedPermissions(
        NonAssignedPermissions.filter((perm) => { return perm != e.target.value}));

    };

    const handleCancelPendingAdd = (permission) => {
        setNonAssignedPermissions([...NonAssignedPermissions, permission]);

        setPermissionsToAdd(PermissionsToAdd.filter((perm) => {return perm != permission}))
    };

    // 3. Mark existing permission for removal
    const handleRemoveExisting = async (perm) => {
        await fetch(`http://localhost:5024/permission/remove/employee/${selectedEmployee.employee_id}?permission_to_remove=${perm}`, {
            method: 'PATCH',
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: { "permission_to_remove": perm },
        })
            .then((res) => {


                return res.json();
            })
            .then((data) => {
                if (data.status_code == 200) {
                    toast.success('Permissions removed successfully!');
                    const a = existingPermissions.filter((permssion) => {
                        return permssion != perm;
                    })
                    setExistingPermissions(a);
                } else if (data.status_code == 403) {
                    toast.error(`You do not have permission to modify permissions`);
                }
            })
            .catch((err) => {
                console.error(err);
                toast.error('Error updating permissions.');
            })
            .finally(() => {
                setIsLoading(false);
            });


    };



    // Submit Handler
    const handleSubmit = async(e) => {
        e.preventDefault();
        setIsLoading(true);

    
        await fetch(`http://localhost:5024/permission/add/employee/${selectedEmployee.employee_id}`, {
            method: 'PATCH',
            credentials:"include",

            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(PermissionsToAdd),
        })
            .then((res) => {
                return res.json();
            })
            .then((data) => {
                console.log(data);
                if(data.status_code == 200){
                toast.success('Permissions updated successfully!');
                GetAllEmployee();
            } else if (data.status_code == 403){
                toast.error("You do not have permission to perform this operation");
            }
            setIsOpen(false);
            })
            .catch((err) => {
                console.error(err);
                toast.error('Error updating permissions.');
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    return (
        /* Modal Overlay */
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            {/* Modal Window */}
            <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800 max-h-[90vh] flex flex-col">

                {/* Header */}
                <div className="mb-4 border-b border-gray-100 pb-3 dark:border-gray-700">
                    <div >
                        <div className="flex justify-between">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        Manage Permissions
                    </h2>
                    <button
                        onClick={() => { setIsOpen(false) }}
                        className="text-gray-400 hover:text-gray-600 text-2xl font-bold leading-none transition-colors"
                        aria-label="Close"
                    >
                        &times;
                    </button>
                    </div>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Add new permissions or revoke existing access rights.
                    </p>
                    </div>
                    
                </div>

                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto space-y-6 pr-1">

                    {/* Section 1: Select Box for Unassigned Permissions */}
                    <div>
                        <label htmlFor="permission-select" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                            Assign New Permission
                        </label>
                        <select
                            id="permission-select"
                            value={selectedPermissionId}
                            onChange={(e)=> {handleSelectPermission(e)}}
                            className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                        >
                            <option value="">
                                {NonAssignedPermissions.length > 0
                                    ? '-- Select a permission to add --'
                                    : 'No remaining permissions to assign'}
                            </option> *
                            {NonAssignedPermissions.map((perm, i) => (
                                <option key={i} value={perm}>
                                    {perm.replaceAll("_", " ")}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Section 2: Permissions Marked to be Added */}
                    {PermissionsToAdd.length > 0 && (
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
                                Newly Selected Permissions ({PermissionsToAdd.length})
                            </h3>
                            <div className="space-y-2">
                                {PermissionsToAdd.map((perm, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-900/40 dark:bg-blue-900/20"
                                    >
                                        <div>
                                            <span className="block text-sm font-semibold text-blue-900 dark:text-blue-200">
                                                {perm.replaceAll("_", " ")}
                                            </span>

                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => handleCancelPendingAdd(perm)}
                                            className="text-xs font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Section 3: Active Existing Permissions */}
                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                            Existing Assigned Permissions ({existingPermissions.length})
                        </h3>
                        {existingPermissions.length === 0 ? (
                            <p className="text-sm italic text-gray-400">No active permissions assigned.</p>
                        ) : (
                            <div className="space-y-2">
                                {existingPermissions.map((perm, i) => (

                                    <div
                                        key={i}
                                        className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-700/50"
                                    >
                                        <div>
                                            <span className="block text-sm font-semibold text-gray-900 dark:text-white">
                                                {perm.replaceAll("_", " ")}
                                            </span>

                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveExisting(perm)}
                                            className="rounded px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40 transition-colors"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    

                    {/* Footer Action Buttons */}
                    <div className="mt-6 flex flex-col-reverse gap-2 border-t border-gray-100 pt-4 dark:border-gray-700 sm:flex-row sm:justify-end">

                        <button
                            type="submit"

                            className="w-full rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 sm:w-auto dark:bg-blue-600 dark:hover:bg-blue-700"
                        >
                            {isLoading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
export default GiveNewPermissions;