{
 const steps=[...document.querySelectorAll('section')],note=document.querySelector('textarea'),key='iris.gesture.notes.v8'
 const choices=['未测','通过','误触','没反应','不稳定','跳过']
 let saved={}
 try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
 note.value=saved.note||''
 const sync=()=>{
  const results=steps.map(s=>s.dataset.result=s.querySelector('select').value)
  document.querySelector('output').value='已记录 '+results.filter(t=>t!==choices[0]).length+' / '+steps.length+'　通过 '+results.filter(t=>t===choices[1]).length
  try{localStorage.setItem(key,JSON.stringify({results,note:note.value}))}catch{}
 }
 steps.forEach((el,i)=>{
  const score=document.createElement('select')
  score.setAttribute('aria-label',el.querySelector('b').textContent)
  choices.forEach(o=>score.add(new Option(o,o)))
  if(choices.includes(saved.results?.[i]))score.value=saved.results[i]
  score.addEventListener('change',sync);el.append(score)
 })
 note.addEventListener('input',sync);sync()
 document.querySelector('#save').onclick=()=>{
  const a=document.createElement('a')
  const report=['Iris 的生日派对 · 手势复测 V08',new Date().toLocaleString('zh-CN'),'',...steps.map(s=>s.querySelector('i').textContent+' '+s.querySelector('b').lastChild.textContent+'　'+s.dataset.result),'',note.value].join('\n')
  a.href=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}));a.download='Iris-手势复测-V08.txt';a.hidden=true;document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
}
