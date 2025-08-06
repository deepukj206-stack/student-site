// Show login
function showLogin() {
  document.getElementById("splash").style.display = "none";
  document.getElementById("login-section").style.display = "flex";
}

// Login
function login() {
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();
  let msg = document.getElementById("login-message");

  if (username === "student" && password === "1234") {
    document.getElementById("login-section").style.display = "none";
    document.getElementById("main-content").style.display = "flex";
    document.getElementById("student-name").innerText = `Welcome, ${username}`;
    loadInsights();
    loadCharts();
  } else {
    msg.innerText = "Invalid username or password!";
  }
}

// Logout
function logout() {
  document.getElementById("main-content").style.display = "none";
  document.getElementById("splash").style.display = "flex";
}

// Section switcher
function showSection(id) {
  document.querySelectorAll(".card").forEach(sec => sec.style.display = "none");
  document.getElementById(id).style.display = "block";
}

// Submit Check-in
function submitCheckin() {
  let mood = document.getElementById("mood").value;
  let sleep = parseFloat(document.getElementById("sleep").value);
  let activity = parseInt(document.getElementById("activity").value);
  let height = parseFloat(document.getElementById("height").value);
  let weight = parseFloat(document.getElementById("weight").value);
  let stress = parseInt(document.getElementById("stress").value);
  let notes = document.getElementById("notes").value;

  if (!mood || isNaN(sleep) || isNaN(activity) || isNaN(height) || isNaN(weight)) {
    alert("Please fill all required fields!");
    return;
  }

  let bmi = (weight / ((height / 100) ** 2)).toFixed(1);
  let checkins = JSON.parse(localStorage.getItem("checkins")) || [];
  checkins.push({ date: new Date().toLocaleDateString(), mood, sleep, activity, bmi, stress, notes });
  localStorage.setItem("checkins", JSON.stringify(checkins));

  document.querySelectorAll("#checkin input, #checkin textarea").forEach(el => el.value = "");
  loadInsights();
  loadCharts();
  alert("Check-in saved!");
}

// Load Insights
function loadInsights() {
  let checkins = JSON.parse(localStorage.getItem("checkins")) || [];
  let insightList = document.getElementById("insight-list");
  insightList.innerHTML = "";

  if (checkins.length === 0) {
    insightList.innerHTML = "<li>No check-ins yet.</li>";
    return;
  }

  let avgSleep = (checkins.reduce((sum, c) => sum + c.sleep, 0) / checkins.length).toFixed(1);
  let avgActivity = (checkins.reduce((sum, c) => sum + c.activity, 0) / checkins.length).toFixed(1);
  let avgBMI = (checkins.reduce((sum, c) => sum + parseFloat(c.bmi), 0) / checkins.length).toFixed(1);

  insightList.innerHTML += `<li>Latest mood: ${checkins[checkins.length - 1].mood}</li>`;
  insightList.innerHTML += `<li>Average sleep: ${avgSleep} hrs/day</li>`;
  insightList.innerHTML += `<li>Average activity: ${avgActivity} mins/day</li>`;
  insightList.innerHTML += `<li>Average BMI: ${avgBMI}</li>`;
}

// Charts
function loadCharts() {
  let checkins = JSON.parse(localStorage.getItem("checkins")) || [];
  let dates = checkins.map(c => c.date);
  let sleepData = checkins.map(c => c.sleep);
  let activityData = checkins.map(c => c.activity);

  new Chart(document.getElementById("sleepChart"), {
    type: 'line',
    data: {
      labels: dates,
      datasets: [{ label: 'Sleep Hours', data: sleepData, borderColor: 'blue', fill: true, backgroundColor: 'rgba(0,0,255,0.1)' }]
    }
  });

  new Chart(document.getElementById("activityChart"), {
    type: 'line',
    data: {
      labels: dates,
      datasets: [{ label: 'Activity Minutes', data: activityData, borderColor: 'green', fill: true, backgroundColor: 'rgba(0,255,0,0.1)' }]
    }
  });
}

// Chat
function sendMessage() {
  let input = document.getElementById("chat-input").value.trim();
  if (!input) return;

  let chatBox = document.getElementById("chat-box");
  let time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  chatBox.innerHTML += `<p class="chat-msg"><strong>You:</strong> ${input} <small>${time}</small></p>`;

  let response = "";
  if (input.toLowerCase().includes("stress")) {
    response = "Try meditation or deep breathing exercises.";
  } else if (input.toLowerCase().includes("sleep")) {
    response = "Maintain a consistent sleep schedule for better rest.";
  } else {
    response = "A counselor will get in touch with you soon.";
  }

  chatBox.innerHTML += `<p class="chat-msg chat-reply"><strong>Counselor:</strong> ${response} <small>${time}</small></p>`;
  document.getElementById("chat-input").value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Export CSV
function exportCSV() {
  let checkins = JSON.parse(localStorage.getItem("checkins")) || [];
  if (checkins.length === 0) {
    alert("No data to export");
    return;
  }
  let csv = "Date,Mood,Sleep,Activity,BMI,Stress,Notes\n";
  checkins.forEach(c => {
    csv += `${c.date},${c.mood},${c.sleep},${c.activity},${c.bmi},${c.stress},"${c.notes}"\n`;
  });
  let blob = new Blob([csv], { type: "text/csv" });
  let link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "checkins.csv";
  link.click();
}

// Submit help request
function submitHelp() {
  let msg = document.getElementById("help-message").value.trim();
  if (!msg) {
    alert("Please enter your issue.");
    return;
  }
  let helpRequests = JSON.parse(localStorage.getItem("helpRequests")) || [];
  helpRequests.push({ date: new Date().toLocaleString(), message: msg });
  localStorage.setItem("helpRequests", JSON.stringify(helpRequests));
  document.getElementById("help-message").value = "";
  alert("Your request has been submitted. Our support team will contact you soon.");
}
