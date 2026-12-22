
/*
  Add the actual per-project URLs here when available.
  Leave a value as an empty string to keep that button hidden.
  Do not use a general profile URL as a project repository or live demo.
*/
const projectLinks = {
  "mini-rag": {
    github: "",
    linkedin: "",
    live: ""
  },
  "brain-tumor-mri": {
    github: "",
    linkedin: "",
    live: ""
  }
};
document.querySelectorAll(".project-actions").forEach(group=>{
  const item=projectLinks[group.dataset.project]||{};
  [["github",".action-github"],["linkedin",".action-linkedin"],["live",".action-live"]].forEach(([key,selector])=>{
    const button=group.querySelector(selector);
    if(item[key]){button.href=item[key];button.hidden=false;}
    else{button.hidden=true;}
  });
});

// The preview and the case study use the same interactive pipeline.
document.querySelectorAll('.rag-flow').forEach(flow => {
  const steps = [
    ['PDF / TXT', 'Split documents into passages and embed each one.', 'M6 3h8l5 5v13H6zM14 3v6h5M9 13h7M9 17h5'],
    ['Vector DB', 'Search Qdrant or pgvector for passages relevant to the question.', 'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0'],
    ['LLM', 'Use the retrieved text to answer in Arabic or English.', 'M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6ZM19 2v5m-2.5-2.5h5']
  ]
  flow.innerHTML = '<div class="flow-steps"></div><div class="flow-note" aria-live="polite"></div>'
  const row = flow.querySelector('.flow-steps')
  const note = flow.querySelector('.flow-note')
  const buttons = steps.map(([label, description, path], index) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.setAttribute('aria-label', label + ' — ' + description)
    button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5" aria-hidden="true"><path d="'+path+'"/></svg>'+label
    button.addEventListener('click', () => select(index))
    button.addEventListener('focus', () => select(index))
    button.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') select(index)
    })
    row.append(button)
    return button
  })
  function select(index) {
    buttons.forEach((button,i) => button.setAttribute('aria-pressed', String(i===index)))
    note.textContent = steps[index][1]
  }
  select(0)
})
