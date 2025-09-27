const readline = require("readline");

// Store employees in an array
let employees = [];

// Setup readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Show menu options
function showMenu() {
  console.log("\n=== Employee Management System ===");
  console.log("1. Add Employee");
  console.log("2. List Employees");
  console.log("3. Remove Employee");
  console.log("4. Exit");
  rl.question("Choose an option (1-4): ", handleMenu);
}

// Handle user choice
function handleMenu(option) {
  switch (option) {
    case "1":
      addEmployee();
      break;
    case "2":
      listEmployees();
      break;
    case "3":
      removeEmployee();
      break;
    case "4":
      console.log("Exiting... Goodbye!");
      rl.close();
      break;
    default:
      console.log("Invalid option. Try again.");
      showMenu();
  }
}

// Add employee
function addEmployee() {
  rl.question("Enter Employee ID: ", (id) => {
    rl.question("Enter Employee Name: ", (name) => {
      // Check if ID already exists
      if (employees.find(emp => emp.id === id)) {
        console.log("❌ Employee with this ID already exists.");
      } else {
        employees.push({ id, name });
        console.log(`✅ Employee Added: ${name} (ID: ${id})`);
      }
      showMenu();
    });
  });
}

// List employees
function listEmployees() {
  if (employees.length === 0) {
    console.log("No employees found.");
  } else {
    console.log("\n--- Employee List ---");
    employees.forEach((emp, index) => {
      console.log(`${index + 1}. ID: ${emp.id}, Name: ${emp.name}`);
    });
  }
  showMenu();
}

// Remove employee by ID
function removeEmployee() {
  rl.question("Enter Employee ID to remove: ", (id) => {
    const index = employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
      const removed = employees.splice(index, 1);
      console.log(`🗑️ Removed Employee: ${removed[0].name} (ID: ${removed[0].id})`);
    } else {
      console.log("❌ Employee not found.");
    }
    showMenu();
  });
}

// Start program
showMenu();
