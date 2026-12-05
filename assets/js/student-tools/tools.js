const storageKey = "esl-student-tools";
function load() { try { return JSON.parse(localStorage.getItem(storageKey)) || {}; } catch { return {}; } }
function save(data) { localStorage.setItem(storageKey, JSON.stringify(data)); }

export function initStudentTools() {
  const state = load();
  initPlanner(state);
  initTimer();
  initGoals(state);
  initChecklist(state);
  initCountdown();
  document.querySelector("#reset-tools")?.addEventListener("click", () => {
    if (confirm("Reset all locally stored study planner entries and goals?")) {
      localStorage.removeItem(storageKey);
      location.reload();
    }
  });
}
function initPlanner(state) {
  const form = document.querySelector("#planner-form"), list = document.querySelector("#planner-list");
  if (!form) return;
  state.planner ||= [];
  const render = () => list.innerHTML = state.planner.length ? state.planner.map((item,i)=>`<li><span>${escape(item.subject)} — ${escape(item.task)} <small class="text-muted">${escape(item.time)}</small></span><button type="button" data-remove-planner="${i}" aria-label="Remove">×</button></li>`).join("") : '<li class="text-muted">No study plans yet.</li>';
  form.addEventListener("submit", event => { event.preventDefault(); const data=new FormData(form); state.planner.push({subject:data.get("subject"),task:data.get("task"),time:data.get("time")}); save(state); form.reset(); render(); });
  list.addEventListener("click", event => { const i=event.target.dataset.removePlanner;if(i!==undefined){state.planner.splice(Number(i),1);save(state);render();} });
  render();
}
let timerInterval, remaining=25*60;
function initTimer() {
  const display=document.querySelector("#timer-display"); if(!display)return;
  const update=()=>display.textContent=`${String(Math.floor(remaining/60)).padStart(2,"0")}:${String(remaining%60).padStart(2,"0")}`;
  document.querySelector("#timer-start").addEventListener("click",()=>{clearInterval(timerInterval);timerInterval=setInterval(()=>{if(remaining>0){remaining--;update()}else clearInterval(timerInterval)},1000)});
  document.querySelector("#timer-pause").addEventListener("click",()=>clearInterval(timerInterval));
  document.querySelector("#timer-reset").addEventListener("click",()=>{clearInterval(timerInterval);remaining=(Number(document.querySelector("#timer-minutes").value)||25)*60;update()});
  document.querySelector("#timer-minutes").addEventListener("change",event=>{remaining=(Number(event.target.value)||25)*60;update()});update();
}
function initGoals(state) {
  const form=document.querySelector("#goal-form"),list=document.querySelector("#goal-list");if(!form)return;
  state.goals ||= [];
  const render=()=>list.innerHTML=state.goals.length?state.goals.map((g,i)=>`<li><label><input type="checkbox" data-goal="${i}" ${g.done?"checked":""}> ${escape(g.text)}</label></li>`).join(""):'<li class="text-muted">No goals yet.</li>';
  form.addEventListener("submit",e=>{e.preventDefault();const input=form.querySelector("input");if(input.value.trim()){state.goals.push({text:input.value.trim(),done:false});save(state);input.value="";render()}});
  list.addEventListener("change",e=>{if(e.target.dataset.goal!==undefined){state.goals[Number(e.target.dataset.goal)].done=e.target.checked;save(state)}});
  render();
}
function initChecklist(state) {
  const form=document.querySelector("#checklist-form"),list=document.querySelector("#checklist-list");if(!form)return;
  state.checklist ||= [];
  const render=()=>list.innerHTML=state.checklist.length?state.checklist.map((item,i)=>`<li><label><input type="checkbox" data-check="${i}" ${item.done?"checked":""}> ${escape(item.text)}</label></li>`).join(""):'<li class="text-muted">No revision activities yet.</li>';
  form.addEventListener("submit",e=>{e.preventDefault();const input=form.querySelector("input");if(input.value.trim()){state.checklist.push({text:input.value.trim(),done:false});save(state);input.value="";render()}});
  list.addEventListener("change",e=>{if(e.target.dataset.check!==undefined){state.checklist[Number(e.target.dataset.check)].done=e.target.checked;save(state)}});
  render();
}
function initCountdown() {
  const input=document.querySelector("#countdown-date"),output=document.querySelector("#countdown-output");if(!input)return;
  const update=()=>{if(!input.value){output.textContent="Choose a date";return}const target=new Date(input.value+"T00:00:00"),days=Math.ceil((target-new Date())/86400000);output.textContent=days>0?`${days} days remaining`:days===0?"Today":"The selected date has passed"};
  input.addEventListener("change",update);update();
}
function escape(value=""){const span=document.createElement("span");span.textContent=String(value);return span.innerHTML}
