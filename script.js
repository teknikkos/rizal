document.addEventListener('DOMContentLoaded', function(){
  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Timeline button functionality
  const timelineBtn = document.getElementById('timelineBtn');
  if (timelineBtn) {
    timelineBtn.addEventListener('click', () => {
      document.getElementById('timeline').scrollIntoView({behavior:'smooth'});
    });
  }

  // Travel tiles hover effects and interactions
  const tileItems = document.querySelectorAll('.tile-item');
  tileItems.forEach((tile, index) => {
    tile.addEventListener('mouseenter', () => {
      // Add subtle scale effect on hover
      tile.style.transform = 'scale(1.05) translateY(-5px)';
    });
    
    tile.addEventListener('mouseleave', () => {
      // Reset transform
      tile.style.transform = '';
    });

    // Add click functionality to tiles
    tile.addEventListener('click', () => {
      // Scroll to travels section when tile is clicked
      document.getElementById('travels').scrollIntoView({behavior:'smooth'});
    });
  });

  // Journey route stops interactions
  const journeyStops = document.querySelectorAll('.stop');
  journeyStops.forEach((stop, index) => {
    stop.addEventListener('click', () => {
      // Remove active class from all stops
      journeyStops.forEach(s => s.classList.remove('active'));
      // Add active class to clicked stop
      stop.classList.add('active');
      
      // Show location details (you can expand this)
      const location = stop.dataset.location;
      console.log(`Clicked on ${location}`);
      
      // Animate the route line up to this point
      animateRouteTo(index);
    });
  });

  // Function to animate route line
  function animateRouteTo(stopIndex) {
    const routeLine = document.querySelector('.route-line');
    const percentage = (stopIndex / (journeyStops.length - 1)) * 100;
    routeLine.style.background = `linear-gradient(to right, 
      var(--primary) 0%, 
      var(--accent) ${percentage}%, 
      rgba(255,68,68,0.3) ${percentage}%, 
      rgba(255,68,68,0.1) 100%)`;
  }

  // Travel cards animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe travel cards for animation
  const travelCards = document.querySelectorAll('.travel-card');
  travelCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
  });

  // Journey stops animation on scroll
  const journeyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const stops = entry.target.querySelectorAll('.stop');
        stops.forEach((stop, index) => {
          setTimeout(() => {
            stop.style.opacity = '1';
            stop.style.transform = 'translateY(0)';
          }, index * 200);
        });
      }
    });
  }, observerOptions);

  const journeySection = document.querySelector('.journey-map');
  if (journeySection) {
    // Initially hide stops
    journeyStops.forEach(stop => {
      stop.style.opacity = '0';
      stop.style.transform = 'translateY(20px)';
      stop.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    journeyObserver.observe(journeySection);
  }

  // Add parallax effect to travel tiles
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = scrolled * 0.5;
    
    tileItems.forEach((tile, index) => {
      const speed = 0.2 + (index * 0.1);
      tile.style.transform = `translateY(${parallax * speed}px)`;
    });
  });

  // Enhanced typing effect for hero text
  const heroTitle = document.querySelector('.hero h2');
  if (heroTitle) {
    const text = heroTitle.innerHTML;
    heroTitle.innerHTML = '';
    let i = 0;
    
    function typeWriter() {
      if (i < text.length) {
        heroTitle.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }
    
    // Start typing effect after a delay
    setTimeout(typeWriter, 800);
  }

  // Add mouse trail effect (optional enhancement)
  let mouseTrail = [];
  document.addEventListener('mousemove', (e) => {
    mouseTrail.push({x: e.clientX, y: e.clientY, time: Date.now()});
    
    // Remove old trail points
    mouseTrail = mouseTrail.filter(point => Date.now() - point.time < 1000);
  });
});
