const taskInput = document.querySelector(".taskInput");
const addButton = document.querySelector(".addButton");
const dateInput = document.querySelector(".dateInput");
const timeInput = document.querySelector(".timeInput");
const taskList = document.querySelector(".taskList");
const starToggle = document.querySelector(".starToggle");

const editInput = document.querySelector(".editInput");
const editDate = document.querySelector(".editDate");
const editTime = document.querySelector(".editTime");
const saveButton = document.querySelector(".saveButton");
const infoArea = document.querySelector(".InfoArea");

const completedList = document.querySelector(".completedList");

let currentIndex = null;

let taskListData = localStorage.getItem("taskList");
let data;

if (taskListData === null) {
  data = [];
} else {
  data = JSON.parse(taskListData);
}

let tempImportant = false;
let alarmIndex = null;

function openEditor(i) {
  currentIndex = i;
  editInput.value = data[i][0];

  editDate.value = data[i][1];
  editTime.value = data[i][2];
  infoArea.classList.add("active");
  document.querySelector(".ListArea").classList.add("editing");
}

starToggle.addEventListener("click", () => {
  tempImportant = !tempImportant;

  if (tempImportant) {
    starToggle.style.color = "gold";
  } else {
    starToggle.style.color = "lightgrey";
  }
});

function DisplayTasks() {
  taskList.innerHTML = "";
  completedList.innerHTML = "";

  for (let i = 0; i < data.length; i++) {
    let item = data[i];

    let TaskName = item[0];
    let TaskDate = item[1];
    let TaskTime = item[2];
    let imp = item[3];

    let completed = item[4];

    let TaskLi = document.createElement("li");

    let taskData = document.createElement("span");

    taskData.textContent =
      i + 1 + ". " + TaskName + " due by " + TaskTime + " on " + TaskDate;

    let star = document.createElement("span");
    star.textContent = "★";
    star.style.fontSize = "18px";
    star.style.cursor = "pointer";

    let del = document.createElement("span");
    del.textContent = "🗑️";
    del.style.cursor = "pointer";
    del.style.marginLeft = "auto";
    del.style.padding = "0 10px";

    if (imp === true) {
      star.style.color = "gold";
    } else {
      star.style.color = "lightgrey";
    }

    star.addEventListener("click", () => {
      if (imp === true) {
        imp = false;
        star.style.color = "lightgrey";
      } else {
        imp = true;
        star.style.color = "gold";
      }

      data[i][3] = imp;
      localStorage.setItem("taskList", JSON.stringify(data));
    });

    del.addEventListener("click", () => {
      data.splice(i, 1);
      localStorage.setItem("taskList", JSON.stringify(data));
      DisplayTasks();
    });

    TaskLi.append(star);
    TaskLi.append(taskData);

    let edit = document.createElement("span");
    edit.textContent = "✏️";
    edit.style.cursor = "pointer";
    edit.style.padding = "0 10px";

    edit.addEventListener("click", () => {
      openEditor(i);
    });

    TaskLi.append(edit);
    TaskLi.append(del);

    if (completed) {
      taskData.style.textDecoration = "line-through";

      const unDone = document.createElement("span");
      unDone.textContent = "❌";
      unDone.style.cursor = "pointer";
      unDone.style.padding = "0 10px";
      unDone.addEventListener("click", () => {
        data[i][4] = false;
        localStorage.setItem("taskList", JSON.stringify(data));
        DisplayTasks();
      });
      TaskLi.append(unDone);

      // append exactly once here
      completedList.appendChild(TaskLi);
    } else {
      const done = document.createElement("span");
      done.textContent = "✔️";
      done.style.cursor = "pointer";
      done.style.padding = "0 10px";
      done.addEventListener("click", () => {
        data[i][4] = true;
        localStorage.setItem("taskList", JSON.stringify(data));
        DisplayTasks();
      });
      TaskLi.append(done);

      // append exactly once here
      taskList.appendChild(TaskLi);
    }
  }
}

saveButton.addEventListener("click", () => {
  if (currentIndex === null) return;

  data[currentIndex][0] = editInput.value;
  data[currentIndex][1] = editDate.value;
  data[currentIndex][2] = editTime.value;

  localStorage.setItem("taskList", JSON.stringify(data));

  infoArea.classList.remove("active");
  document.querySelector(".ListArea").classList.remove("editing");

  DisplayTasks();
});

addButton.addEventListener("click", function () {
  let tasktitle = taskInput.value;
  let dateval = dateInput.value;
  let timeval = timeInput.value;

  if (!tasktitle) {
    alert("Title area empty");
    return;
  }

  if (!dateval) {
    alert("Date area empty");
    return;
  }

  if (!timeval) {
    alert("Time area empty");
    return;
  }

  data.push([tasktitle, dateval, timeval, tempImportant, false, false]);
  localStorage.setItem("taskList", JSON.stringify(data));

  taskInput.value = "";
  timeInput.value = "";
  dateInput.value = "";

  tempImportant = false;
  starToggle.style.color = "lightgrey";
  DisplayTasks();
});

const alarmSound = new Audio("alarm.wav");
alarmSound.loop = true;

const alarmPopup = document.getElementById("alarmPopup");
const alarmText = document.getElementById("alarmText");
const stopAlarm = document.getElementById("stopAlarm");

stopAlarm.addEventListener("click", () => {
  alarmSound.pause();
  alarmSound.currentTime = 0;
  alarmPopup.style.display = "none";

  if (alarmIndex !== null) {
    data[alarmIndex][4] = true;
    localStorage.setItem("taskList", JSON.stringify(data));
    DisplayTasks();
    alarmIndex = null;
  }
});

setInterval(() => {
  let now = new Date();

  data.forEach((t, idx) => {
    let taskTime = new Date(t[1] + " " + t[2]);

    if (now >= taskTime && t[4] !== true && t[5] !== true) {
      alarmText.textContent = "Task due: " + t[0];
      alarmPopup.style.display = "block";
      alarmSound.play();
      t[5] = true;
      alarmIndex = idx;
      localStorage.setItem("taskList", JSON.stringify(data));
    }
  });
}, 5000);

DisplayTasks();
