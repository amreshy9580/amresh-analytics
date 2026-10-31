
/* =====================================================
   EDUANALYTICS
   STUDENT PERFORMANCE ANALYTICS PLATFORM

   Features:
   1. Email Authentication
   2. n8n API Integration
   3. Session Token Validation
   4. KPI Calculation
   5. Chart Visualization
   6. Student Search
   7. Logout
===================================================== */


/* =====================================================
   1. API CONFIGURATION
===================================================== */

const ACCESS_API_URL =
  "https://autotechz.app.n8n.cloud/webhook/student-dashboard-access";

const DATA_API_URL =
  "https://autotechz.app.n8n.cloud/webhook/student-dashboard-data";


/* =====================================================
   2. GLOBAL VARIABLES
===================================================== */

let students = [];

let subjectChart = null;
let gradeChart = null;


/* =====================================================
   3. SESSION TOKEN MANAGEMENT
===================================================== */

// Read token from email link or sessionStorage
function getSessionToken() {

  const params = new URLSearchParams(
    window.location.hash.slice(1)
  );

  const tokenFromUrl = params.get("t");

  // Token must be exactly 64 hexadecimal characters
  if (tokenFromUrl) {

    if (!/^[a-f0-9]{64}$/i.test(tokenFromUrl)) {
      return null;
    }

    sessionStorage.setItem(
      "dashboard_token",
      tokenFromUrl
    );

    // Remove token from browser address bar
    history.replaceState(
      null,
      document.title,
      window.location.pathname + window.location.search
    );

    return tokenFromUrl;
  }

  const savedToken = sessionStorage.getItem(
    "dashboard_token"
  );

  if (!savedToken) {
    return null;
  }

  if (!/^[a-f0-9]{64}$/i.test(savedToken)) {
    sessionStorage.removeItem("dashboard_token");
    return null;
  }

  return savedToken;
}


// Clear browser session token
function clearSession() {

  sessionStorage.removeItem("dashboard_token");

  history.replaceState(
    null,
    document.title,
    window.location.pathname + window.location.search
  );
}


/* =====================================================
   4. LOGIN SCREEN MANAGEMENT
===================================================== */

// Show login screen
function showLogin() {

  document.getElementById("loginScreen").hidden = false;

  document.getElementById("dashboardContainer").hidden = true;
}


// Show dashboard
function showDashboard(email) {

  document.getElementById("loginScreen").hidden = true;

  document.getElementById("dashboardContainer").hidden = false;

  document.getElementById("loggedInUser").textContent =
    email || "Authorized User";
}


/* =====================================================
   5. LOGIN FORM
===================================================== */

function setupLoginForm() {

  const form = document.getElementById("loginForm");

  const button = document.getElementById("loginButton");

  const message = document.getElementById("loginMessage");

  form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const email = document
      .getElementById("loginEmail")
      .value
      .trim()
      .toLowerCase();

    if (!email) {
      message.textContent = "Please enter your email address.";
      return;
    }

    button.disabled = true;

    button.textContent = "Sending...";

    message.textContent = "";

    try {

      const response = await fetch(ACCESS_API_URL, {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          email: email
        })

      });

      if (!response.ok) {
        throw new Error("LOGIN_REQUEST_FAILED");
      }

      message.textContent =
        "If this address is authorized, a sign-in link has been emailed to it. The link is valid for 8 hours.";

    } catch (error) {

      console.error("Login error:", error);

      message.textContent =
        "Unable to process your request right now. Please try again later.";

    } finally {

      button.disabled = false;

      button.textContent = "Send Login Link";

    }

  });

}


/* =====================================================
   6. FETCH REAL STUDENT DATA
===================================================== */

