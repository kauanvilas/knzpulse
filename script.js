const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.section, .hero').forEach(el => { el.classList.add('reveal'); io.observe(el); });
