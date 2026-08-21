import { useContext, useState } from "react";
import { UserContext } from "./context/UserContext";

const UpdateOptionsModal = ({ selectedEmployeeToUpdate, isOpen, setIsOpen, setOpenUpdateEmployeeModal, setOpenUpdateSalaryOption, setIsAssignNewPermissionsModalOpen }) => {

  const userContext = useContext(UserContext);

  return isOpen && (
    <>
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 transition-opacity"
      >
        {/* Modal Card */}
        <div
          onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside
          className="w-full max-w-md bg-white rounded-xl shadow-2xl p-6 transform transition-all"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="text-xl font-semibold text-gray-800">
              Select Action
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600 text-2xl font-bold leading-none p-1 transition-colors"
              aria-label="Close"
            >
              &times;
            </button>
          </div>

          {/* Content */}
          <p className="mt-3 text-sm text-gray-500">
            Please select which action you would like to take for this user.
          </p>

          {/* Options */}
          <div className="mt-5 space-y-3">
            {(userContext.currentUser.permissions.includes("ALLOWED_TO_UPDATE_ALL_USERS_PROFILES") || userContext.currentUser.permissions.includes("ALLOWED_TO_GIVE_PERMISSIONS_TO_OTHERS")) && (
              <button
                onClick={() => { setOpenUpdateEmployeeModal(true); setIsOpen(false) }}
                className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg text-left text-gray-700 hover:text-blue-700 font-medium transition-all"
              >
                <span className="text-lg">👤</span>
                <span>Update Profile</span>
              </button>
            )}
            {(userContext.currentUser.permissions.includes("ALLOWED_TO_UPDATE_SALARY") || userContext.currentUser.permissions.includes("ALLOWED_TO_GIVE_PERMISSIONS_TO_OTHERS")) && (
              <button
                onClick={() => { setOpenUpdateSalaryOption(true); setIsOpen(false) }}
                className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-lg text-left text-gray-700 hover:text-emerald-700 font-medium transition-all"
              >
                <span className="text-lg">💰</span>
                <span>Update Salary</span>
              </button>
            )}
            {userContext.currentUser.permissions.includes("ALLOWED_TO_GIVE_PERMISSIONS_TO_OTHERS") && (
              <button
                onClick={() => { setIsAssignNewPermissionsModalOpen(true); setIsOpen(false) }}
                className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-lg text-left text-gray-700 hover:text-emerald-700 font-medium transition-all"
              >
                <span>Give Permissions</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default UpdateOptionsModal;