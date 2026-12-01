const box = document.getElementById('suggest');
const toggle = document.getElementById('suggest-toggle');
const panel = document.getElementById('suggest-panel');

function setOpen(open) {
  box.classList.toggle('closed', !open);
  toggle.setAttribute('aria-expanded', String(open));
  panel.inert = !open;
}

toggle.addEventListener('click', () => setOpen(box.classList.contains('closed')));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });


document.querySelectorAll('.panel-form').forEach(form => {
  const status = form.querySelector('.form-status');
  const btn = form.querySelector('.send');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    btn.disabled = true;
    status.textContent = 'Bezig met versturen...';

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const data = await res.json();

      if (data.success) {
        status.textContent = 'Bedankt! Je bericht is verstuurd.';
        form.reset();
        setTimeout(() => { setOpen(false); status.textContent = ''; }, 1800);
      } else {
        status.textContent = 'Er ging iets mis, probeer later opnieuw.';
      }
    } catch {
      status.textContent = 'Er ging iets mis, probeer later opnieuw.';
    }

    btn.disabled = false;
  });
});