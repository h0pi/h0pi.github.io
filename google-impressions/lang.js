// Bosnian by default, English on request (?lang=en or the button). The choice is remembered.
const store = { get(){ try { return localStorage.getItem('lang'); } catch { return null; } }, set(v){ try { localStorage.setItem('lang', v); } catch {} } };
const asked = new URLSearchParams(location.search).get('lang');
let lang = [asked, store.get()].find(l => l === 'bs' || l === 'en') || 'bs';
function setLang(l){
  lang = l; store.set(l);
  document.documentElement.lang = l;
  const t = document.querySelector('title'); if (t && t.dataset[l]) document.title = t.dataset[l];
  dispatchEvent(new Event('lang'));
}
setLang(lang);
addEventListener('DOMContentLoaded', () => {
  document.getElementById('lang').onclick = () => setLang(lang === 'bs' ? 'en' : 'bs');
  setLang(lang);
});
for (const n of ['pagereveal', 'pageswap']) addEventListener(n, e => e.viewTransition?.ready.catch(() => {}));      // a skipped page fade is not an error
