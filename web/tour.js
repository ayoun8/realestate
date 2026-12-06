const tourStops = [
    ['Start with Today', 'The green button opens your next task. Tick its box when you finish.', 'Start this step', 'home'],
    ['Keep track of people', 'Open Contacts to save a name, who will follow up, and when.', 'Contacts', 'people'],
    ['Write an email', 'Open Email, choose a template, and edit it. You decide when to send.', 'Email', 'mail'],
    ['Follow the course in order', 'Lessons go from setting up with your broker to handing over keys. Each one lists what to gather, the steps, mistakes to avoid and a practice question.', 'Start this step', 'book'],
    ['Find an answer', 'Use Guides for a checklist or Ask a question for a short answer with its source. Sources holds the research.', 'Ask a question', 'spark'],
    ['Your progress stays on this device', 'Everything is saved in this browser only. At the bottom of any page, “Where is my progress saved?” lets you copy a backup.', 'Replay tutorial', 'calendar']
];
const tourDialog = document.createElement('dialog');
tourDialog.className = 'tour';
tourDialog.setAttribute('aria-labelledby', 'tourTitle');
document.body.append(tourDialog);
let tourIndex = 0;

function showTourStep(index) {
    tourIndex = index;
    const [title, instruction, example, symbol] = tourStops[index];
    tourDialog.innerHTML = `<div class="panelhead"><span class="count">Quick tour · ${index+1} of ${tourStops.length}</span>
  <button type="button" class="close" data-tour="skip" aria-label="Close tutorial">×</button></div>
  <div class="tour-example" aria-hidden="true">${icon(symbol)} ${example}</div>
  <h2 id="tourTitle" tabindex="-1">${title}</h2><p>${instruction}</p><div class="tour-actions"><button class="linkBtn" data-tour="skip">Skip tutorial</button>
  ${index?'<button class="secondary" data-tour="back">Back</button>':''}
  <button class="primary" data-tour="next">${index===tourStops.length-1?'Finish':'Next'}</button></div>`;
    if (!tourDialog.open) tourDialog.showModal();
    document.getElementById('tourTitle').focus();
}

function endTour() {
    try {
        localStorage.setItem('fieldwork-tour-seen', 'yes')
    } catch {}
    tourDialog.close();
}
tourDialog.addEventListener('cancel', e => {
    e.preventDefault();
    endTour()
});
document.addEventListener('click', e => {
    const action = e.target.closest('[data-tour]')?.dataset.tour;
    if (action === 'start') showTourStep(0);
    if (action === 'skip') endTour();
    if (action === 'back') showTourStep(tourIndex - 1);
    if (action === 'next') tourIndex + 1 === tourStops.length ? endTour() : showTourStep(tourIndex + 1);
});
try {
    if (!localStorage.getItem('fieldwork-tour-seen')) showTourStep(0)
} catch {
    showTourStep(0)
}