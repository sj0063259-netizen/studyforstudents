/* ===========================
   Study Flow Planner Script
   =========================== */

// ---------- Data Hierarchy ----------
const subjects = {
  "Electrical": ["Basic Electrical", "Circuit Systems", "Power Electronics", "Machines"],
  "CS": ["Data Structures", "Operating Systems", "Networks", "AI"],
  "ECE": ["Basic Electronics", "Digital Systems", "Communication", "VLSI"]
};

const topics = {
  "Basic Electrical": ["Zener Diode", "Semiconductor", "Multiplexer", "Decoder"],
  "Circuit Systems": ["KVL", "KCL", "Thevenin", "Norton"],
  "Data Structures": ["Arrays", "Linked List", "Trees", "Graphs"],
  "Operating Systems": ["Processes", "Threads", "Scheduling", "Deadlocks"],
  "Basic Electronics": ["Zener Diode", "Semiconductor", "Multiplexer", "Decoder"]
};

// ---------- Topic Details ----------
const topicDetails = {
  "Zener Diode": {
    shortNote: "A Zener diode allows current to flow in reverse when voltage exceeds breakdown voltage.",
    operation: "Operates in reverse bias beyond breakdown voltage, used for voltage regulation.",
    reference: "Reference Book: Electronic Devices by Boylestad"
  },
  "Semiconductor": {
    shortNote: "Semiconductors have conductivity between conductors and insulators.",
    operation: "Used in diodes, transistors, ICs; conductivity controlled by doping.",
    reference: "Reference Book: Semiconductor Physics by S.M. Sze"
  },
  "Multiplexer": {
    shortNote: "Multiplexer selects one input from many and forwards it.",
    operation: "Operates as data selector, controlled by select lines.",
    reference: "Reference Book: Digital Design by Morris Mano"
  },
  "Decoder": {
    shortNote: "Decoder converts binary input into a specific output line.",
    operation: "Used in memory addressing and digital circuits.",
    reference: "Reference Book: Digital Logic by Floyd"
  },
  "KVL": {
    shortNote: "Kirchhoff’s Voltage Law states sum of voltages in a loop = 0.",
    operation: "Used in circuit analysis.",
    reference: "Reference Book: Electrical Circuit Analysis by Hayt"
  },
  "KCL": {
    shortNote: "Kirchhoff’s Current Law states sum of currents at a node = 0.",
    operation: "Used in current distribution analysis.",
    reference: "Reference Book: Fundamentals of Electric Circuits by Alexander"
  },
  "Thevenin": {
    shortNote: "Thevenin’s theorem simplifies circuits into a voltage source and resistance.",
    operation: "Used for circuit simplification.",
    reference: "Reference Book: Network Analysis by Van Valkenburg"
  },
  "Norton": {
    shortNote: "Norton’s theorem simplifies circuits into a current source and resistance.",
    operation: "Used for circuit simplification.",
    reference: "Reference Book: Network Analysis by Van Valkenburg"
  }
};

// ---------- Load Subjects ----------
function loadSubjects() {
  let course = document.getElementById("course").value;
  let subjectSelect = document.getElementById("subject");
  subjectSelect.innerHTML = "";
  if (subjects[course]) {
    subjects[course].forEach(sub => {
      let opt = document.createElement("option");
      opt.value = sub;
      opt.textContent = sub;
      subjectSelect.appendChild(opt);
    });
  }
}
// ---------- Save Planner ----------
function savePlanner() {
  let photoFile = document.getElementById("photoUpload").files[0];
  let photoName = photoFile ? photoFile.name : "";

  let plan = {
    course: document.getElementById("course").value,
    subject: document.getElementById("subject").value,
    topic: document.getElementById("topic").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    notes: document.getElementById("notes").value,
    photo: photoName
  };

  let plans = JSON.parse(localStorage.getItem("plans")) || [];
  plans.push(plan);
  localStorage.setItem("plans", JSON.stringify(plans));

  // Also save notebook image into uploads
  if (photoFile) {
    let photos = JSON.parse(localStorage.getItem("photos")) || [];
    photos.push({ name: photoFile.name, url: URL.createObjectURL(photoFile) });
    localStorage.setItem("photos", JSON.stringify(photos));
    renderPhotos(photos);
  }

  alert("✅ Plan saved!");
  renderPlans(plans);
  addReminder(plan);
}

// ---------- Save Uploads ----------
function saveUploads() {
  let files = document.getElementById("fileUpload").files;
  let fileEntries = JSON.parse(localStorage.getItem("files")) || [];

  for (let f of files) {
    fileEntries.push({ name: f.name, url: URL.createObjectURL(f) });
  }

  localStorage.setItem("files", JSON.stringify(fileEntries));
  renderFiles(fileEntries);
  alert("✅ Uploads saved!");
}

// ---------- Render Files ----------
function renderFiles(files) {
  let list = document.getElementById("fileList");
  list.innerHTML = "";
  files.forEach(f => {
    let li = document.createElement("li");
    li.textContent = f.name;
    let btn = document.createElement("button");
    btn.textContent = "View";
    btn.onclick = () => window.open(f.url, "_blank");
    li.appendChild(btn);
    list.appendChild(li);
  });
}

// ---------- Render Photos ----------
function renderPhotos(photos) {
  let list = document.getElementById("photoList");
  list.innerHTML = "";
  photos.forEach(p => {
    let li = document.createElement("li");
    li.textContent = p.name;
    let btn = document.createElement("button");
    btn.textContent = "View";
    btn.onclick = () => window.open(p.url, "_blank");
    li.appendChild(btn);
    list.appendChild(li);
  });
}

