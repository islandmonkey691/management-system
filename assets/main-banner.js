/* Shared Student Life main-banner photos for every campus page. */
(() => {
  const hero = document.querySelector('main > .hero, .hero');
  if (!hero) return;
  const db = window.studentLifeSupabase;
  if (!db) return;
  const apply = (photos) => {
    const urls = (photos || []).map(row => {
      try { const u = new URL(row.image_url); return /^https?:$/.test(u.protocol) ? u.href : null; }
      catch { return null; }
    }).filter(Boolean);
    if (!urls.length) return;
    let index = 0;
    const show = () => {
      hero.style.backgroundImage =
        'linear-gradient(105deg,rgba(3,23,41,.84),rgba(4,35,57,.62) 52%,rgba(2,24,42,.78)),url("' +
        urls[index] + '")';
      hero.style.backgroundSize = 'cover';
      hero.style.backgroundPosition = 'center';
    };
    show();
    if (urls.length > 1) window.setInterval(() => { index = (index + 1) % urls.length; show(); }, 6500);
  };
  db.from('student_life_photos')
    .select('image_url,display_order')
    .eq('is_published', true)
    .eq('show_on_main_banner', true)
    .order('display_order', { ascending: true })
    .limit(8)
    .then(({ data, error }) => {
      if (error) { console.error('Main banner photos could not load:', error); return; }
      apply(data);
    })
    .catch(error => console.error('Main banner photos could not load:', error));
})();