async function loadRealData(token) {

  const response = await fetch(DATA_API_URL, {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      t: token
    })

  });


  // Invalid or expired session
  if (response.status === 401) {

    clearSession();

    throw new Error("SESSION_EXPIRED");

  }


  // Other server errors
  if (!response.ok) {

    throw new Error(
      "API_ERROR_" + response.status
    );

  }


  const payload = await response.json();


  // Validate API response
  if (
    !payload.ok ||
    !Array.isArray(payload.rows) ||
    !payload.meta
  ) {

    throw new Error("INVALID_API_RESPONSE");

  }


  return {

    students: mapApiRows(payload.rows),

    meta: payload.meta

  };

}


/* =====================================================
   7. MAP API ROWS INTO OBJECTS
===================================================== */

function mapApiRows(rows) {

  return rows.map(row => ({

    roll_no: row[0],

    name: row[1],

    school: row[2],

    math: Number(row[3]),

    physics: Number(row[4]),

    chemistry: Number(row[5]),

    grade: row[6]

  }));

}


/* =====================================================
   8. KPI CALCULATIONS
===================================================== */

// Current provisional calculation:
// Pass = student average >= 40
// At Risk = student average < 40
// Confirm these definitions against the Analytics workflow.

function calculateKPIs(data) {

  const total = data.length;

  if (total === 0) {

    return {

      total: 0,

      average: 0,

      passRate: 0,

      atRisk: 0

    };

  }


  const studentAverages = data.map(student => {

    return (

      student.math +
      student.physics +
      student.chemistry

    ) / 3;

  });


  const overallAverage =

    studentAverages.reduce(
      (sum, score) => sum + score,
      0
    ) / total;


  const passed = studentAverages.filter(
    score => score >= 40
  ).length;


  const atRisk = studentAverages.filter(
    score => score < 40
  ).length;


  return {

    total: total,

    average: overallAverage,

    passRate: (passed / total) * 100,

    atRisk: atRisk

  };

}


/* =====================================================
   9. DISPLAY KPI CARDS
===================================================== */

function displayKPIs(data) {

  const kpis = calculateKPIs(data);


  document.getElementById("totalStudents").textContent =

    kpis.total.toLocaleString("en-IN");


  document.getElementById("averageScore").textContent =

    kpis.average.toFixed(2) + "%";


  document.getElementById("passRate").textContent =

    kpis.passRate.toFixed(2) + "%";


  document.getElementById("atRiskStudents").textContent =

    kpis.atRisk.toLocaleString("en-IN");

}


/* =====================================================
   10. SUBJECT-WISE AVERAGES
===================================================== */

function calculateSubjectAverages(data) {

  const subjects = [
    "math",
    "physics",
    "chemistry"
  ];


  return subjects.map(subject => {

    const total = data.reduce(

      (sum, student) => sum + student[subject],

      0

    );


    return data.length
      ? total / data.length
      : 0;

  });

}


/* =====================================================
   11. GRADE DISTRIBUTION
===================================================== */

function calculateGradeDistribution(data) {

  return data.reduce((distribution, student) => {

    const grade = student.grade || "Unknown";

    distribution[grade] =
      (distribution[grade] || 0) + 1;

    return distribution;

  }, {});

}


/* =====================================================
   12. CHART VISUALIZATION
===================================================== */

function displayCharts(data) {

  const subjectAverages =
    calculateSubjectAverages(data);


  const gradeDistribution =
    calculateGradeDistribution(data);


  const subjectCanvas =
    document.getElementById("subjectChart");


  const gradeCanvas =
    document.getElementById("gradeChart");


  if (typeof Chart === "undefined") {

    throw new Error("CHART_JS_NOT_LOADED");

  }


  // Destroy previous charts
  if (subjectChart) {
    subjectChart.destroy();
  }

  if (gradeChart) {
    gradeChart.destroy();
  }


  // Subject Performance Chart
  subjectChart = new Chart(subjectCanvas, {

    type: "bar",

    data: {

      labels: [
        "Mathematics",
        "Physics",
        "Chemistry"
      ],

      datasets: [{

        label: "Average Marks",

        data: subjectAverages

      }]

    },

    options: {

      responsive: true,

      scales: {

        y: {

          beginAtZero: true,

          max: 100

        }

      }

    }

  });


  // Grade Distribution Chart
  gradeChart = new Chart(gradeCanvas, {

    type: "doughnut",

    data: {

      labels: Object.keys(gradeDistribution),

      datasets: [{

        data: Object.values(gradeDistribution)

      }]

    },

    options: {

      responsive: true

    }

  });

}


