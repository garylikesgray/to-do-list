function addTask(){
    const task = input.value;

    if (task === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    li.textContent = task;

    const deleteBtn =
    document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", 
        function(){
            li.remove();
        });
    li.appendChild(deleteBtn);
    
    taskList.appendChild(li);

    input.value="";
}