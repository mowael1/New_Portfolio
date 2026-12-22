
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

// Compact preview on the homepage.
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


// Derive the options from real projects, including future additions.
const filters = document.querySelector('.filters')
if (filters) {
  const grid = document.querySelector('#project-list')
  const cards = [...grid.querySelectorAll('.project-card')]
  const categories = [...new Set(cards.map(card => card.dataset.category).filter(Boolean))]
  const status = document.querySelector('.filter-status')
  function showCategory(category) {
    let count = 0
    for (const card of cards) {
      card.hidden = Boolean(category && card.dataset.category !== category)
      if (!card.hidden) count++
    }
    grid.classList.toggle('single-result', count === 1)
    for (const button of filters.children) {
      button.setAttribute('aria-pressed', String(button.value === category))
    }
    status.textContent = count + (count === 1 ? ' project' : ' projects') + ' shown'
  }
  for (const name of ['', ...categories]) {
    const button = document.createElement('button')
    button.type = 'button'
    button.value = name
    button.textContent = name || 'All'
    button.setAttribute('aria-controls', grid.id)
    button.addEventListener('click', () => showCategory(name))
    filters.append(button)
  }
  showCategory('')
  filters.hidden = categories.length < 2
}

const architecture = document.querySelector('.architecture')
if (architecture) {
  const steps = [...architecture.querySelectorAll('.arch-node')]
  const controls = [...architecture.querySelectorAll('[data-delta]')]
  const detail = architecture.querySelector('#arch-detail')
  let current = 0
  function inspectStep(index) {
    if (!steps[index]) return
    current = index
    const {title,summary,tools} = steps[index].dataset
    steps.forEach((node,i) => node.setAttribute('aria-pressed', String(i === index)))
    detail.querySelector('.arch-counter').textContent = 'Step ' + String(index+1).padStart(2,'0') + ' / ' + String(steps.length).padStart(2,'0')
    detail.querySelector('h3').textContent = title
    detail.querySelector('p').textContent = summary
    detail.querySelector('.arch-tools').textContent = tools
    controls.forEach(button => button.disabled = !steps[index + Number(button.dataset.delta)])
  }
  steps.forEach((node,index) => {
    node.addEventListener('click', () => inspectStep(index))
    node.addEventListener('keydown', event => {
      const delta = {ArrowRight:1,ArrowLeft:-1}[event.key]
      if (!delta || !steps[index + delta]) return
      event.preventDefault()
      steps[index + delta].focus()
      inspectStep(index + delta)
    })
  })
  controls.forEach(button => button.addEventListener('click', () => {
    inspectStep(current + Number(button.dataset.delta))
    if (button.disabled) controls.find(item=>!item.disabled).focus({preventScroll:true})
  }))
}
