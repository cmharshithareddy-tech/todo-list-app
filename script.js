let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

const taskInput =
document.getElementById("taskInput");

const taskList =
document.getElementById("taskList");

if(localStorage.getItem("darkMode")
=== "true")
{
document.body
.classList.add("dark");
}

document.getElementById("date").innerHTML =
new Date().toDateString();

displayTasks();

document.getElementById("addBtn")
.addEventListener("click", addTask);

taskInput.addEventListener(
"keypress",
function(event){

if(event.key==="Enter"){
addTask();
}

});

function addTask(){

if(taskInput.value.trim()===""){
return;
}

tasks.push({

text:taskInput.value,

priority:
document.getElementById("priority")
.value,

completed:false

});

saveTasks();

displayTasks();

taskInput.value="";
}

function displayTasks(filter="all"){

taskList.innerHTML="";

let filteredTasks =
tasks.filter(task=>{

if(filter==="active")
return !task.completed;

if(filter==="completed")
return task.completed;

return true;

});

filteredTasks.forEach((task,index)=>{

let li =
document.createElement("li");

li.innerHTML=`

<span class="
${task.completed ? 'completed' : ''}
${task.priority.toLowerCase()}
">
${task.text} (${task.priority})
</span>

<div>

<button onclick=
"toggleTask(${index})">
✓
</button>

<button onclick=
"editTask(${index})">
Edit
</button>

<button onclick=
"deleteTask(${index})">
Delete
</button>

</div>

`;

taskList.appendChild(li);

});

updateCount();
updateStats();
}

function toggleTask(index){

tasks[index].completed=
!tasks[index].completed;

saveTasks();

displayTasks();
}

function deleteTask(index){

if(confirm(
"Delete this task?"
)){

tasks.splice(index,1);

saveTasks();

displayTasks();

}

}

function editTask(index){

let newTask =
prompt(
"Edit Task",
tasks[index].text
);

if(newTask!==null){

tasks[index].text=
newTask;

saveTasks();

displayTasks();

}

}

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

function filterTasks(type){

displayTasks(type);

}

function clearAll(){

tasks=[];

saveTasks();

displayTasks();

}

function updateCount(){

let count=
tasks.filter(
task=>!task.completed
).length;

document.getElementById(
"taskCount"
).innerHTML=
count+" Tasks Left";

}
function updateStats(){

let total = tasks.length;

let completed =
tasks.filter(task => task.completed).length;

let pending = total - completed;

document.getElementById("totalTasks").innerHTML =
"Total: " + total;

document.getElementById("completedTasks").innerHTML =
"Completed: " + completed;

document.getElementById("pendingTasks").innerHTML =
"Pending: " + pending;

}
document.getElementById("searchInput")
.addEventListener("keyup", searchTasks);

function searchTasks() {

let searchValue =
document.getElementById("searchInput")
.value.toLowerCase();

let listItems =
document.querySelectorAll("#taskList li");

listItems.forEach(item => {

if(item.textContent
.toLowerCase()
.includes(searchValue))
{
item.style.display = "flex";
}
else
{
item.style.display = "none";
}

});

}
function updateStats(){

let total =
tasks.length;

let completed =
tasks.filter(
task=>task.completed
).length;

let pending =
total - completed;

document.getElementById(
"totalTasks"
).innerHTML =
"Total: " + total;

document.getElementById(
"completedTasks"
).innerHTML =
"Completed: " + completed;

document.getElementById(
"pendingTasks"
).innerHTML =
"Pending: " + pending;

}
document
.getElementById(
"darkModeBtn"
)
.addEventListener(
"click",
toggleDarkMode
);

function toggleDarkMode(){

document.body
.classList.toggle("dark");

localStorage.setItem(
"darkMode",
document.body
.classList.contains("dark")
);

}