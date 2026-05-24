import React,{useState,useEffect,useRef}from'react';
import { playStartSound, playWarningSound, playFinishSound } from '../utils/audio';
const Pomodoro=({onSessionComplete})=>{
const[mins,setMins]=useState(25);
const[secs,setSecs]=useState(0);
const[active,setActive]=useState(false);
const[mode,setMode]=useState('work');
const[customInput,setCustomInput]=useState('25');
const intervalRef=useRef(null);
useEffect(()=>{
if(active){
intervalRef.current=setInterval(()=>{
if(secs>0){
const nextSecs=secs-1;
if(mins===0&&nextSecs<=5&&nextSecs>0){
playWarningSound();
}
setSecs(nextSecs);
}else if(mins>0){
setMins(mins-1);
setSecs(59);
}else{
finishTimer();
}
},1000);
}else{
clearInterval(intervalRef.current);
}
return()=>clearInterval(intervalRef.current);
},[active,mins,secs]);
const finishTimer=()=>{
setActive(false);
playFinishSound();
setTimeout(()=>{
if(mode==='work'){
onSessionComplete();
alert('Done!');
}else{
alert('Back to work!');
}
reset(mode);
},100);
};
const handleToggleActive=()=>{
const nextActive=!active;
setActive(nextActive);
if(nextActive){
playStartSound();
}
};
const reset=(newMode=mode)=>{
setActive(false);
setMode(newMode);
let m=25;
if(newMode==='work')m=parseInt(customInput)||25;
else if(newMode==='short')m=5;
else if(newMode==='long')m=15;
setMins(m);
setSecs(0);
};
const updateCustom=(v)=>{
const val=v.replace(/\D/g,'');
setCustomInput(val);
if(!active&&mode==='work')setMins(parseInt(val)||0);
};
const timeStr=(m,s)=>`${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
return(
<div className="pixel-card pomodoro-box" style={{textAlign:'center',width:'100%',maxWidth:'400px'}}>
<h2 style={{fontSize:'1rem',marginBottom:'15px'}}>Timer</h2>
<div style={{marginBottom:15,display:'flex',justifyContent:'center',alignItems:'center',gap:8}}>
<span style={{fontSize:'0.6rem'}}>SET WORK:</span>
<input type="text" value={customInput} onChange={(e)=>updateCustom(e.target.value)} style={{width:50,textAlign:'center',fontFamily:'var(--font-body)',border:'var(--pixel-border)',background:'white',fontSize:'1rem',padding:2}}/>
</div>
<div className="modes" style={{display:'flex',gap:8,justifyContent:'center',marginBottom:20}}>
<button onClick={()=>reset('work')} style={{background:mode==='work'?'var(--color-secondary)':'var(--color-primary)',fontSize:'0.6rem',padding:8}}>WORK</button>
<button onClick={()=>reset('short')} style={{background:mode==='short'?'var(--color-secondary)':'var(--color-primary)',fontSize:'0.6rem',padding:8}}>SHORT</button>
<button onClick={()=>reset('long')} style={{background:mode==='long'?'var(--color-secondary)':'var(--color-primary)',fontSize:'0.6rem',padding:8}}>LONG</button>
</div>
<div className="display" style={{fontSize:'4.5rem',fontFamily:'var(--font-heading)',margin:'15px 0',color:'var(--color-accent)'}}>{timeStr(mins,secs)}</div>
<div className="controls" style={{display:'flex',gap:10,justifyContent:'center'}}>
<button onClick={handleToggleActive} style={{width:140}}>{active?'PAUSE':'START'}</button>
<button onClick={()=>reset()} style={{background:'var(--color-danger)',color:'white'}}>RESET</button>
</div>
</div>
);
};
export default Pomodoro;
