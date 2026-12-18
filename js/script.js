// =============== navigation ============================
const btnTrack = document.querySelector(".btn-tracker");
const btnTrackA = document.querySelector(".btn-tracker a");
const btnDaily = document.querySelector(".btn-daily");
const btnDailyA = document.querySelector(".btn-daily a");
btnTrack.addEventListener("click", (e) => {
  e.preventDefault();
  btnDaily.removeAttribute("id", "btn-tracker-style-d");
  btnTrack.setAttribute("id", "btn-tracker-style");
});
btnDaily.addEventListener("click", (e) => {
  e.preventDefault();
  btnTrack.removeAttribute("id", "btn-tracker-style");
  btnDaily.setAttribute("id", "btn-tracker-style-d");
});
// ===============add new tasks=============================
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskCatagory = document.querySelector("#task-catogory");
let arrTask = [];
const clearBtn = document.querySelector(".clear-button");
const containerTask = document.querySelector(".container-cards-task");
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputValue = taskInput.value.trim();
  const catagoryValue = taskCatagory.value || "general";
  if (inputValue === "") {
    alert("please inter title of value");
    return;
  }
  const newTask = {
    id: Date.now(),
    title: inputValue,
    catagory: catagoryValue,
    complete: false,
  };
  arrTask.push(newTask);
  renderTasks(arrTask);
  taskInput.value = "";
  taskCatagory.value = "";
});
function renderTasks(arr) {
  document.title = arr.length > 0 ? `My tasks (${arr.length})` : "Tasky";
  if (arr.length === 0) {
    containerTask.innerHTML = `
    <p class=" fw-medium text-secondary bg-light rounded-2 border border-light p-3 w-50 m-auto text-center">No Tasks Exist</p>
    `;
  } else {
    containerTask.innerHTML = "";
    containerTask.innerHTML = `<p class="p-card-task text-black">Add task</p>`;
    arr.forEach((el) => {
      containerTask.innerHTML += `
          <div
            class="card-task p-4 rounded-2 d-flex justify-content-between align-items-center bg-light"
          >
            <div class="name-task d-flex gap-1">
              <div class="check-box">
                <input
                  type="checkbox"
                  class="check-task-style check-task"
                  id="${el.id}"
                  ${el.complete ? "checked" : ""}
                  onclick="toggleCheck(${el.id})"
                />
              </div>
              <label for="${el.id}"
            ><div class="details-new-task d-flex gap-2">
              ${el.complete ? `<p><span class="text-primary fw-bold">Name:</span><span class="text-decoration-line-through text-secondary">${el.title}</span></p>` : `<p><span class="text-primary fw-bold">Name:</span> ${el.title}</p>`}
              <p><span class="text-primary fw-bold">Catagory:</span> ${el.catagory}</p>
               ${el.complete ? `<span class=" text-success fw-bold">completed</span>` : ""}
            </div></label
          >
            </div>
            <div
              class="button-delete p-1 rounded-2 border border-danger text-danger"
              data-id="${el.id}"
              onclick="deleteTask(${el.id})"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.5em"
                height="1.5em"
                viewBox="0 0 1024 1024"
              >
                <path d="M0 0h1024v1024H0z" fill="none" />
                <path
                  fill="currentColor"
                  d="M160 256H96a32 32 0 0 1 0-64h256V96a32 32 0 0 1 32-32h256a32 32 0 0 1 32 32v96h256a32 32 0 1 1 0 64h-64v672a32 32 0 0 1-32 32H192a32 32 0 0 1-32-32zm448-64v-64H416v64zM224 896h576V256H224zm192-128a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32m192 0a32 32 0 0 1-32-32V416a32 32 0 0 1 64 0v320a32 32 0 0 1-32 32"
                />
              </svg>
            </div>
          </div>
  `;
    });
  }
}
function toggleCheck(id) {
  const addComplete = document.querySelector(".details-new-task");
  arrTask.forEach((element) => {
    if (element.id === id) {
      element.complete = !element.complete;
    }
  });
  renderTasks(arrTask);
}
function deleteTask(id) {
  arrTask = arrTask.filter((task) => {
    return task.id !== id;
  });
  renderTasks(arrTask);
}
renderTasks(arrTask);
clearBtn.addEventListener("click", () => {
  arrTask = arrTask.filter((complet) => {
    return complet.complete === false;
  });
  renderTasks(arrTask);
});
