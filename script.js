
const container=document.getElementById('students');
const attendance={};
students.forEach(s=>{
 attendance[s.roll]="";
 const d=document.createElement('div');
 d.className='student';
 d.innerHTML=`<h3>#${s.roll} ${s.name}</h3>
 <div class="actions">
 <button class="present">Present</button>
 <button class="absent">Absent</button></div>`;
 const p=d.querySelector('.present');
 const a=d.querySelector('.absent');
 p.onclick=()=>{attendance[s.roll]='Present';d.style.background='#dcfce7';update();}
 a.onclick=()=>{attendance[s.roll]='Absent';d.style.background='#fee2e2';update();}
 container.appendChild(d);
});
function update(){
 let p=0,a=0;
 Object.values(attendance).forEach(v=>{if(v==='Present')p++; if(v==='Absent')a++;});
 present.textContent=p; absent.textContent=a;
}
finish.onclick=()=>{
 const pres=[],abs=[];
 students.forEach(s=>{
  if(attendance[s.roll]==='Present')pres.push(s.name);
  if(attendance[s.roll]==='Absent')abs.push(s.name);
 });
 summary.style.display='block';
 summary.innerHTML=`<h2>Attendance Summary</h2>
 <p><b>Total:</b> ${students.length}</p>
 <p><b>Present:</b> ${pres.length}</p>
 <p><b>Absent:</b> ${abs.length}</p>
 <h3>Present Students</h3>${pres.join('<br>')}
 <h3 style="margin-top:20px">Absent Students</h3>${abs.join('<br>')}`;
};
reset.onclick=()=>location.reload();
search.oninput=e=>{
 const q=e.target.value.toLowerCase();
 document.querySelectorAll('.student').forEach(c=>{
  c.style.display=c.innerText.toLowerCase().includes(q)?'block':'none';
 });
};
