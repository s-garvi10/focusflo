import React from'react';
const Stats=({stats})=>{
return(
<div className="pixel-card stats-container" style={{width:'400px',marginTop:'20px'}}>
<h2 style={{fontSize:'1rem',marginBottom:'15px'}}>Stats</h2>
<div className="stats-grid" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'15px'}}>
<div className="stat-item" style={{background:'rgba(255,183,197,0.2)',padding:15,border:'2px solid var(--color-primary)'}}>
<p style={{color:'var(--color-accent)',fontSize:'0.8rem',margin:'0 0 5px 0'}}>SESSIONS</p>
<p style={{fontSize:'2rem',margin:0,fontWeight:'bold'}}>{stats.sessions}</p>
</div>
<div className="stat-item" style={{background:'rgba(139,233,253,0.2)',padding:15,border:'2px solid var(--color-secondary)'}}>
<p style={{color:'var(--color-secondary)',fontSize:'0.8rem',margin:'0 0 5px 0'}}>TASKS</p>
<p style={{fontSize:'2rem',margin:0,fontWeight:'bold'}}>{stats.tasks}</p>
</div>
</div>
</div>
);
};
export default Stats;