// ---------- Load Data on Refresh ----------
window.onload = function() {
  let plans = JSON.parse(localStorage.getItem("plans")) || [];
  renderPlans(plans);

  let files = JSON.parse(localStorage.getItem("files")) || [];
  renderFiles(files);

  let photos = JSON.parse(localStorage.getItem("photos")) || [];
  renderPhotos(photos);

  let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
  renderReminders(reminders);

  checkReminders();
};

// ---------- Load Topics ----------
function loadTopics() {
  let subject = document.getElementById("subject").value;
  let topicSelect = document.getElementById("topic");
  topicSelect.innerHTML = "";
  if (topics[subject]) {
    topics[subject].forEach(top => {
      let opt = document.createElement("option");
      opt.value = top;
      opt.textContent = top;
      topicSelect.appendChild(opt);
    });
  }
}
function toggleMenu() {
  document.querySelector("nav ul.menu").classList.toggle("show");
}

// ---------- Show Topic Details ----------
function showTopicDetails() {
  let topic = document.getElementById("topic").value;
  let detailsBox = document.getElementById("topicDetails");
  detailsBox.innerHTML = "";
  if (topicDetails[topic]) {
    let info = topicDetails[topic];
    detailsBox.innerHTML = `
      <h3>${topic}</h3>
      <p><strong>Short Note:</strong> ${info.shortNote}</p>
      <p><strong>Operation:</strong> ${info.operation}</p>
      <p><strong>Reference:</strong> ${info.reference}</p>
    `;
  }
}

// ---------- Save Planner ----------
function savePlanner() {
  let plan = {
    course: document.getElementById("course").value,
    subject: document.getElementById("subject").value,
    topic: document.getElementById("topic").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    notes: document.getElementById("notes").value,
    photo: document.getElementById("photoUpload").files[0]?.name || ""
  };
  let plans = JSON.parse(localStorage.getItem("plans")) || [];
  plans.push(plan);
  localStorage.setItem("plans", JSON.stringify(plans));
  alert("✅ Plan saved!");
  renderPlans(plans);
  addReminder(plan);
}

// ---------- Save Uploads ----------
function saveUploads() {
  let files = document.getElementById("fileUpload").files;
  let fileNames = JSON.parse(localStorage.getItem("files")) || [];
  for (let f of files) fileNames.push(f.name);
  localStorage.setItem("files", JSON.stringify(fileNames));
  renderFiles(fileNames);
  alert("✅ Uploads saved!");
}

// ---------- Render Plans ----------
function renderPlans(plans) {
  let saved = document.getElementById("savedPlans");
  saved.innerHTML = "";
  plans.forEach(p => {
    let div = document.createElement("div");
    div.innerHTML = `<strong>${p.course} - ${p.subject} - ${p.topic}</strong><br>
                     Date: ${p.date} ${p.time}<br>
                     Notes: ${p.notes}<br>
                     Notebook Image: ${p.photo}<hr>`;
    saved.appendChild(div);
  });
}

// ---------- Render Files ----------
function renderFiles(files) {
  let list = document.getElementById("fileList");
  list.innerHTML = "";
  files.forEach(f => {
    let li = document.createElement("li");
    li.textContent = f;
    let btn = document.createElement("button");
    btn.textContent = "View";
    btn.onclick = () => alert("📂 Opening file: " + f);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

// ---------- Reminders ----------
function addReminder(plan) {
  let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
  reminders.push({
    topic: plan.topic,
    date: plan.date,
    time: plan.time,
    completed: false
  });
  localStorage.setItem("reminders", JSON.stringify(reminders));
  renderReminders(reminders);
}

function renderReminders(reminders) {
  let list = document.getElementById("reminderList");
  list.innerHTML = "";
  reminders.forEach((r, index) => {
    let li = document.createElement("li");
    li.innerHTML = `<span>${r.topic} - ${r.date} ${r.time} | Status: ${r.completed ? "✅ Completed" : "❌ Pending"}</span>`;
    let btn = document.createElement("button");
    btn.textContent = "Mark Done";
    btn.onclick = () => markReminderDone(index);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

function markReminderDone(index) {
  let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
  reminders[index].completed = true;
  localStorage.setItem("reminders", JSON.stringify(reminders));
  renderReminders(reminders);
}

// ---------- Daily Reminder Check ----------
function checkReminders() {
  let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
  let today = new Date().toISOString().split("T")[0];
  reminders.forEach(r => {
    if (r.date === today && !r.completed) {
      alert("⚠️ Reminder: Task '" + r.topic + "' remains uncompleted!");
    }
  });
}

// ---------- Show Section ----------
function showSection(id) {
  document.getElementById("planner").style.display = "none";
  document.getElementById("uploads").style.display = "none";
  document.getElementById("downloads").style.display = "none";
  document.getElementById("reminders").style.display = "none";
  document.getElementById(id).style.display = "block";
}

// ---------- Load Data on Refresh ----------
window.onload = function() {
  let plans = JSON.parse(localStorage.getItem("plans")) || [];
  renderPlans(plans);

  let files = JSON.parse(localStorage.getItem("files")) || [];
  renderFiles(files);

  let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
  renderReminders(reminders);

  // Run daily reminder check
  checkReminders();
};
