// Small page tweaks from Shannon's Dec 28 comments, kept apart from app.js.
// The Suggested changes section is hidden, so the thank-you after a plan change says what happens instead.
(() => {
  const msg = document.getElementById('quick-msg');
  if (!msg) return;
  const OLD = 'Suggested changes on the plan below';
  new MutationObserver(() => {
    if (msg.textContent.includes(OLD)) msg.textContent = 'Thanks! I\u2019ll look at that change and update the plan. \u{1F338}';
  }).observe(msg, { childList: true, characterData: true, subtree: true });
})();
