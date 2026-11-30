/* Shared server/browser rendering; all author text is escaped. No remote dependencies. */
(function(root){
  'use strict';
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt=v=>typeof v==='number'?(Math.abs(v)<1e-10?'0':Number(v.toPrecision(4)).toString()):v;
  function output(r,id){
    const xs=r.points.map(p=>p[0]),ys=r.points.map(p=>p[1]);
    const xmin=Math.min(0,...xs),xmax=Math.max(1,...xs),ymin=Math.min(0,...ys),ymax=Math.max(1,...ys);
    const X=x=>65+(x-xmin)/(xmax-xmin)*490,Y=y=>230-(y-ymin)/(ymax-ymin)*175;
    const dots=r.points.map(p=>'<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="3.5"/>').join('');
    const coordinates=r.points.map(p=>X(p[0])+','+Y(p[1])).join(' ');
    const area=/(?:work|impulse)$/.test(id)?'<polygon class="lab-area" points="'+X(r.points[0][0])+','+Y(0)+' '+coordinates+' '+X(r.points.at(-1)[0])+','+Y(0)+'"/>':'';
    const curve=/(?:friction|collision)$/.test(id)?'':'<polyline class="lab-curve" points="'+coordinates+'"/>';
    const table='<details class="lab-data"><summary>Read the graph data as a table</summary><div class="table-scroll"><table><caption>'+escape(r.y)+' versus '+escape(r.x)+'</caption><thead><tr><th scope="col">'+escape(r.x)+'</th><th scope="col">'+escape(r.y)+'</th></tr></thead><tbody>'+r.points.map(p=>'<tr><td>'+escape(fmt(p[0]))+'</td><td>'+escape(fmt(p[1]))+'</td></tr>').join('')+'</tbody></table></div></details>';
    return '<dl class="lab-readouts">'+Object.entries(r.values).map(([k,v])=>'<div><dt>'+escape(k)+'</dt><dd>'+escape(fmt(v))+'</dd></div>').join('')+'</dl><p class="lab-model-note">'+escape(r.note)+'</p><figure class="lab-plot"><svg viewBox="0 0 620 300" role="img" aria-labelledby="'+id+'-plot-title '+id+'-plot-desc"><title id="'+id+'-plot-title">'+escape(r.y)+' versus '+escape(r.x)+'</title><desc id="'+id+'-plot-desc">Calculated samples for the selected model. Horizontal range '+escape(fmt(xmin))+' to '+escape(fmt(xmax))+'. Vertical range '+escape(fmt(ymin))+' to '+escape(fmt(ymax))+'. An equivalent data table follows.</desc>'+area+'<path class="lab-axis" d="M65 45 V230 H565"/><path class="lab-zero" d="M65 '+Y(0)+' H565"/>'+curve+'<g class="lab-points">'+dots+'</g><g class="lab-labels"><text x="60" y="250" text-anchor="middle">'+escape(fmt(xmin))+'</text><text x="555" y="250" text-anchor="middle">'+escape(fmt(xmax))+'</text><text x="52" y="230" text-anchor="end">'+escape(fmt(ymin))+'</text><text x="52" y="60" text-anchor="end">'+escape(fmt(ymax))+'</text><text x="310" y="283" text-anchor="middle">'+escape(r.x)+'</text><text x="65" y="25">'+escape(r.y)+'</text></g></svg><figcaption>Dots are model samples; curves connect them for continuous models. '+escape(r.x)+' varies along the horizontal axis; the other inputs stay fixed.'+(area?' Shaded signed area represents '+(/impulse$/.test(id)?'impulse.':'work over the requested path, if reachable.'):'')+'</figcaption></figure>'+table;
  }
  function card(lab,models){
    const id='lab-'+lab.key;
    const inputs=Object.fromEntries(lab.controls.map(c=>[c.name,c.value]));
    return '<section class="course-lab" data-course-lab="'+lab.key+'" aria-labelledby="'+id+'-title"><p class="eyebrow">Predict → change → explain</p><h3 id="'+id+'-title">'+escape(lab.title)+'</h3><p>'+escape(lab.predict)+'</p><div class="lab-controls">'+lab.controls.map(c=>'<div><label for="'+id+'-'+c.name+'">'+escape(c.label)+'</label>'+(c.options?'<select id="'+id+'-'+c.name+'" name="'+c.name+'">'+c.options.map(([v,t])=>'<option value="'+v+'"'+(v===c.value?' selected':'')+'>'+escape(t)+'</option>').join('')+'</select>':'<input id="'+id+'-'+c.name+'" name="'+c.name+'" type="range" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'" value="'+c.value+'"><output for="'+id+'-'+c.name+'" data-control-value="'+c.name+'">'+c.value+'</output>')+'</div>').join('')+'</div><div data-lab-result>'+output(models[lab.key](inputs),id)+'</div><p class="microcopy">Numerical sandbox · g = 9.8 m/s² unless a gravity control is shown. Write your prediction first; these models do not replace measurements.</p><noscript><p>JavaScript is off: the initial calculation and data table remain readable; controls will not update.</p></noscript></section>';
  }
  root.VECTORLAB_LAB_RENDER={output,card};
  if(typeof module==='object'&&module.exports) module.exports={output,card};
})(typeof window==='object'?window:globalThis);
