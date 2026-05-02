import React from'react';
const XPBar=({xp})=>{
const calculateLevel=(xp)=>Math.floor(Math.sqrt(xp/100))+1;
const level=calculateLevel(xp);
const xpForCurrentLevel=((level-1)*(level-1))*100;
const xpForNextLevel=(level*level)*100;
const progressInLevel=xp-xpForCurrentLevel;
const totalInLevel=xpForNextLevel-xpForCurrentLevel;
const progressPercentage=(progressInLevel/totalInLevel)*100;
const getRankName=(level)=>{
if(level<5)return'Kitty Novice';
if(level<10)return'Pink Dreamer';
if(level<20)return'Bow Collector';
if(level<50)return'Sanrio Master';
return'Goddess of Cuteness';
};
return(
<div className="pixel-card xp-bar-panel" style={{width:'100%',maxWidth:'800px',margin:'0 auto 30px',display:'flex',flexDirection:'column',gap:10}}>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
<h2 style={{fontSize:'0.8rem',margin:0}}>Level {level} - {getRankName(level)}</h2>
<span style={{fontSize:'1rem',fontWeight:'bold'}}>{xp} XP</span>
</div>
<div style={{height:30,width:'100%',background:'#000',border:'var(--pixel-border)',position:'relative',boxShadow:'inset 4px 4px 0px rgba(0,0,0,0.5)'}}>
<div style={{width:`${progressPercentage}%`,height:'100%',background:'linear-gradient(90deg, #ff79c6, #ffb7c5)',transition:'width 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'}}></div>
</div>
<div style={{display:'flex',justifyContent:'space-between',fontSize:'0.8rem',opacity:0.8}}>
<span>{xpForCurrentLevel} XP</span>
<span>{xpForNextLevel} XP</span>
</div>
</div>
);
};
export default XPBar;
