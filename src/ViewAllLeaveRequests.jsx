import { useContext, useEffect, useRef, useState } from "react"
import { toast } from "react-toastify";
import { UserContext } from "./context/UserContext";

const ViewAllLeaveRequests = () => {
    const [allLeaveRequests, setAllLeaveRequests] = useState([]);
    const userContext = useContext(UserContext);

    const [pageNumber, setpageNumber] = useState(1)
    const [hasMore, setHasMore] = useState(true);
    const [search, setSearch] = useState('');

    const tableRef = useRef();
    const timerRef = useRef();

    const GetAllLeaveRequests = () => {
        if (!hasMore) return;
        
        timerRef.current = setTimeout(async() => {
        const result = await fetch(`http://localhost:5024/request/all?pageSize=6&pageNumber=${pageNumber}&query=${search}`, {
            method: 'GET',
            credentials: 'include'
        });

        let Jsonresult = result.json();
        Jsonresult.then((response) => {
            if (response.status_code == 200) {
                 if (pageNumber == 1) setAllLeaveRequests([...response.data]);
                    else setAllLeaveRequests((prev) => [...prev, ...response.data]);
                    if (!response.data.length > 0) setHasMore(false);

            } else if (response.status_code == 403) {
                toast.error("You dont have permission to perform this operation");
            } else {
                toast.error("Something went wrong in fetching all leave requests");
            }

            console.log(response)
        }).catch((error) => {
            console.log(error);
        }).finally(() => {
             //setIsLoading(false);
        });
    }, 500)

    }


    useEffect(() => {
        GetAllLeaveRequests();
    }, [pageNumber, search])


    const handleScroll = () => {
        if (hasMore && tableRef.current.scrollTop + tableRef.current.clientHeight >= tableRef.current.scrollHeight) {
            setpageNumber((Prev) => Prev + 1);
        }
    }

    useEffect(() => {
        tableRef.current.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


    const HandleApproveRequest = async (request) => {
        const result = await fetch(`http://localhost:5024/request/approve/${request.id}`, {
            method: 'PATCH',
            credentials: 'include'
        });

        let Jsonresult = result.json();
        Jsonresult.then((response) => {
            if (response.status_code == 200) {
                toast.success("Leave approved!");
                GetAllLeaveRequests();
            } else if (response.status_code == 403) {
                toast.error("You dont have permission to perform this operation");
            } else {
                toast.error("Something went wrong in updating employee");
            }
            console.log(response)
        }).catch((error) => {
            console.log(error);
        }).finally(() => {
            // setIsLoading(false);
        });
    }


    const HandleRejectRequest = async (request) => {
        const result = await fetch(`http://localhost:5024/request/reject/${request.id}`, {
            method: 'PATCH',
            credentials: 'include'
        });

        let Jsonresult = result.json();
        Jsonresult.then((response) => {
            if (response.status_code == 200) {
                toast.success("Leave rejected!");
                GetAllLeaveRequests();
            } else if (response.status_code == 403) {
                toast.error("You dont have permission to perform this operation");
            } else {
                toast.error("Something went wrong in updating employee");
            }
            console.log(response)
        }).catch((error) => {
            console.log(error);
        }).finally(() => {
            // setIsLoading(false);
        });
    }


    const handleChange = (e) => {
        setSearch(e.target.value);
        clearTimeout(timerRef.current);
        setpageNumber(1);
        setHasMore(true);
    }



    return (
        <div ref={tableRef} class="relative h-[400px] overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border-default">
            <p>Your leave requests won't be shown here</p>
          <h1 className="mb-2 text-xl font-bold">ALL Leave Requests</h1>
                    <input value={search} type="text" name="search_query" placeholder="Search here..." className="mb-3 w-full border p-2" onChange={(e) => { handleChange(e) }} />
                    <table class="w-full text-sm text-left rtl:text-right text-body border">
                        <thead class="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
                            <tr>
                                <th scope="col" class="px-3 py-3 font-medium">
                                    S.no
                                </th>
                                <th scope="col" class="px-3 py-3 font-medium">
                                    Leave Reason
                                </th>
                                <th scope="col" class="px-3 py-3 font-medium">
                                    From
                                </th>
                                <th scope="col" class="px-3 py-3 font-medium">
                                    To
                                </th>
                                <th scope="col" class="px-3 py-3 font-medium">
                                    Status
                                </th>
                                <th scope="col" class="px-3 py-3 font-medium">
                                    Applicant Name
                                </th>
                                <th scope="col" class="px-3 py-3 font-medium">
                                    Applicant Department
                                </th>

                            </tr>
                        </thead>
                        <tbody>
                            {allLeaveRequests.map((request, i) => {
                                return (
                                    <tr key={i} class="bg-neutral-primary border-b border-default">
                                        <th scope="row" class="px-3 py-4 font-medium text-heading whitespace-nowrap">
                                            {++i}
                                        </th>
                                        <td class="px-3 py-4">
                                            {request.reason}
                                        </td>
                                        <td class="px-3 py-4">
                                            {request.from}
                                        </td>
                                        <td class="px-3 py-4">
                                            {request.to}
                                        </td>
                                        <td class="px-3 py-4">
                                            {request.status}
                                        </td>

                                        <td class="px-3 py-4">
                                            {request.applied_by_fullName}
                                        </td>
                                        <td class="px-3 py-4">
                                            {request.applied_by_user_department}
                                        </td>

                                        {request.status == "PENDING" && (
                                            (userContext.currentUser.permissions.includes("ALLOWED_TO_APPROVE_OR_REJECT_LEAVE_REQUESTS") || userContext.currentUser.permissions.includes("ALLOWED_TO_GIVE_PERMISSIONS_TO_OTHERS")) && (
                                                <td class="pr-0 px-3 py-4 flex gap-3">

                                                    <button aria-label="Edit Daniel Wong" onClick={() => { HandleApproveRequest(request) }}
                                                        class="text-sm text-blue-700 dark:text-blue-500 cursor-pointer hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">Approve</button>
                                                    <button onClick={() => HandleRejectRequest(request)} aria-label="Delete Daniel Wong"
                                                        class="text-sm text-red-700 dark:text-red-500 cursor-pointer hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded">Reject</button>

                                                </td>
                                            )
                                        )}
                                    </tr>
                                )
                            })}


                        </tbody>

                    </table>
               
        </div>
    )
}

export default ViewAllLeaveRequests;