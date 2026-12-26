document.getElementById('currentYear').textContent = new Date().getFullYear();

let pendingEmailData = null;
let previousFocus = null;
function contactService(serviceName, serviceDescription) {
    pendingEmailData = { serviceName, serviceDescription };
    document.getElementById('modalServiceName').textContent = serviceName;
    previousFocus = document.activeElement;
    document.getElementById('contactModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    const firstBtn = document.querySelector('.modal-btn-secondary');
    if (firstBtn) firstBtn.focus();
}

function closeModal() {
    const modal = document.getElementById('contactModal');
    if (!modal.classList.contains('active')) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
    pendingEmailData = null;
    if (previousFocus) previousFocus.focus();
}

function confirmContact() {
    if (pendingEmailData) {
        const email = 'projects@ialejandro.rocks';
        const subject = '[CONSULTING] ' + pendingEmailData.serviceName;
        const body = pendingEmailData.serviceDescription;
        window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        closeModal();
    }
}

function submitContactForm(e) {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const service = document.getElementById('contactService').value;
    const message = document.getElementById('contactMessage').value;
    const labels = e.target.dataset;

    const subject = '[CONSULTING] ' + service;
    const body = labels.from + ': ' + name + ' (' + email + ')\n' + labels.service + ': ' + service + '\n\n' + message;
    window.location.href = 'mailto:projects@ialejandro.rocks?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}

document.getElementById('contactModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab' && document.getElementById('contactModal').classList.contains('active')) {
        const modal = document.querySelector('.modal-content');
        const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
            if (document.activeElement === first) { e.preventDefault(); last.focus(); }
        } else {
            if (document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    }
});

// language switch: remember the choice and land on the section being read
document.querySelector('[data-lang]').addEventListener('click', function() {
    try { localStorage.setItem('lang', this.dataset.lang); } catch (err) { /* storage blocked: switch anyway */ }
    const seen = [...document.querySelectorAll('main section[id]')].filter(s => s.getBoundingClientRect().top <= innerHeight / 3);
    this.hash = seen.length ? seen[seen.length - 1].id : '';
});
