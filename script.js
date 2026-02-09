const titleInput = document.getElementById("title");
const decsInput = document.getElementById("description");
const imageInput = document.getElementById("image");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

addBtn.addEventListener("click", function(){
  const title = titleInput.value.trim();
  const description = decsInput.value.trim();
  const imageURL = imageInput.value.trim();
  if(title === "" || description === ""){
    alert("Please fill all required fields");
    return;
  }
  if(imageURL === ""){
    imageURL = "https://images.unsplash.com/photo-1506784983877-45594efa4cbe";
  }
  const todoItem = document.createElement("div");
  todoItem.className = "todo-item";

  const img = document.createElement("img");
  img.src = imageURL;

  const todoTitle = document.createElement("h3");
  todoTitle.innerText = title;

  const todoDesc = document.createElement("p");
  todoDesc.innerText = description;

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.className = "delete-btn";

  deleteBtn.addEventListener("click", function(){
    todoItem.remove();
  });

  todoItem.appendChild(img);
  todoItem.appendChild(todoTitle);
  todoItem.appendChild(todoDesc);
  todoItem.appendChild(deleteBtn);

  todoList.appendChild(todoItem);

  titleInput.value = "";
  decsInput.value = "";
  imageInput.value = "";
});


