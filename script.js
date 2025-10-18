// Smooth scroll for menu links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Contact button alert
document.getElementById("contactBtn").addEventListener("click", () => {
  alert("Thanks for reaching out! You can email me at mp.elango@outlook.in");
});