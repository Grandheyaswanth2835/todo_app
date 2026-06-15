const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter="all"){

taskList.innerHTML="";

let filtered = tasks;

if(filter==="active"){
filtered = tasks.filter(task=>!task.completed);
}

if(filter==="completed"){
filtered = tasks.filter(task=>task.completed);
}

filtered.forEach((task,index)=>{

const li=document.createElement("li");

if(task.completed){
li.classList.add("completed");
}

li.innerHTML=`
<span>${task.text}</span>

<div>
<button onclick="toggleTask(${index})">
✓
</button>

<button onclick="editTask(${index})">
Edit
</button>

<button onclick="deleteTask(${index})">
Delete
</button>
</div>
`;

taskList.appendChild(li);

});

}

addBtn.addEventListener("click",()=>{

const text = taskInput.value.trim();

if(text==="") return;

tasks.push({
text:text,
completed:false
});

saveTasks();
renderTasks();

taskInput.value="";

});

function toggleTask(index){

tasks[index].completed =
!tasks[index].completed;

saveTasks();
renderTasks();

}

function editTask(index){

let updated =
prompt("Edit Task", tasks[index].text);

if(updated){

tasks[index].text=updated;

saveTasks();
renderTasks();

}

}

function deleteTask(index){

tasks.splice(index,1);

saveTasks();
renderTasks();

}

function filterTasks(type){

renderTasks(type);

}

renderTasks();