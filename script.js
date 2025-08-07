// Reserved for interactivity

console.log("Resume Loaded");

  document.getElementById('comment-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your comment!');
    this.reset();
  });

  document.getElementById('download-resume').addEventListener('click', function () {
  // Create a temporary link element
  const link = document.createElement('a');
  link.href = 'resume.pdf'; // Make sure resume.pdf is in the same folder
  link.download = 'Yamson_Resume.pdf';
  link.click();
});

document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if (email && message) {
    alert(`Thank you! Your message has been sent.\n\nEmail: ${email}\nMessage: ${message}`);
    this.reset();
  } else {
    alert('Please fill out both fields before sending.');
  }
});