// =====================================
// SMART EMPLOYEE SHIFT SCHEDULER
// =====================================

// ADMIN LOGIN
const loginPage = document.getElementById("loginPage");
const appPage = document.getElementById("appPage");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";

// EMPLOYEE ELEMENTS
const employeeForm = document.getElementById("employeeForm");
const employeeName = document.getElementById("employeeName");
const employeeRole = document.getElementById("employeeRole");
const shiftDate = document.getElementById("shiftDate");
const shift = document.getElementById("shift");

const employeeList = document.getElementById("employeeList");
const editIndex = document.getElementById("editIndex");
const submitButton = document.getElementById("submitButton");
const cancelEditButton = document.getElementById("cancelEditButton");

const searchEmployee = document.getElementById("searchEmployee");
const filterShift = document.getElementById("filterShift");

// =====================================
// LOAD EMPLOYEE DATA
// =====================================

let employees = [];

try {
    employees = JSON.parse(
        localStorage.getItem("employees")
    ) || [];

    if (!Array.isArray(employees)) {
        employees = [];
    }
} catch (error) {
    employees = [];
}

// =====================================
// LOGIN FUNCTION
// =====================================

function showApplication() {
    loginPage.hidden = true;
    appPage.hidden = false;

    updateDashboard();
    displayEmployees();
}

if (sessionStorage.getItem("adminLoggedIn") === "yes") {
    showApplication();
}

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;

    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {
        sessionStorage.setItem("adminLoggedIn", "yes");

        loginMessage.textContent = "";

        showApplication();
    } else {
        loginMessage.textContent =
            "Invalid username or password!";
    }
});

// =====================================
// LOGOUT FUNCTION
// =====================================

document.getElementById("logoutButton")
    .addEventListener("click", function() {

        sessionStorage.removeItem("adminLoggedIn");

        appPage.hidden = true;
        loginPage.hidden = false;

        loginForm.reset();
        loginMessage.textContent = "";
    });

// =====================================
// SAVE EMPLOYEE DATA
// =====================================

function saveEmployees() {
    try {
        localStorage.setItem(
            "employees",
            JSON.stringify(employees)
        );
    } catch (error) {
        alert("Unable to save employee data.");
    }
}

// =====================================
// DASHBOARD
// =====================================

function updateDashboard() {

    document.getElementById("totalEmployees")
        .textContent = employees.length;

    document.getElementById("morningCount")
        .textContent = employees.filter(
            emp => emp.shift === "Morning"
        ).length;

    document.getElementById("afternoonCount")
        .textContent = employees.filter(
            emp => emp.shift === "Afternoon"
        ).length;

    document.getElementById("nightCount")
        .textContent = employees.filter(
            emp => emp.shift === "Night"
        ).length;
}

// =====================================
// DISPLAY EMPLOYEES
// =====================================

function displayEmployees() {

    employeeList.innerHTML = "";

    const searchText =
        searchEmployee.value.toLowerCase().trim();

    const selectedShift = filterShift.value;

    let visibleCount = 0;

    employees.forEach(function(emp, index) {

        const matchesSearch =
            emp.name.toLowerCase().includes(searchText) ||
            emp.role.toLowerCase().includes(searchText);

        const matchesShift =
            selectedShift === "All" ||
            emp.shift === selectedShift;

        if (!matchesSearch || !matchesShift) {
            return;
        }

        visibleCount++;

        const row = document.createElement("tr");

        // NAME
        const nameCell = document.createElement("td");
        nameCell.textContent = emp.name;

        // JOB ROLE
        const roleCell = document.createElement("td");
        roleCell.textContent = emp.role;

        // DATE
        const dateCell = document.createElement("td");
        dateCell.textContent = emp.date;

        // SHIFT
        const shiftCell = document.createElement("td");
        shiftCell.textContent = emp.shift;

        // ACTIONS
        const actionCell = document.createElement("td");

        // EDIT BUTTON
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.type = "button";

        editButton.addEventListener("click", function() {

            employeeName.value = emp.name;
            employeeRole.value = emp.role;
            shiftDate.value = emp.date;
            shift.value = emp.shift;

            editIndex.value = index;

            submitButton.textContent = "Update Employee";
            cancelEditButton.hidden = false;

            employeeForm.scrollIntoView({
                behavior: "smooth"
            });
        });

        // DELETE BUTTON
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", function() {

            if (
                confirm("Do you want to delete this employee?")
            ) {
                employees.splice(index, 1);

                saveEmployees();
                updateDashboard();
                displayEmployees();

                resetForm();
            }
        });

        // ADD BUTTONS
        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        // ADD CELLS
        row.appendChild(nameCell);
        row.appendChild(roleCell);
        row.appendChild(dateCell);
        row.appendChild(shiftCell);
        row.appendChild(actionCell);

        employeeList.appendChild(row);
    });

    // EMPTY MESSAGE
    document.getElementById("emptyMessage").hidden =
        visibleCount !== 0;

    // RECORD COUNT
    document.getElementById("recordCount").textContent =
        visibleCount + " of " + employees.length + " records";
}

// =====================================
// ADD AND UPDATE EMPLOYEE
// =====================================

employeeForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const employee = {

        name: employeeName.value.trim(),

        role: employeeRole.value.trim(),

        date: shiftDate.value,

        shift: shift.value
    };

    if (
        !employee.name ||
        !employee.role ||
        !employee.date ||
        !employee.shift
    ) {
        alert("Please enter all employee details.");
        return;
    }

    const index = Number(editIndex.value);

    if (index === -1) {

        // ADD NEW EMPLOYEE
        employees.push(employee);

        alert("Employee added successfully!");

    } else if (index >= 0 && index < employees.length) {

        // UPDATE EMPLOYEE
        employees[index] = employee;

        alert("Employee updated successfully!");

    } else {
        alert("Employee record not found.");
        resetForm();
        return;
    }

    saveEmployees();

    updateDashboard();

    displayEmployees();

    resetForm();
});

// =====================================
// RESET FORM
// =====================================

function resetForm() {

    employeeForm.reset();

    editIndex.value = "-1";

    submitButton.textContent = "Add Employee";

    cancelEditButton.hidden = true;
}

// CANCEL EDIT
cancelEditButton.addEventListener("click", resetForm);

// =====================================
// SEARCH EMPLOYEE
// =====================================

searchEmployee.addEventListener(
    "input",
    displayEmployees
);

// =====================================
// FILTER EMPLOYEE SHIFT
// =====================================

filterShift.addEventListener(
    "change",
    displayEmployees
);

// =====================================
// EXPORT EMPLOYEE DATA TO CSV
// =====================================

document.getElementById("exportButton")
    .addEventListener("click", function() {

        const headers = [
            "Employee Name",
            "Job Role",
            "Date",
            "Shift"
        ];

        const rows = employees.map(emp => [
            emp.name,
            emp.role,
            emp.date,
            emp.shift
        ]);

        function escapeCSV(value) {
            return '"' +
                String(value ?? "").replace(/"/g, '""') +
                '"';
        }

        const csvContent = [
            headers,
            ...rows
        ].map(row =>
            row.map(escapeCSV).join(",")
        ).join("\r\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "employee-shift-schedule.csv";

        document.body.appendChild(link);

        link.click();

        link.remove();

        URL.revokeObjectURL(url);
    });

// =====================================
// INITIALIZE APPLICATION
// =====================================

updateDashboard();
displayEmployees();