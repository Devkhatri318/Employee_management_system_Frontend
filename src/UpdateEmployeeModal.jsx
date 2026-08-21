import { useContext, useState } from "react";
import { toast } from "react-toastify";
import { UserContext } from "./context/UserContext";
import validateEmployee from "./Util/ValidateEmployee";

const UpdateEmployeeModal = ({ employeeToUpdate, setOpenUpdateEmployeeModal, GetAllEmployees, isLoggedInUser }) => {
    const [employee, setEmployee] = useState({
        emp_id: employeeToUpdate.employee_id,
        first_name: employeeToUpdate.first_name,
        last_name: employeeToUpdate.last_name,
        email: employeeToUpdate.email,
        department: employeeToUpdate.department == null ? "" : employeeToUpdate.department,
        phone: employeeToUpdate.phone == null ? "" : employeeToUpdate.phone,
        dob: employeeToUpdate.dob == null ? null : employeeToUpdate.dob,
        address: employeeToUpdate.address == null ? "" : employeeToUpdate.address
    });
    const [isLoading, setLoading] = useState(false);
    const userContext = useContext(UserContext);

    const handleUpdate = async (e) => {
        e.preventDefault();
        if(!validateEmployee(employee)) return;
        setLoading(true)
        const updateResult = await fetch(`http://localhost:5024/employee/`, {
            method: "PATCH",
            credentials: "include",

            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(employee)
        })

        const JsonResponse = updateResult.json();
        JsonResponse.then((res) => {
            console.log(res);

            if(res.status_code == 400){
                toast.error(res.message);
                return;
            }


            if (res.status_code == 200) {
                toast.success(res.message);
                if (setOpenUpdateEmployeeModal != null && GetAllEmployees != null) {
                    setOpenUpdateEmployeeModal(false);
                    GetAllEmployees();
                }
            } else if (res.status_code == 403) {
                toast.error("You dont have permission to perform this operation");
            } else {
                toast.error("Something went wrong in updating employee");
            }
        }).finally(() => {
            setLoading(false);
        })

    }



    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 transition-opacity"
        >
            {/* Modal Card */}
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden transform transition-all"
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
                    <h3 className="text-lg font-semibold text-gray-800">
                        Update Employee Profile
                    </h3>
                    <button
                        onClick={() => { setOpenUpdateEmployeeModal(false) }}
                        className="text-gray-400 hover:text-gray-600 text-2xl font-bold leading-none transition-colors"
                        aria-label="Close"
                    >
                        &times;
                    </button>
                </div>

                {/* Form Body */}
                <form className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            First Name
                        </label>
                        <input
                            type="text"
                            name="firstName"
                            value={employee.first_name}
                            onChange={(e) => { setEmployee({ ...employee, first_name: e.target.value }) }}
                            required
                            placeholder="e.g. John"
                            className="w-full mb-3 px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-800"
                        />
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Last Name
                        </label>
                        <input
                            type="text"
                            name="lastName"
                            value={employee.last_name}
                            onChange={(e) => { setEmployee({ ...employee, last_name: e.target.value }) }}
                            required
                            placeholder="Doe"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-800"
                        />
                    </div>

                    {/* Email Input */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={employee.email}
                            onChange={(e) => { setEmployee({ ...employee, email: e.target.value }) }}
                            required
                            placeholder="s.connor@company.com"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-800"
                        />
                    </div>

                    {/* Department & Role Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Department
                            </label>
                            <input
                                type="text"
                                name="department"
                                value={employee.department == null ? "" : employee.department}
                                onChange={(e) => { setEmployee({ ...employee, department: e.target.value }) }}
                                required
                                placeholder="Tech"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-800"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Phone
                            </label>
                            <input
                                type="text"
                                name="phone"
                                required
                                maxLength={11}

                                value={employee.phone == null ? "" : employee.phone}
                                onChange={(e) => { setEmployee({ ...employee, phone: e.target.value }) }}
                                placeholder="e.g. 031245678"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-800"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Dob
                            </label>
                            <input
                                type="date"
                                name="dob"
                                value={employee.dob == null ? "" : employee.dob}
                                onChange={(e) => { setEmployee({ ...employee, dob: e.target.value }) }}
                                required
                                placeholder="e.g. 15/3/2005"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-800"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Address
                            </label>
                            <input
                                type="text"
                                name="address"
                                value={employee.address == null ? "" : employee.address}
                                onChange={(e) => { setEmployee({ ...employee, address: e.target.value }) }}
                                required
                                placeholder="e.g. Johar block 5"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-800"
                            />
                        </div>
                    </div>

                    {/* Actions / Buttons */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={() => setOpenUpdateEmployeeModal(false)}
                            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-colors"
                        >
                            Cancel
                        </button>
                        {!isLoading ? (
                            <button
                                type="submit"
                                onClick={(e) => handleUpdate(e)}
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                            >
                                Save Changes
                            </button>
                        ) : <button
                            type="submit"
                            className="px-4 py-2 bg-blue-400 text-white text-sm font-medium rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                        >
                            Loading...
                        </button>}
                    </div>
                </form>
            </div>
        </div>
    );
}

export default UpdateEmployeeModal;