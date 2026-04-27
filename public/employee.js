/* ---------------- EMPLOYEE DATA HANDLING ---------------- */

// Load employee data by employeeId
async function loadEmployeeProfile(employeeId) {
    try {
        const response = await fetch(`/api/employees/${employeeId}`);
        if (!response.ok) {
            throw new Error("Employee not found");
        }

        const employee = await response.json();
        displayEmployeeProfile(employee);
    } catch (err) {
        console.error("Error loading employee:", err);
    }
}

// Display employee details in UI
function displayEmployeeProfile(emp) {
    document.getElementById("empName").innerText = emp.name;
    document.getElementById("empRole").innerText = emp.role;
    document.getElementById("empID").innerText = emp.id;

    document.getElementById("empSalary").innerText = emp.salary.monthly;
    document.getElementById("empBonus").innerText = emp.salary.bonus;
    document.getElementById("empDeductions").innerText = emp.salary.deductions;

    document.getElementById("empLeavesTaken").innerText = emp.holidays.used;
    document.getElementById("empLeavesRemaining").innerText = emp.holidays.remaining;

    document.getElementById("empAttendanceDays").innerText = emp.attendance.daysPresent;
    document.getElementById("empLateCount").innerText = emp.attendance.lateCount;

    if (emp.photo) {
        document.getElementById("empPhoto").src = emp.photo;
    }
}

/* 
Call loadEmployeeProfile() automatically AFTER face recognition success.

Example:
recognizeFace().then(id => loadEmployeeProfile(id));
*/
