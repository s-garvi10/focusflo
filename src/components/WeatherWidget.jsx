import React,{useState,useEffect}from'react';
const WeatherWidget=()=>{
const[city,setCity]=useState(localStorage.getItem('focus_city')||'Delhi');
const[searchInput,setSearchInput]=useState('');
const[weather,setWeather]=useState(null);
const[loading,setLoading]=useState(true);
const[isOpen,setIsOpen]=useState(false);
const[localTime,setLocalTime]=useState('');
useEffect(()=>{
fetchWeather();
const timer=setInterval(fetchWeather,600000);
return()=>clearInterval(timer);
},[city]);
useEffect(()=>{
const clock=setInterval(()=>{
if(weather?.offsetMs!==undefined){
const now=new Date();
const cityDate=new Date(now.getTime()+weather.offsetMs);
setLocalTime(cityDate.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true,day:'numeric',month:'short'}));
}else{
setLocalTime(new Date().toLocaleTimeString());
}
},1000);
return()=>clearInterval(clock);
},[weather]);
const fetchWeather=async()=>{
try{
setLoading(true);
const r=await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
if(!r.ok)throw new Error();
const data=await r.json();
const curr=data.current_condition?.[0];
const loc=data.nearest_area?.[0];
if(!curr||!loc)throw new Error();
const obsTimeStr=curr.localObsDateTime;
const obsDate=new Date(obsTimeStr.replace(/-/g,'/'));
const now=new Date();
const offsetMs=obsDate.getTime()-now.getTime();
setWeather({desc:curr.weatherDesc?.[0]?.value||'Unknown',temp:curr.temp_C||'??',name:(loc.areaName?.[0]?.value==='Dehli'?'Delhi':loc.areaName?.[0]?.value)||city,offsetMs:offsetMs});
localStorage.setItem('focus_city',city);
}catch(e){
setWeather(prev=>prev||{desc:'Offline',temp:'?',name:city,offsetMs:0});
}finally{
setLoading(false);
}
};
const onSearch=(event)=>{
event.preventDefault();
if(searchInput.trim()){
setCity(searchInput.trim());
setSearchInput('');
}
};
return(
<div className="weather-widget-wrapper" style={{position:'fixed',top:'20px',right:'20px',zIndex:100}}>
<div style={{display:'flex',flexDirection:'column',alignItems:'flex-end'}}>
<button onClick={()=>setIsOpen(!isOpen)} className="pixel-button" style={{fontSize:'0.7rem',padding:'12px',background:'var(--color-primary)',color:'#000',minWidth:'200px',textAlign:'right',display:'flex',flexDirection:'column',alignItems:'flex-end'}}>
<div style={{fontWeight:'bold',marginBottom:'2px'}}>{loading?'...':'☁️'} {weather?.name.toUpperCase()||'SEARCH'}</div>
<div style={{fontSize:'0.6rem',opacity:0.9,fontFamily:'monospace'}}>{localTime}</div>
</button>
{isOpen&&(<div className="pixel-card" style={{marginTop:'8px',minWidth:'320px'}}>
<p style={{fontSize:'0.6rem',marginBottom:'10px'}}>Location:</p>
<form onSubmit={onSearch} style={{display:'flex',gap:'5px',marginBottom:'15px'}}>
<input type="text" value={searchInput} onChange={(v)=>setSearchInput(v.target.value)} placeholder="City..." style={{flex:1,padding:8,fontFamily:'var(--font-body)',border:'var(--pixel-border)',background:'white',color:'black'}}/>
<button type="submit" style={{padding:8,fontSize:'0.6rem'}}>SET</button>
</form>
{weather&&(<div style={{textAlign:'center',paddingTop:10,borderTop:'2px solid rgba(0,0,0,0.1)'}}>
<div style={{fontSize:'2.2rem',color:'var(--color-accent)',fontWeight:'bold'}}>{weather.temp}°C</div>
<div style={{fontSize:'1rem',textTransform:'capitalize'}}>{weather.desc}</div>
</div>)}
</div>)}
</div>
</div>
);
};
export default WeatherWidget;
