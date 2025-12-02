let tasksData = {}

const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
let dragElement = null;
const coloums = [ todo, progress, done ];

function addTask(title,desc,coloum){
    const div = document.createElement('div')

    div.classList.add('task')
    div.setAttribute('draggable','true')

    div.innerHTML = `
    <h1>${title}</h1>
    <p>${desc}</p>
    <button>Delete</button>
    `
    coloum.appendChild(div)

    div.addEventListener('drag', (e) => {
        dragElement = div;
    })
    const DeleteButton = div.querySelector('button');
    DeleteButton.addEventListener('click',function(){
        div.remove();
        updateTaskCount();
    })
    return div;
}
function updateTaskCount(){
       coloums.forEach(col => {
            const tasks = col.querySelectorAll('.task');
            const count = col.querySelector('.right');
            tasksData[ col.id ] = Array.from(tasks).map( t => {
            return {
              title: t.querySelector('h1').innerHTML,
              desc: t.querySelector('p').innerHTML
            }
           })
            localStorage.setItem('tasks', JSON.stringify(tasksData));
            count.innerHTML = tasks.length;
        })
}

if (localStorage.getItem('task')); {
    const data = JSON.parse(localStorage.getItem('tasks'));
    console.log(data)
    
    for(const col in data) {
    const coloum = document.querySelector(`#${col}`);
    data[ col ].forEach(task => {
      addTask(task.title, task.desc, coloum);
    })
    }
    updateTaskCount();
}



const tasks = document.querySelectorAll('.task');

tasks.forEach(task =>{
    task.addEventListener('drag',function(e){
  //     console.log('dragging',e)
       dragElement = task;
    })
})
function addDragEventOnColoum(coloum){
    coloum.addEventListener('dragenter',function(e){
        e.preventDefault();
        coloum.classList.add('hover-over');
    })
    coloum.addEventListener('dragleave',function(e){
        e.preventDefault();
        coloum.classList.remove('hover-over');
    })
    coloum.addEventListener('dragover',function(e){
         e.preventDefault();
    })
    coloum.addEventListener('drop',function(e){
        e.preventDefault();
       


        coloum.appendChild(dragElement);
        coloum.classList.remove('hover-over');
        
       updateTaskCount();
          
       
    })
}
addDragEventOnColoum(todo);
addDragEventOnColoum(progress);
addDragEventOnColoum(done);

/*modal related logic*/

const toggleModelButton = document.querySelector('#toggle-model')
const modalBg = document.querySelector('.modal .bg')
const modal  = document.querySelector('.modal')
const addTaskButton = document.querySelector('#add-new-task')

toggleModelButton.addEventListener('click',function(){
    modal.classList.toggle('active')
})
modalBg.addEventListener('click',function(){
    modal.classList.remove('active')
})

addTaskButton.addEventListener('click',function(){
    const taskTitle = document.querySelector('#task-title-input').value
    const taskDesc = document.querySelector('#task-desc-input').value

   addTask(taskTitle, taskDesc, todo);
        updateTaskCount();
  modal.classList.remove('active')     
  
 
   document.querySelector('#task-title-input').value = "";
    document.querySelector('#task-desc-input').value = "";
})


/*modal related logic*/