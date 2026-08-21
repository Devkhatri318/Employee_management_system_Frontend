import { useEffect, useRef, useState } from "react";

const ViewMyLeaveRequests = () => {

    const [myLeaveRequest, setMyLeaveRequests] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const [pageNumber, setpageNumber] = useState(1)
    const [hasMore, setHasMore] = useState(true);
    const [search, setSearch] = useState('');

    const tableRef = useRef();
    const timerRef = useRef();


    const GetMyLeaveRequests = () => {
        if (!hasMore) return;
        timerRef.current = setTimeout(async () => {
            // setIsLoading(true);
            const result = await fetch(`http://localhost:5024/request/my/all?pageSize=6&pageNumber=${pageNumber}&query=${search}`, {
                method: 'GET',
                credentials: 'include'
            });

            let Jsonresult = result.json();
            Jsonresult.then((response) => {
                if (response.status_code == 200) {
                    if (pageNumber == 1) setMyLeaveRequests([...response.data]);
                    else setMyLeaveRequests((prev) => [...prev, ...response.data]);
                    if (!response.data.length > 0) setHasMore(false);
                } else if (response.status_code == 403) {
                    toast.error("You don't have permission to perform this operation");
                } else {
                    toast.error("Something went wrong in fetching your leave requests");
                }
                console.log(response)
            }).catch((error) => {
                console.log(error);
            }).finally(() => {
                //  setIsLoading(false);
            });
        }, 500);
    }


    useEffect(() => {
        GetMyLeaveRequests();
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



    const handleChange = (e) => {
        setSearch(e.target.value);
        clearTimeout(timerRef.current);
        setpageNumber(1);
        setHasMore(true);
    }




    return (
        <div ref={tableRef} class="relative h-[400px] overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border-default">
            <>
                <h1 className="mb-2 text-xl font-bold">My Leave Requests</h1>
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

                        </tr>
                    </thead>
                    <tbody>
                        {myLeaveRequest.map((request, i) => {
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


                                </tr>
                            )
                        })}


                    </tbody>

                </table>
            </>

        </div>
    )
}

export default ViewMyLeaveRequests;