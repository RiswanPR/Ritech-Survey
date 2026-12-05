(() => {
  const form = document.querySelector('#survey-brief-form');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const service = String(data.get('service') || '').trim();
    const location = String(data.get('location') || '').trim();
    const notes = String(data.get('notes') || '').trim();
    const message = [
      'Hello RITECH, I would like to discuss a survey project.',
      `Service: ${service}`,
      `Location: ${location}`,
      notes ? `Project details: ${notes}` : ''
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/919847182415?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
})();
