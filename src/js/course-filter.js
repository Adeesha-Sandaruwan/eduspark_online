(function(){
  const categories = [
    {id:'all', label:'All'},
    {id:'ai', label:'AI & ML'},
    {id:'java', label:'Programming'},
    {id:'design', label:'Design'},
    {id:'uiux', label:'UI/UX'},
    {id:'data', label:'Data Science'}
  ];

  function renderFilter(container){
    const bar = document.createElement('div');
    bar.style.display = 'flex';
    bar.style.flexWrap = 'wrap';
    bar.style.gap = '8px';
    bar.style.margin = '16px 0';

    categories.forEach(c => {
      const btn = document.createElement('button');
      btn.textContent = c.label;
      btn.dataset.filter = c.id;
      btn.addEventListener('click', () => applyFilter(c.id));
      bar.appendChild(btn);
    });

    container.prepend(bar);
  }

  function applyFilter(id){
    document.querySelectorAll('.course-card').forEach(card => {
      const tags = (card.dataset.tags || '').split(',');
      const show = id === 'all' || tags.includes(id);
      card.style.display = show ? '' : 'none';
    });
  }

  document.addEventListener('DOMContentLoaded', function(){
    const cont = document.getElementById('course-cont');
    if(!cont) return;
    renderFilter(cont);
    applyFilter('all');
  });
})();
