import React,{useState,useEffect}from'react';
const TodoList=({onTaskComplete})=>{
const[tasks,setTasks]=useState([]);
const[input,setInput]=useState('');
useEffect(()=>{
const data=localStorage.getItem('tasks');
if(data)setTasks(JSON.parse(data));
},[]);
useEffect(()=>{
localStorage.setItem('tasks',JSON.stringify(tasks));
},[tasks]);
const add=(e)=>{
e.preventDefault();
if(!input.trim())return;
const t={id:Date.now(),text:input,done:false};
setTasks([...tasks,t]);
setInput('');
};
const check=(id)=>{
setTasks(tasks.map(t=>{
if(t.id===id){
if(!t.done)onTaskComplete();
return{...t,done:!t.done};
}
return t;
}));
};
const remove=(id)=>setTasks(tasks.filter(t=>t.id!==id));
return(
<div className="pixel-card todo-box" style={{width:'100%',maxWidth:'400px',marginTop:'20px'}}>
<h2 style={{fontSize:'1rem',marginBottom:'20px'}}>To-Do List</h2>
<form onSubmit={add} style={{display:'flex',gap:8,marginBottom:'20px'}}>
<input type="text" value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Task..." style={{flex:1,padding:10,fontFamily:'var(--font-body)',fontSize:'1.1rem',border:'var(--pixel-border)',outline:'none',background:'white',color:'black'}}/>
<button type="submit">ADD</button>
</form>
<ul style={{listStyle:'none',padding:0,maxHeight:300,overflowY:'auto'}}>
{tasks.map(t=>(
<li key={t.id} style={{display:'flex',alignItems:'center',gap:10,padding:10,borderBottom:'2px dashed rgba(0,0,0,0.1)',textDecoration:t.done?'line-through':'none',color:t.done?'#999':'inherit',fontSize:'1.1rem'}}>
<input type="checkbox" checked={t.done} onChange={()=>check(t.id)} style={{cursor:'pointer',width:20,height:20}}/>
<span style={{flex:1}}>{t.text}</span>
<button onClick={()=>remove(t.id)} style={{background:'var(--color-danger)',color:'white',padding:'4px 8px',fontSize:'0.6rem'}}>DEL</button>
</li>
))}
</ul>
</div>
);
};
export default TodoList;
