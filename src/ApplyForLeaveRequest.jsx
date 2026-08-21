import { useState } from "react";
import ViewMyLeaveRequests from "./ViewMyLeaveRequests";
import { toast } from "react-toastify";

const ApplyForLeaveRequest = () => {
    const [formData, setFormData] = useState({
        from : null,
        to: null,
        reason : ''
    });

    const [Loading, setIsLoading] = useState(false);

    const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };


    const handleSubmit = (e) => {
    e.preventDefault();

    if(formData.from == null || formData.to == null || formData.reason.trim().length == 0){
        toast.error("Something went in submitting leave request! Make sure all fields are filled");
        return;
      }


    const todayDate = new Date();
    todayDate.setHours(0, 0, 0, 0);

    const selectedFromDate = new Date(formData.from);
    const selectedToDate = new Date(formData.to);

    // 1. Check if 'From' date is in the past
    if (selectedFromDate < todayDate) {
      toast.error('"From Date" cannot be in the past.');
      return;
    }

    // 2. Check if 'To' date is before 'From' date
    if (selectedToDate < selectedFromDate) {
      toast.error('"To Date" cannot be earlier than "From Date".');
      return;
    }


    setIsLoading(true);
    fetch('http://localhost:5024/request/', {
       method: 'POST',
       credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        reason: formData.reason,
        from: formData.from, 
        to: formData.to
      }),
    })
      .then((response) => {
        
        return response.json();
      })
      .then((data) => {
        console.log(data);
        if(data.status_code == 201){
        toast.success('Leave request submitted successfully!');
        setFormData({
            reason : '',
            to:'',
            from:''
        })
        }
        else if (data.status_code == 403) toast.error('You do not have permission to apply for leave request');
        else toast.error('Something went wrong internally. Try again later');
      })
      .catch((error) => {
        console.error('Error:', error);
        toast.error('Error submitting leave request.');
      }).finally(()=>{
        setIsLoading(false);
      })
  };



  return (
    <>
    <div className=" inset-0 flex items-center justify-center p-4">
      
      {/* Modal Container */}
      <div className="w-full max-w-lg rounded-2xl bg-white border p-6 shadow-xl">
        
        {/* Modal Header */}
        <div className="mb-6 border-b border-gray-100 pb-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Apply for Leave
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Fill out the details below to submit your leave request for approval.
          </p>
        </div>

        {/* Leave Request Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Date Inputs Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* From Date (DateOnly) */}
            <div>
              <label htmlFor="from" className="block text-sm font-medium text-gray-700">
                From Date
              </label>
              <input
                type="date"
                id="from"
                name="from"
                required
                value={formData.from}
                onChange={handleChange}
                className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* To Date (DateOnly) */}
            <div>
              <label htmlFor="to" className="block text-sm font-medium text-gray-700">
                To Date
              </label>
              <input
                type="date"
                id="to"
                name="to"
                required
                value={formData.to}
                onChange={handleChange}
                className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reason" className="block text-sm font-medium text-gray-700">
              Reason for Leave
            </label>
            <textarea
              id="reason"
              name="reason"
              rows="3"
              required
              placeholder="Provide a brief explanation..."
              value={formData.reason}
              maxLength={400}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            ></textarea>
          </div>

          {/* Modal Action Buttons */}
          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            
            {!Loading ? (
            <button
             onClick={(e) => handleSubmit(e)}
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 sm:w-auto"
            >
              Submit Request
            </button>
            ): <button
              type="submit"
              disabled
              className="w-full rounded-lg bg-blue-400 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-400 sm:w-auto"
            >
              Loading...
            </button>}
          </div>

        </form>
      </div>
    </div>
    </>
  )
}


export default ApplyForLeaveRequest;