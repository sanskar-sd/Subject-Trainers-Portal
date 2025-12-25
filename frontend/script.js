const API_URL = "http://localhost:3000";

// === Trainers ===


//show all trainer
async function loadTrainers() {
  const res = await fetch(`http://localhost:3000/trainer`);
  const data = await res.json();
  const list = document.getElementById("trainerList");
  if (list) {
    list.innerHTML = data.alltrainers.map(t =>
      `<p>${t.name} (${t.id}) - ${t.subject} 
        <button onclick="deleteTrainer('${t.id}')">Delete</button></p>`
    ).join("");
  }
}


//delete trainer
async function deleteTrainer(id) {
  await fetch(`http://localhost:3000/trainer/${id}`, { method: "DELETE" });
  loadTrainers();
}



//add trainer
const addTrainerForm = document.getElementById("addTrainerForm");
if (addTrainerForm) {
  addTrainerForm.addEventListener("submit", async e => {
    e.preventDefault();
    const trainer = {
      id: document.getElementById("trainerId").value,
      name: document.getElementById("trainerName").value,
      subject: document.getElementById("trainerSubject").value,
    };
    await fetch(`http://localhost:3000/trainer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(trainer),
    });
    loadTrainers();
    addTrainerForm.reset();
  });
}


//find trainer by id
async function getTrainerById() {
  const id = document.getElementById("searchTrainerId").value;
  const res = await fetch(`http://localhost:3000/trainer/${id}`);
  const data = await res.json();
  const div = document.getElementById("trainerById");
  div.innerHTML = data.findtrainer ? 
    `<p>${data.findtrainer.name} (${data.findtrainer.id}) - ${data.findtrainer.subject}</p>` 
    : `<p>Not Found</p>`;
}



//get trainer by subject
async function getTrainersBySubject() {
  const subject = document.getElementById("searchTrainerSubject").value;
  const res = await fetch(`http://localhost:3000/trainer/${subject}/topic`);
  const data = await res.json();
  const div = document.getElementById("trainersBySubject");
  div.innerHTML = data.findtrainer && data.findtrainer.length > 0 ? 
    data.findtrainer.map(t => `<p>${t.name} (${t.id})</p>`).join("") 
    : `<p>No trainers found</p>`;
}

// === Subjects ===



// show all subjects
async function loadSubjects() {
  const res = await fetch(`http://localhost:3000/subject`);
  const data = await res.json();
  const list = document.getElementById("subjectList");
  if (list) {
    list.innerHTML = data.allsubject.map(s =>
      `<p>${s.name} (${s._id}) - ${s.description}</p>`
    ).join("");
  }
}


// add subjects
const addSubjectForm = document.getElementById("addSubjectForm");
if (addSubjectForm) {
  addSubjectForm.addEventListener("submit", async e => {
    e.preventDefault();
    const subject = {
      name: document.getElementById("subjectName").value,
      description: document.getElementById("subjectDescription").value,
    };
    await fetch(`http://localhost:3000/subject`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(subject),
    });
    loadSubjects();
    addSubjectForm.reset();
  });
}


//show subjects with trainer
async function getSubjectWithTrainers() {
  const id = document.getElementById("subjectId").value;
  const res = await fetch(`http://localhost:3000/subject/${id}`);
  const data = await res.json();
  const div = document.getElementById("subjectWithTrainers");

  if (data.subject) {
    div.innerHTML = `<h3>${data.subject.name}</h3>
      <p>${data.subject.description}</p>
      <h4>Trainers:</h4>
      ${data.trainers.length > 0 ? data.trainers.map(t => `<p>${t.name}</p>`).join("") : "<p>No trainers for this subject</p>"}`;
  } else {
    div.innerHTML = `<p>Not Found</p>`;
  }
}

// Auto-load when page opens
window.onload = () => {
  if (document.getElementById("trainerList")) loadTrainers();
  if (document.getElementById("subjectList")) loadSubjects();
};
