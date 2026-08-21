import { toast } from "react-toastify";

const validateEmployee = (emp) => {
    console.log(emp);
    
    const today = new Date().toISOString().split('T')[0];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^(?:\+92|92|0)?3[0-9]{9}$|^(?:\+92|92|0)?[1-9][0-9]{8,9}$/;

    if (emp.first_name?.trim().length == 0) {
        console.log(emp);
        
        toast.error("First name is required.");
        return false;
    }
    if (emp.last_name?.trim().length == 0) {
        toast.error("Last name is required.");
        return false;
    }


    if (emp.email?.trim().length == 0) {
        toast.error("Email is required.");
        return false;
    } else if (!emailRegex.test(emp.email.trim())) {
        toast.error("Please enter a valid email address.");
        return false;
    }

    if(emp.phone == null || emp.phone.trim().length == 0){
        toast.error("Phone number is required");
        return false;
    } else if (!phoneRegex.test(emp.phone.trim())) {
        toast.error("Please enter a valid phone number.");
        return false;
    }

    if (emp.department == null || emp.department?.trim().length == 0) {
        toast.error("Department is required");
        return false;
    }
    
    if(emp.address == null || emp.address?.trim().length == 0){
        
        toast.error("Address is required");
        return false;
    }

    if(emp.dob == null) {
        toast.error("Date of birth is required to update the employee ");
        return false;
    } else if (emp.dob && emp.dob > today) {
        toast.error("Date of birth cannot be in the future.");
        return false;
    }
    return true;
}

export default validateEmployee;