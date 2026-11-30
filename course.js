'use strict';
document.querySelectorAll('[data-course-unit]').forEach(card=>{
  try {
    const n=card.dataset.courseUnit,ids=card.dataset.topicIds.split(',');
    const state=JSON.parse(localStorage.getItem('vectorlab-unit'+n+'-v1'));
    const count=new Set((Array.isArray(state?.completedTopics)?state.completedTopics:[]).filter(id=>ids.includes(id))).size;
    card.querySelector('[data-unit-progress]').textContent=count+' / '+ids.length+' topics complete';
  } catch { /* Reading and navigation work even without browser storage. */ }
});
