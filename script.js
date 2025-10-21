console.log('welcome zubair');
let todoList = JSON.parse(localStorage.getItem('key')); 

if(!todoList){
  todoList = [{
  task: 'keema',
  date: "12-2-2025"
},{
  task: 'yakhni gost',
  date: "18-2-2025"
}];
}
randerTodo ();

//======================================================================
function addTodo() {
const inputTag = document.querySelector('.todoInput');
const dateTag = document.querySelector('.dateInput');

const task = inputTag.value;
const date = dateTag.value;

todoList.push({
  task,
  date
})
localStorage.setItem('key', JSON.stringify(todoList));
inputTag.value = '';
dateTag.value = '';
console.log(todoList);
randerTodo ();
}
document.querySelector('.addbtn').addEventListener('click', addTodo);


//=======================================================================
function randerTodo (){
  let HTMLtag = '';
  for (let index = 0; index < todoList.length; index++) {
    const todoObject = todoList[index];
    const task = todoObject.task;
    const date = todoObject.date;
    const html = `
    <div> ${task} </div>
    <div> ${date} </div>
    <button class ='red' onclick ='deleteTodo(${index}); randerTodo()'>Delete</button>
    `;
   
    HTMLtag += html;
  }
document.querySelector(".taskList").innerHTML = HTMLtag;
}

//==================================================================
function deleteTodo(index) {
  todoList.splice(index, 1);
  localStorage.setItem('key', JSON.stringify(todoList));
  randerTodo();
}




randerTodo ();