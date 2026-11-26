// TASK TRACKER APPLICATION 
console.log("JavaScript is running!");
// Get HTML element 
const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskCategory = document.getElementById("taskCategory")
const taskPriority = document.getElementById("taskPriority")
const taskList = document.getElementById("taskList")
const taskLeft = document.getElementById("taskLeft")
const taskCompleted = document.getElementById("taskCompleted")
const searchinput = document.getElementById("searchinput")
const categoryFilter = document.getElementById("categoryFilter")
const emptymessage = document.getElementById("emptymessage")

// store tasks in an array 
let tasks =JSON.parse(localStorage.getItem("TASKS"))||[];

// current filter 
let currentFilter = "all";

// add  new task 
taskForm.addEventListener("submit",function(event) {
    event.preventDefault();

    const title= taskTitle.value.trim();

    if (title.length <3){
        alert("Task title must have atleast 3 characters.");
        return;
    }

    const newTask ={
        id:Date.now(),
        title:title,
        category:taskCategory.value,
        priority:taskPriority.value,
        completed: false
    };
    
    tasks.push(newTask);

    saveTasks();
    displayTasks();
    taskForm.reset();
});

// save tasks in localstorage 
function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks))
}

// display tasks 
function displayTasks(){
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(function(task){
        const matchesSearch = task.title.toLowerCase().includes(searchinput.value.toLowerCase());
        const matchesCategory = categoryFilter.value === "all"|| task.category ===categoryFilter.value;
        const matchesFilter = currentFilter == "all"|| 
        (currentFilter === "active"&& task.completed)|| (currentFilter === "completed"&&task.completed);
        return matchesSearch && matchesCategory && matchesFilter;
    })

    filteredTasks.forEach(function(task =>{
        const taskCard = document.createElement("div");
        taskCard.className = "task-card";

        const title = document.createElement("h3");
        title.textContent = task.title;

        if (task.completed){
            title.style.textDecoration = "line-through";
        }

        const details = document.createElement("p");
        details.textContent = `${task.category} | ${task.priority}`;

        taskCard.append(title,details);
        taskList.appendChild(taskCard);
    });

        const completeBtn = document.createElement("button");
        completeBtn.textContext = task.completed? "Undo":"Complete";
        completeBtn.dataset.action ="toggle"
        completeBtn.dataset.id = task.id;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.dataset.action = "edit";
        editBtn.dataset.id = task.id;

        const deleteBtn = document.creayeElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.action = "delete"
        deleteBtn.dataset.id = task.id

        taskCard.appendChild(title);
        taskCard.appendChild(details);
        taskCard.appendChild(completeBtn);
        taskCard.appendChild(editBtn);
        taskCard.appendChild(deleteBtn);

        taskList.appendChild(taskCard);

        };

        emptymessage.style.display = filteredTasks.length === 0?"block":"none";

        updateCounters();


        // update task counters 
        function updateCounters(){
            taskLeft.textContent = tasks.filter(task =>!
                task.completed).length;

            taskCompleted.textContent = tasks.filter(task =>
                task.completed).length;

}

// Handle task actions 
taskList.addEventListener("click",function(event){
    const button = event.target;
    const taskId = Number(button.dataset.id);
    const action = button.dataset.action;
    if (!action) return;

    if (action === "toggle"){
        toggleTask(taskId);
    }
    if (action === "edit"){
        editTask(taskId)
    }
    if (action ==="delete"){
        deleteTasks(taskId)
    }
})


// complete or undo a task 
function toggleTask(id){

    tasks = tasks.map(function(task){

        if (task.id === id){
            return{
                ...task,
                completed:!task.completed
            };
        }

        return task;

    });

    saveTasks();
    displayTasks();
}

// Edit a task 
function editTask(id){
    const task = tasks.find(function(task){
        return task.id === id;
    });

    const newTitle = prompt("Enter the new task title",task.title);
    if (newTitle===null)return;

    if (newTitle.trim().length<3){
        alert("Title must have at least 3 characters.");
        return;
    }

    tasks = tasks.map(function(item){
        if (item.id=== id){
            return{
                ...item,
                title:newTitle.trim()
            };
        }
        return item;

    });
    saveTasks();
    displayTasks();
}

// Delete a task 
function deleteTasks(id){
    const confirmation = confirm("Are you sure you want to delete this task");
    if (!confirmation) return;

    tasks = tasks.filter(function(task){
        return task.id !== id;
    })

    saveTasks();
    displayTasks();
}

// Search tasks while typing 
searchinput.addEventListener("input",function(){
    displayTasks();
});

// Filter task bby category 
categoryFilter.addEventListener("change",function(){
    displayTasks();
});

// Filter buttons 
const filterButtons = document.querySelectorAll("[data-filter]");
filterButtons.forEach(function(button){
    button.addEventListener("click",function(){
        currentFilter = button.dataset.filter;
        filterButtons.forEach(function(btn){
            btn.classList.remove("active")
        });

        button.classList.add("active");


        displayTasks();
       
    });
});

// display saved tasks when the page loads 


   displayTasks();

    
    
}