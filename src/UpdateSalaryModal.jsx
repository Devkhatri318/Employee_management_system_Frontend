import { useState } from "react";
import { toast } from "react-toastify";

const UpdateSalaryModal = ({ isOpen, setIsOpen, selectedEmployee, emp_id, GetAllEmployees, setOpenUpdateSalaryModal }) => {
    const [newSalary, setNewSalary] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    if (!isOpen) return null;

    const handleUpdateSalary = async (e) => {
        e.preventDefault()
        if(newSalary <= 0 ){
            toast.error("Invalid salary");
            return;
        }
        setIsLoading(true)
        const updateResult = await fetch(`http://localhost:5024/employee/${emp_id}`, {
            method: "PATCH",
            credentials: "include",

            headers: {
                'Content-Type': 'application/json'
            },
            body: String(newSalary)
        })

        const JsonResponse = updateResult.json();
        JsonResponse.then((res) => {
            if (res.status_code == 200) {
                toast.success(res.message);
                setOpenUpdateSalaryModal(false);
                GetAllEmployees();
            } else if (res.status_code == 403) {
                toast.error("You dont have permission to perform this operation");
            } else {
                toast.error("Something went wrong in updating employee");
            }
        }).finally(() => {
            setIsLoading(false);
        })

    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            {/* Modal Card */}
            <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800">
                            Update Salary
                        </h3>
                        <p className="text-xs text-gray-500 mt-0.5">
                            Employee: {selectedEmployee.first_name} {selectedEmployee.last_name}
                        </p>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        type="button"
                        className="text-gray-400 hover:text-gray-600 text-2xl font-bold leading-none p-1"
                        aria-label="Close"
                    >
                        &times;
                    </button>
                </div>

                {/* Form Body */}
                <form className="p-6 space-y-4">


                    {/* Salary Amount Input */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Salary Amount
                        </label>
                        <div className="relative rounded-lg shadow-sm">

                            <input
                                type="number"
                                value={newSalary}
                                onChange={(e) => setNewSalary(e.target.value)}
                                placeholder="0"
                                className="w-full pl-7 pr-12 py-2 border border-gray-300 rounded-lg text-sm text-gray-800"
                            />

                        </div>
                    </div>


                    {/* Action Buttons */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                        <button
                            onClick={() => setIsOpen(false)}
                            type="button"
                            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        {!isLoading ? (
                            <button
                                onClick={(e) => handleUpdateSalary(e)}
                                type="submit"
                                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors"
                            >
                                Update Salary
                            </button>
                        ) : <button
                            className="px-4 py-2 bg-emerald-400 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors"
                        >
                            Update Salary
                        </button>}
                    </div>
                </form>
            </div>
        </div>
    );
}
export default UpdateSalaryModal;