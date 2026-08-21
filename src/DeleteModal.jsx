import { useState } from "react";
import { toast } from "react-toastify";

const DeleteModal = ({ isOpen, setIsOpen, selectedEmployeeToDelete, GetAllEmployees }) => {
    if (!isOpen) return null;
    const [isLoading, setIsLoading] = useState(false);

    const handleDelete = async () => {
        
        setIsLoading(true);
        const result = await fetch(`http://localhost:5024/employee/${selectedEmployeeToDelete.employee_id}`, {
            method: "DELETE",
            credentials: "include",
        });
        const JsonResult = result.json();
        JsonResult.then((res) => {
            if (res.status_code == 200) {
                toast.success("Employee deleted successfully!");
                setIsOpen(false);
                GetAllEmployees();
            } else if (res.status_code == 403) {
                toast.error("You dont have permission to perform this operation");
            } else {
                toast.error("Something went wrong in deleting employee");
            }
        }).finally(()=> setIsLoading(false));
    }



    return (
        /* Outer Overlay / Backdrop */
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            {/* Modal Card */}
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

                {/* Header Icon + Content */}
                <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-4">

                    {/* Warning Icon Container */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                            />
                        </svg>
                    </div>

                    {/* Text Info */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                            Delete Project
                        </h3>
                        <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                            Are you sure you want to delete this employee?.
                        </p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <button onClick={() => setIsOpen(false)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 sm:w-auto">
                        Cancel
                    </button>
                      {!isLoading ? (
                    <button onClick={handleDelete} className="w-full rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700 sm:w-auto">
                        Delete
                    </button>
                      ): <button className="w-full rounded-lg bg-red-400 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-400 sm:w-auto">
                        Loading...
                    </button>}
                </div>

            </div>
        </div>
    );
}


export default DeleteModal;