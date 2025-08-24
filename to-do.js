let tasks=[];
let lastProgress=0;
function add_task() {
    const input = document.getElementById("task-input");
    const text = input.value.trim();
    if(text){
        tasks.push({text: text, completed: false});
        input.value = "";
    }
    update_task();
}

function update_task(){
    const task_list = document.getElementById("tasks");
    task_list.innerHTML="";
    for (let i = 0; i < tasks.length; i++) {
  const task = tasks[i];
  const listItem = document.createElement("li");

  listItem.innerHTML = `
    <div class="taskItem">
      <div class="task ${task.completed ? 'completed' : ''}">
        <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""} />
        <p>${task.text}</p>
      </div>
      <div class="icons">
        <img src="edit.png" onclick="editTask(${i})" />
        <img src="bin.png" onclick="deleteTask(${i})" />

      </div>
    </div>
  `;
  listItem.addEventListener("change", function () {
    toggleTaskComplete(i);
  });
  task_list.appendChild(listItem);
}
update_stats();
save_tasks();
selectButton("all");

}


document.getElementById("add-task").addEventListener('click',function(e){
    e.preventDefault();
    add_task();
})

function toggleTaskComplete(i){
    const incomplete = !tasks[i].completed;
    tasks[i].completed = !tasks[i].completed;
    update_task();
    if(incomplete!=0 && tasks[i].completed) {
        confetti();
    }
    selectButton("all");
}

function deleteTask(i){
    tasks.splice(i,1);
    update_task();
}

function editTask(i){
    const newText= document.getElementById("task-input");
    newText.value=tasks[i].text;
    tasks.splice(i,1);
    update_task();
}

function update_stats(){
    const total_tasks=tasks.length;
    const completed_tasks=tasks.filter(task=>task.completed).length;
    const progress=(completed_tasks/total_tasks)*100;
    const bar=document.getElementById("progress-line");
    if (total_tasks === 0) {
    bar.style.width = "0%";
    bar.style.backgroundColor = "transparent"; 
  } else {
    bar.style.width = progress + "%";
    bar.style.backgroundColor = "var(--teal)";
  }
    document.getElementById("numbers").innerText = `${completed_tasks} / ${total_tasks}`;
     if (progress === 100 && lastProgress < 100 && total_tasks > 0) {
        celebration();
    }
    lastProgress = progress;
  }


function save_tasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}
function load_tasks(){
    const stored_tasks = localStorage.getItem("tasks");
    if (stored_tasks) {
        tasks = JSON.parse(stored_tasks);
        update_stats();
        update_task();
    }
    
}
function celebration(){
 const defaults = {
  spread: 360,
  ticks: 50,
  gravity: 0,
  decay: 0.94,
  startVelocity: 30,
  shapes: ["star"],
  colors: ["FFE400", "FFBD00", "E89400", "FFCA6C", "FDFFB8"],
};

function shoot() {
  confetti({
    ...defaults,
    particleCount: 40,
    scalar: 1.2,
    shapes: ["star"],
  });

  confetti({
    ...defaults,
    particleCount: 10,
    scalar: 0.75,
    shapes: ["circle"],
  });
}

setTimeout(shoot, 0);
setTimeout(shoot, 100);
setTimeout(shoot, 200);
}

let lightmode = localStorage.getItem("lightmode");
const modeToggle = document.getElementById("mode-toggle");
modeToggle.addEventListener("click", function () {
  lightmode=localStorage.getItem("lightmode");
  lightmode!=='active' ? enable_lightMode() : disable_lightMode();
});

function enable_lightMode(){
    document.body.classList.add("light_mode");
    localStorage.setItem("lightmode", "active");
}

function disable_lightMode(){
    document.body.classList.remove("light_mode");
    localStorage.setItem("lightmode","null");
}

if(lightmode==='active'){
    enable_lightMode();
}

document.getElementById("active").addEventListener("click",function(){
    now_active_tasks();
    selectButton("active");
})


document.getElementById("completed").addEventListener("click",function(){
    now_completed_tasks();
    selectButton("completed");
})

document.getElementById("all").addEventListener("click",function(){
    all_tasks();
    selectButton("all");
})

function now_active_tasks(){
    const task_list=document.getElementById("tasks")
    task_list.innerHTML="";
    for(let j=0;j<tasks.length;j++){
        const task=tasks[j];
        if(!task.completed){
            const listItem = document.createElement("li");

  listItem.innerHTML = `
    <div class="taskItem">
      <div class="task ${task.completed ? 'completed' : ''}">
        <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""} />
        <p>${task.text}</p>
      </div>
      <div class="icons">
        <img src="edit.png" onclick="editTask(${j})" />
        <img src="bin.png" onclick="deleteTask(${j})" />

      </div>
    </div>
  `;
  listItem.addEventListener("change", function () {
    toggleTaskComplete(j);
  });
  task_list.appendChild(listItem);
}

 }
 update_stats();
}

function all_tasks(){
    update_task();
}

function now_completed_tasks(){
    const task_list=document.getElementById("tasks")
    task_list.innerHTML="";
    for(let K=0;K<tasks.length;K++){
        const task=tasks[K];
        if(task.completed){
            const listItem = document.createElement("li");

  listItem.innerHTML = `
    <div class="taskItem">
      <div class="task ${task.completed ? 'completed' : ''}">
        <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""} />
        <p>${task.text}</p>
      </div>
      <div class="icons">
        <img src="edit.png" onclick="editTask(${K})" />
        <img src="bin.png" onclick="deleteTask(${K})" />

      </div>
    </div>
  `;
  listItem.addEventListener("change", function () {
    toggleTaskComplete(K);
  });
  task_list.appendChild(listItem);
}

 }
 update_stats();
}

function all_tasks(){
    update_task();
}

function selectButton(buttonId) {
    const buttons = document.querySelectorAll('.filters-button');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('selected');
    }
    document.getElementById(buttonId).classList.add('selected');
}

load_tasks();
update_stats();

