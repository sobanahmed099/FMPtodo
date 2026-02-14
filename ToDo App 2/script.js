
var  bttn = document.getElementById("btn");
bttn.addEventListener("click", addTask);
function addTask(){
    var taskInput = document.getElementById('task-input')
    var taskText = taskInput.value;

    if(taskText==""){
        alert("you have to write task in input field")
        

    }else{
        var li = document.createElement('li')

       
        li.innerHTML = taskText;
        var toDoList = document.getElementById('toDoList')
        toDoList.appendChild(li);

    


        var deleteButton = document.createElement('button')
        deleteButton.innerHTML = "Delete Task"
        deleteButton.className = "deletedButton"



       var completedButton = document.createElement('button')
       completedButton.innerHTML = "Completed"
       completedButton.className = "completedButton"

      var div = document.createElement('div')  
       div.className= "divv"
       div.appendChild(deleteButton)
         div.appendChild(completedButton)   // ← yahan add karo

         li.appendChild(div) 


 
       

        deleteButton.addEventListener("click", function(){
          console.log("deletedButtons was clicked");
           li.remove();


  

        })
    
  

        completedButton.addEventListener("click", function(){
          console.log("completedButtons was clicked");
        li.style.textDecoration = "line-through";

        })
   
        taskInput.value = "";

    }
}

