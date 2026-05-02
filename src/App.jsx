import React,{useState,useEffect}from'react';
import'./App.css';
import WeatherWidget from'./components/WeatherWidget';
import Pomodoro from'./components/Pomodoro';
import TodoList from'./components/TodoList';
import Stats from'./components/Stats';
import XPBar from'./components/XPBar';
import kittyBg from'./assets/backgrounds/hellokitty.png';
function App(){
const[isDarkMode,setIsDarkMode]=useState(localStorage.getItem('focus_theme')==='dark');
const[stats,setStats]=useState({xp:0,sessions:0,tasks:0});
useEffect(()=>{
const savedStats=JSON.parse(localStorage.getItem('focus_stats')||'{"xp":0,"sessions":0,"tasks":0}');
setStats(savedStats);
},[]);
useEffect(()=>{
localStorage.setItem('focus_stats',JSON.stringify(stats));
},[stats]);
useEffect(()=>{
document.documentElement.setAttribute('data-theme',isDarkMode?'dark':'light');
localStorage.setItem('focus_theme',isDarkMode?'dark':'light');
},[isDarkMode]);
const handleSessionComplete=()=>{
setStats(prev=>({...prev,sessions:prev.sessions+1,xp:prev.xp+100}));
};
const handleTaskComplete=()=>{
setStats(prev=>({...prev,tasks:prev.tasks+1,xp:prev.xp+50}));
};
return(
<div className="app-container" style={{backgroundImage:`url(${kittyBg})`,minHeight:'100vh',width:'100%',backgroundSize:'400px',backgroundRepeat:'repeat',backgroundAttachment:'fixed',display:'flex',flexDirection:'column',alignItems:'center',padding:'40px 20px',position:'relative',backgroundColor:isDarkMode?'#2d1b24':'#fff0f3'}}>
{isDarkMode&&(<div style={{position:'fixed',top:0,left:0,right:0,bottom:0,background:'rgba(0,0,0,0.6)',pointerEvents:'none',zIndex:0}}></div>)}
<div style={{position:'relative',zIndex:1,display:'flex',flexDirection:'column',alignItems:'center',width:'100%'}}>
<header style={{textAlign:'center',marginBottom:'20px',background:'var(--card-bg)',padding:'20px',border:'var(--pixel-border)',boxShadow:'var(--pixel-shadow)',width:'100%',maxWidth:'800px'}}>
<h1 style={{margin:0,color:'var(--color-accent)',fontSize:'2.5rem'}}>FOCUS FLO</h1>
<p style={{fontFamily:'var(--font-body)',fontSize:'1.2rem'}}>Hello Kitty Edition</p>
</header>
<XPBar xp={stats.xp} sessions={stats.sessions} tasks={stats.tasks}/>
<WeatherWidget/>
<main style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'30px',maxWidth:'1200px',width:'100%'}}>
<div className="left-side" style={{flex:'1',minWidth:'350px'}}>
<Pomodoro onSessionComplete={handleSessionComplete}/>
<Stats stats={stats}/>
</div>
<div className="right-side" style={{flex:'1',minWidth:'350px'}}>
<TodoList onTaskComplete={handleTaskComplete}/>
</div>
</main>
</div>
<div className="theme-toggle" style={{zIndex:101}}>
<button onClick={()=>setIsDarkMode(!isDarkMode)}>{isDarkMode?'DARK':'LIGHT'}</button>
</div>
</div>
);
}
export default App;