/* =====================================================
   13. STUDENT TABLE
===================================================== */

function displayStudents(data) {

  const tableBody =
    document.getElementById("studentTableBody");


  tableBody.innerHTML = "";


  if (data.length === 0) {

    const row = document.createElement("tr");

    const cell = document.createElement("td");

    cell.colSpan = 8;

    cell.textContent = "No student records found.";

    row.appendChild(cell);

    tableBody.appendChild(row);

    return;

  }


  data.forEach(student => {

    const average = (

      student.math +
      student.physics +
      student.chemistry

    ) / 3;


    const row = document.createElement("tr");


    const values = [

      student.roll_no,

      student.name,

      student.school,

      student.math,

      student.physics,

      student.chemistry,

      student.grade,

      average.toFixed(2) + "%"

    ];


    values.forEach(value => {

      const cell = document.createElement("td");

      cell.textContent = value ?? "";

      row.appendChild(cell);

    });


    tableBody.appendChild(row);

  });

}


/* =====================================================
   14. STUDENT SEARCH
===================================================== */

function setupSearch() {

  const searchInput =
    document.getElementById("studentSearch");


  searchInput.addEventListener("input", function () {

    const query = this.value
      .toLowerCase()
      .trim();


    const filteredStudents = students.filter(student => {

      return (

        String(student.name)
          .toLowerCase()
          .includes(query)

        ||

        String(student.roll_no)
          .toLowerCase()
          .includes(query)

      );

    });


    displayStudents(filteredStudents);

  });

}


/* =====================================================
   15. INITIALIZE DASHBOARD
===================================================== */

function initializeDashboard(data) {

  students = data;

  displayKPIs(students);

  displayCharts(students);

  displayStudents(students);

}


/* =====================================================
   16. AUTHENTICATION & APPLICATION START
===================================================== */

async function startDashboard() {

  const token = getSessionToken();


  // No token: show login
  if (!token) {

    showLogin();

    console.info("Login required.");

    return;

  }


  try {

    // Validate token through n8n
    const result = await loadRealData(token);


    if (!result.students.length) {

      throw new Error("NO_STUDENT_DATA");

    }


    // Initialize dashboard with real data
    initializeDashboard(result.students);


    // Show dashboard after successful validation
    showDashboard(result.meta.email);


    console.info(
      "Live dashboard loaded successfully."
    );


    console.info(
      "Data quality:",
      result.meta.quality
    );


  } catch (error) {

    console.error(
      "Dashboard loading failed:",
      error
    );


    showLogin();


    const message =
      document.getElementById("loginMessage");


    if (error.message === "SESSION_EXPIRED") {

      message.textContent =
        "Your session has expired. Please request a new login link.";

    } else {

      message.textContent =
        "Unable to load dashboard data. Please try again later.";

    }

  }

}


/* =====================================================
   17. LOGOUT
===================================================== */

function setupLogout() {

  const logoutButton =
    document.getElementById("logoutButton");


  logoutButton.addEventListener("click", function () {

    // Remove local session token
    clearSession();


    // Clear dashboard data from memory
    students = [];


    // Destroy charts
    if (subjectChart) {

      subjectChart.destroy();

      subjectChart = null;

    }

    if (gradeChart) {

      gradeChart.destroy();

      gradeChart = null;

    }


    // Reset search
    document.getElementById("studentSearch").value = "";


    // Clear visible student records
    document.getElementById("studentTableBody").innerHTML = "";


    // Show login screen
    showLogin();


    document.getElementById("loginMessage").textContent =
      "You have been logged out.";

  });

}


/* =====================================================
   18. APPLICATION INITIALIZATION
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

  setupLoginForm();

  setupSearch();

  setupLogout();

  startDashboard();

});


