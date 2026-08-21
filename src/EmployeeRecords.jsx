import { useContext, useEffect, useRef, useState } from "react";
import { data } from "react-router-dom";
import { toast } from "react-toastify";
import UpdateOptionsModal from "./UpdateOptionsModal";
import UpdateEmployeeModal from "./UpdateEmployeeModal";
import UpdateSalaryModal from "./UpdateSalaryModal";
import DeleteModal from "./DeleteModal";
import { UserContext } from "./context/UserContext";
import GiveNewPermissions from "./GiveNewPermissionsModal";

const EmployeeRecords = () => {
    const [openUpdateOptionsModal, setOpenUpdateOptionsModal] = useState(false);
    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [isOpenUpdateEmployeeModal, setIsOpenUpdateEmployeeModal] = useState(false);
    const [isOpenUpdateSalaryModal, setIsOpenUpdateSalaryModal] = useState(false);
    const [IsUpdateSalaryModalOpen, setIsUpdateSalaryModelOpen] = useState(false);
    const [IsDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [IsAssignPermissionModalOpen, setIsAssignPermissionModalOpen] = useState(false);
    const [search, setSearch] = useState('');

    const [pageNumber, setpageNumber] = useState(1)
    const [hasMore, setHasMore] = useState(true);


    const tableRef = useRef();
    const userContext = useContext(UserContext);

    const [timerId, setTimerId] = useState(0);

    const timerRef = useRef();

    const GetAllEmployees =  () => {
        if (!hasMore) return;
       timerRef.current = setTimeout( async() => {
            const result = await fetch(`http://localhost:5024/employee/all?pageSize=6&pageNumber=${pageNumber}&query=${search}`, {
                method: 'GET',
                credentials: 'include'
            });

            let Jsonresult = result.json();
            Jsonresult.then((response) => {
                console.log(response);
                if (response.status_code == 200) {
                    if (pageNumber == 1) setEmployees([...response.data]);
                    else setEmployees((prev) => [...prev, ...response.data]);
                    if (!response.data.length > 0) setHasMore(false);
                } else if (response.status_code == 403) {
                    toast.error("You do not have permission to view or update employees records");
                } else {
                    toast.error("Something went wrong in fetching employee records");
                }
            }).catch((error) => {
                console.log(error);
            }).finally(() => {
                // setIsFetchingCurrentUser(false);
            });
        }, 500);

    }





    useEffect(() => {
        GetAllEmployees();
    }, [pageNumber, search]);

    const handleScroll = () => {
        if (hasMore && tableRef.current.scrollTop + tableRef.current.clientHeight >= tableRef.current.scrollHeight) {
            setpageNumber((Prev) => Prev + 1);
        }
    }

    useEffect(() => {
        tableRef.current.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleChange = (e) => {
        setSearch(e.target.value);
        clearTimeout(timerRef.current);
        setpageNumber(1);
        setHasMore(true);
    }


    return (
        <>
            <input value={search} type="text" name="search_query" placeholder="Search here..." className="mb-3 w-full border p-2" onChange={(e) => { handleChange(e) }} />
            <div ref={tableRef} class="relative h-[400px] overflow-y-scroll overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
                <table class="w-full text-sm text-left rtl:text-right text-body">
                    <thead class="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
                        <tr>
                            <th scope="col" class="px-3 py-3 font-medium">
                                S.no
                            </th>
                            <th scope="col" class="px-3 py-3 font-medium">
                                First name
                            </th>
                            <th scope="col" class="px-3 py-3 font-medium">
                                Last name
                            </th>
                            <th scope="col" class="px-3 py-3 font-medium">
                                Email
                            </th>
                            <th scope="col" class="px-3 py-3 font-medium">
                                Salary
                            </th>
                            <th scope="col" class="px-3 py-3 font-medium">
                                Phone
                            </th>
                            <th scope="col" class="px-3 py-3 font-medium">
                                Address
                            </th>
                            <th scope="col" class="px-3 py-3 font-medium">
                                Department
                            </th>
                            <th scope="col" class="px-3 py-3 font-medium">
                                Dob
                            </th>
                            <th scope="col" class="px-3 py-3 font-medium">
                                Last updated
                            </th>
                        </tr>
                    </thead>
                    <tbody  >
                        {employees.map((employee, i) => {
                            return (
                                <tr key={i} class="bg-neutral-primary border-b border-default">
                                    <th scope="row" class="px-3 py-4 font-medium text-heading whitespace-nowrap">
                                        {++i}
                                    </th>
                                    <td class="px-3 py-4">
                                        {employee.first_name}
                                    </td>
                                    <td class="px-3 py-4">
                                        {employee.last_name}
                                    </td>
                                    <td class="px-3 py-4">
                                        {employee.email}
                                    </td>
                                    <td class="px-3 py-4">
                                        {employee.salary} (PKR)
                                    </td>
                                    <td class="px-3 py-4">
                                        {employee.phone}
                                    </td>
                                    <td class="px-3 py-4">{employee.address}</td>
                                    <td class="px-3 py-4">{employee.department}</td>
                                    <td class="px-3 py-4">{employee.dob}</td>
                                    <td class="px-3 py-4">{employee.updatedAt}</td>

                                    <td class="pr-0 px-3 py-4 flex gap-3">
                                        {(userContext.currentUser.permissions.includes("ALLOWED_TO_UPDATE_SALARY") || userContext.currentUser.permissions.includes("ALLOWED_TO_UPDATE_ALL_USERS_PROFILES") || userContext.currentUser.permissions.includes("ALLOWED_TO_GIVE_PERMISSIONS_TO_OTHERS")) && (
                                            <button aria-label="Edit Daniel Wong" onClick={() => { setSelectedEmployee(employee); setOpenUpdateOptionsModal(true) }}
                                                class="text-sm text-blue-700 dark:text-blue-500 cursor-pointer hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">Edit</button>
                                        )}
                                        {(userContext.currentUser.permissions.includes("ALLOWED_TO_DELETE_RECORD") || userContext.currentUser.permissions.includes("ALLOWED_TO_GIVE_PERMISSIONS_TO_OTHERS")) && (
                                            <button onClick={() => { setIsDeleteModalOpen(true), setSelectedEmployee(employee) }} aria-label="Delete Daniel Wong"
                                                class="text-sm text-red-700 dark:text-red-500 cursor-pointer hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded">Delete</button>
                                        )}
                                    </td>
                                </tr>
                            )
                        })}


                    </tbody>

                </table>
                {openUpdateOptionsModal && <UpdateOptionsModal isOpen={openUpdateOptionsModal} setIsOpen={setOpenUpdateOptionsModal} selectedEmployeeToUpdate={selectedEmployee} setOpenUpdateEmployeeModal={setIsOpenUpdateEmployeeModal} setOpenUpdateSalaryOption={setIsOpenUpdateSalaryModal} setIsAssignNewPermissionsModalOpen={setIsAssignPermissionModalOpen} />}
                {isOpenUpdateEmployeeModal && <UpdateEmployeeModal employeeToUpdate={selectedEmployee} setOpenUpdateEmployeeModal={setIsOpenUpdateEmployeeModal} GetAllEmployees={GetAllEmployees} />}
                {isOpenUpdateSalaryModal && <UpdateSalaryModal setOpenUpdateSalaryModal={setIsOpenUpdateSalaryModal} selectedEmployee={selectedEmployee} isOpen={isOpenUpdateSalaryModal} setIsOpen={setIsOpenUpdateSalaryModal} emp_id={selectedEmployee.employee_id} GetAllEmployees={GetAllEmployees} />}
                {IsDeleteModalOpen && <DeleteModal isOpen={IsDeleteModalOpen} setIsOpen={setIsDeleteModalOpen} selectedEmployeeToDelete={selectedEmployee} GetAllEmployees={GetAllEmployees} />}
                {IsAssignPermissionModalOpen && <GiveNewPermissions selectedEmployee={selectedEmployee} setIsOpen={setIsAssignPermissionModalOpen} IsOpen={IsAssignPermissionModalOpen} GetAllEmployee={GetAllEmployees} />}
            </div>

        </>
    )
}

export default EmployeeRecords;