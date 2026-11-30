'use strict';
document.querySelectorAll('[data-course-lab]').forEach(lab=>{
  const update=()=>{
    const values=Object.fromEntries([...lab.querySelectorAll('input,select')].map(input=>[input.name,Number(input.value)]));
    lab.querySelectorAll('[data-control-value]').forEach(output=>{output.value=String(values[output.dataset.controlValue]);});
    const result=window.VECTORLAB_MODELS[lab.dataset.courseLab](values);
    lab.querySelector('[data-lab-result]').innerHTML=window.VECTORLAB_LAB_RENDER.output(result,'lab-'+lab.dataset.courseLab);
  };
  lab.addEventListener('input',update);
  lab.addEventListener('change',()=>{
    update();
    const status=document.querySelector('[data-lab-status]');
    if(status) status.textContent='Model updated. '+Object.entries(window.VECTORLAB_MODELS[lab.dataset.courseLab](Object.fromEntries([...lab.querySelectorAll('input,select')].map(el=>[el.name,Number(el.value)])))).filter(([key])=>key==='values').map(([,v])=>Object.entries(v).map(([name,value])=>name+': '+(typeof value==='number'?Number(value.toPrecision(4)):value)).join('. ')).join('');
  });
});
