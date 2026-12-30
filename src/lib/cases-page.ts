import { cases } from './cases';
const box = document.getElementById('cases')!, { jump } = cases(box), now = () => jump(decodeURIComponent(location.hash.slice(1)));
addEventListener('hashchange', now); now();
// The same link again: the address does not change, so there is no hashchange.
box.addEventListener('click', (e) => { const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); now(); } });
