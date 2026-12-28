import gsap from 'gsap';

const motionOK = () => window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

document.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((card) => {
  const dialog = document.getElementById(card.dataset.open!) as HTMLDialogElement;

  const open = () => {
    delete dialog.dataset.closing;
    dialog.showModal();
    if (motionOK()) {
      gsap.fromTo(dialog, { opacity: 0, scale: 0.95, y: 8 }, { opacity: 1, scale: 1, y: 0, duration: 0.2, ease: 'power2.out', clearProps: 'all' });
    }
  };

  const close = () => {
    if (!motionOK()) return dialog.close();
    dialog.dataset.closing = '';
    gsap.to(dialog, {
      opacity: 0, scale: 0.95, y: 8, duration: 0.15, ease: 'power2.in',
      onComplete: () => {
        dialog.close();
        gsap.set(dialog, { clearProps: 'all' });
      },
    });
  };

  card.addEventListener('click', open);
  // Escape: play the exit animation before closing.
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });
  // The panels fill the dialog, so a click on the dialog itself is a click on the backdrop.
  dialog.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target === dialog || target.closest('[data-close]')) close();
  });
});
