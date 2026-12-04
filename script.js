const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));
    document.getElementById('year').textContent = new Date().getFullYear();

    document.getElementById('bookingForm').addEventListener('submit', function(event) {
      event.preventDefault();
      const data = new FormData(this);
      const message = [
        'Hello Apex Home Services, I would like to book a service.',
        '',
        'Name: ' + data.get('name'),
        'Phone: ' + data.get('phone'),
        'Service: ' + data.get('service'),
        'Preferred date: ' + (data.get('date') || 'Not specified'),
        'Area / Address: ' + data.get('address'),
        'Requirement: ' + (data.get('message') || 'Not specified')
      ].join('\n');
      window.open('https://wa.me/918863838897?text=' + encodeURIComponent(message), '_blank', 'noopener');
    });
