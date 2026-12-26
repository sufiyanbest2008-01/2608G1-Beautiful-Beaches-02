// Feedback form: keeps a local draft and opens the visitor's email app.
// A shared inbox/database requires a server-side form service.
const TEAM_EMAIL = 'sufiyan.best2008@gmail.com';
const feedbackForm = document.getElementById('feedbackForm');
feedbackForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(feedbackForm);
  const feedback = { name: data.get('name'), email: data.get('email'), topic: data.get('topic'), message: data.get('message'), submittedAt: new Date().toISOString() };
  try {
    const saved = JSON.parse(localStorage.getItem('bob-feedback-drafts') || '[]');
    saved.push(feedback);
    localStorage.setItem('bob-feedback-drafts', JSON.stringify(saved));
  } catch (error) { /* Private browsing may block local storage; email handoff still works. */ }
  const subject = encodeURIComponent(`BeautyOfBeaches — ${feedback.topic}`);
  const body = encodeURIComponent(`Name: ${feedback.name}\nEmail: ${feedback.email}\n\n${feedback.message}`);
  document.getElementById('feedbackStatus').textContent = 'Your message is ready in your email application. Please send it there to reach the project team.';
  window.location.href = `mailto:${TEAM_EMAIL}?subject=${subject}&body=${body}`;
});
