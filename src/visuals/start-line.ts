import type { T4 } from '../data/schema';
import { deductibleEach, deductibleYear, rs } from '../lib/engine';
import { C, label, move, office, person, show, text, words, wrap, type Visual } from './kit';

/* Bills are blocks. Only the part above the start line is paid by the company. */
const t = (...x: [string, string, string, string]): T4 => x;
const LAKH = 100000;
const GROUND = 222;
const white = words.replace(C.ink, '#fff');
const part = (name: string, fill: string) => `<rect data-p="${name}" x="-42" width="84" height="26" fill="${fill}" class="grow"/>`;
const block = (i: number) => `<g data-p="g${i}">${part('r' + i, C.red)}${part('b' + i, C.blue)}<g data-p="t${i}"><text y="5" ${white} data-p="a${i}"></text></g></g>`;
const scene = (n: number) => wrap(`${person(46, 254, { top: '#ff7a1a', long: true, s: 1 })}${office(470, 254, 1.05)}
<g data-p="line"><path d="M88 0H424" stroke-width="4" stroke-dasharray="10 8"/>${label(136, -10, t('Start line', 'आरंभ रेखा', 'स्टार्ट लाइन', 'Start line'), words)}<text x="136" y="20" ${words} data-p="lt"></text></g>${Array.from({ length: n }, (_, i) => block(i)).join('')}`);

type Part = (name: string) => SVGElement;
const draw = (p: Part, max: number, bills: number[], line: number, px: number, stacked: boolean) => {
  let base = 0;
  for (let i = 0; i < max; i++) {
    const bill = bills[i] ?? 0;
    const from = stacked ? base : 0;
    const x = stacked ? 270 : 220 + i * 110;
    const red = Math.max(0, Math.min(from + bill, line) - from);
    const y = (lakh: number) => GROUND - lakh * px;
    const blue = bill - red;
    const bar = (name: string, top: number, size: number) => { move(p(name + i), x, y(top)); p(name + i).style.height = `${size * px}px`; show(p(name + i), size > 0); };
    bar('r', from + red, red); bar('b', from + bill, blue);
    /* the amount sits in the bigger part, so the line never runs through it */
    move(p('t' + i), x, y(red > blue ? from + red / 2 : from + red + blue / 2)); text(p('a' + i), rs(bill * LAKH)); show(p('g' + i), bill > 0);
    base += bill;
  }
  move(p('line'), 0, GROUND - line * px); text(p('lt'), rs(line * LAKH));
};
const times = (n: number, b: number) => Array<number>(n).fill(b);
const rupees = (bills: number[]) => bills.map((b) => b * LAKH);
const count = (n: number) => ({ v: n, t: t(String(n), String(n), String(n), String(n)) });

export const deductible: Visual = {
  alt: t('Hospital bills of one year stacked like blocks. A line shows how much you pay first. The company pays the part above the line.', 'एक वर्ष के अस्पताल बिल ईंटों की तरह एक के ऊपर एक। रेखा बताती है कि पहले आप कितना देंगे। रेखा से ऊपर का भाग कंपनी देती है।', 'एक साल के हॉस्पिटल बिल, ईंटों की तरह एक के ऊपर एक। लाइन तक का पैसा आपका, लाइन के ऊपर का कंपनी का।', 'Ek saal ke hospital bill, eenton ki tarah ek ke upar ek. Line tak ka paisa aapka, line ke upar ka company ka.'),
  state: { d: 3, n: 2 },
  controls: [
    { kind: 'slider', key: 'd', label: t('Deductible for the year', 'वर्ष का डिडक्टिबल', 'साल का डिडक्टिबल', 'Saal ka deductible'), min: 0, max: 5, step: 1, show: (v) => t(rs(v * LAKH), rs(v * LAKH), rs(v * LAKH), rs(v * LAKH)) },
    { kind: 'choice', key: 'n', label: t('Bills this year, ₹2,00,000 each', 'इस वर्ष के बिल, हर एक ₹2,00,000', 'इस साल के बिल, हर एक ₹2,00,000 का', 'Is saal ke bill, har ek ₹2,00,000 ka'), options: [1, 2, 3].map(count) },
  ],
  scene: scene(3),
  paint: (p, s) => draw(p, 3, times(s.n!, 2), s.d!, 28, true),
  out: (s) => {
    const line = s.d! * LAKH; const m = deductibleYear(rupees(times(s.n!, 2)), line); const all = rs(m.total); const l = rs(line);
    return { money: m, bad: m.you > 0, say: !line
      ? t('No deductible. The company pays covered bills from the first rupee.', 'डिडक्टिबल नहीं है। कंपनी मान्य बिल पहले रुपये से देती है।', 'डिडक्टिबल नहीं है। कवर वाले बिल कंपनी पहले रुपये से देती है।', 'Deductible nahi hai. Cover wale bill company pehle rupaye se deti hai.')
      : !m.company
        ? t(`This year's bills add up to ${all}. They have not gone above ${l}, so you pay all of it.`, `इस वर्ष के बिल मिलाकर ${all} हुए। ये ${l} से ऊपर नहीं गए, इसलिए पूरा भुगतान आप करेंगे।`, `इस साल के बिल मिलाकर ${all} हुए। ${l} से ऊपर नहीं गए, तो पूरा पैसा आपका।`, `Is saal ke bill milakar ${all} hue. ${l} se upar nahi gaye, toh poora paisa aapka.`)
        : t(`This year's bills add up to ${all}. The first ${l} is yours. The company pays the rest.`, `इस वर्ष के बिल मिलाकर ${all} हुए। पहले ${l} आप देंगे। शेष कंपनी देगी।`, `इस साल के बिल मिलाकर ${all} हुए। पहले ${l} आपके। बाकी कंपनी देगी।`, `Is saal ke bill milakar ${all} hue. Pehle ${l} aapke. Baaki company degi.`) };
  },
  demo: [{ d: 3, n: 1 }, { d: 3, n: 2 }, { d: 3, n: 3 }, { d: 0, n: 3 }],
};

const LINE = 5;
const second = (kind: 0 | 1, demo: Visual['demo']): Visual => ({
  alt: t('Two hospital bills and a start line. In a top-up each bill stands alone. In a super top-up the bills stand on top of each other and cross the line.', 'दो अस्पताल बिल और एक आरंभ रेखा। टॉप-अप में हर बिल अलग खड़ा है। सुपर टॉप-अप में बिल एक के ऊपर एक रखकर रेखा पार करते हैं।', 'दो हॉस्पिटल बिल और एक स्टार्ट लाइन। टॉप-अप में हर बिल अलग खड़ा है। सुपर टॉप-अप में बिल एक के ऊपर एक चढ़कर लाइन पार करते हैं।', 'Do hospital bill aur ek start line. Top-up mein har bill alag khada hai. Super top-up mein bill ek ke upar ek chadhkar line paar karte hain.'),
  who: [t('Second policy pays', 'दूसरी पॉलिसी देगी', 'दूसरी पॉलिसी देगी', 'Doosri policy degi'), t('First policy or you', 'पहली पॉलिसी या आप', 'पहली पॉलिसी या आप', 'Pehli policy ya aap')],
  state: { k: kind, b: 4 },
  controls: [
    { kind: 'choice', key: 'k', label: t('Second policy', 'दूसरी पॉलिसी', 'दूसरी पॉलिसी', 'Doosri policy'), options: [{ v: 0, t: t('Top-up', 'टॉप-अप', 'टॉप-अप', 'Top-up') }, { v: 1, t: t('Super top-up', 'सुपर टॉप-अप', 'सुपर टॉप-अप', 'Super top-up') }] },
    { kind: 'slider', key: 'b', label: t('2 hospital stays this year. Bill each time', 'इस वर्ष 2 बार भर्ती। हर बार का बिल', 'इस साल 2 बार एडमिट। हर बार का बिल', 'Is saal 2 baar admit. Har baar ka bill'), min: 2, max: 7, step: 1, show: (v) => t(rs(v * LAKH), rs(v * LAKH), rs(v * LAKH), rs(v * LAKH)) },
  ],
  scene: scene(2),
  paint: (p, s) => draw(p, 2, times(2, s.b!), LINE, 13, !!s.k),
  out: (s) => {
    const bills = rupees(times(2, s.b!)); const l = rs(LINE * LAKH); const m = (s.k ? deductibleYear : deductibleEach)(bills, LINE * LAKH); const one = rs(bills[0]!); const all = rs(m.total);
    return { money: m, bad: !m.company, say: s.k
      ? m.company
        ? t(`The super top-up adds the whole year: ${all}. It pays the part above ${l}.`, `सुपर टॉप-अप पूरे वर्ष के बिल जोड़ता है: ${all}। ${l} से ऊपर का भाग वह देता है।`, `सुपर टॉप-अप पूरे साल के बिल जोड़ता है: ${all}। ${l} के ऊपर का पैसा वो देता है।`, `Super top-up poore saal ke bill jodta hai: ${all}. ${l} ke upar ka paisa woh deta hai.`)
        : t(`The year's total is ${all}. It has not gone above ${l}, so the super top-up has not started yet.`, `वर्ष का कुल बिल ${all} है। यह ${l} से ऊपर नहीं गया, इसलिए सुपर टॉप-अप अभी शुरू नहीं हुआ।`, `साल का टोटल ${all} है। ${l} से ऊपर नहीं गया, तो सुपर टॉप-अप अभी चालू नहीं हुआ।`, `Saal ka total ${all} hai. ${l} se upar nahi gaya, toh super top-up abhi chaalu nahi hua.`)
      : m.company
        ? t(`The top-up looks at each bill alone. ${one} is above ${l}, so it pays the part above the line.`, `टॉप-अप हर बिल को अलग देखता है। ${one}, ${l} से ऊपर है, इसलिए रेखा से ऊपर का भाग वह देता है।`, `टॉप-अप हर बिल को अलग देखता है। ${one} का बिल ${l} से ऊपर है, तो लाइन के ऊपर का पैसा वो देता है।`, `Top-up har bill ko alag dekhta hai. ${one} ka bill ${l} se upar hai, toh line ke upar ka paisa woh deta hai.`)
        : t(`The top-up looks at each bill alone. ${one} does not go above ${l}, so it pays nothing.`, `टॉप-अप हर बिल को अलग देखता है। ${one}, ${l} से ऊपर नहीं जाता, इसलिए वह कुछ नहीं देता।`, `टॉप-अप हर बिल को अलग देखता है। ${one} का बिल ${l} से ऊपर नहीं गया, तो वो कुछ नहीं देता।`, `Top-up har bill ko alag dekhta hai. ${one} ka bill ${l} se upar nahi gaya, toh woh kuch nahi deta.`) };
  },
  demo,
});
export const topup = second(0, [{ k: 0, b: 4 }, { k: 0, b: 7 }, { k: 1, b: 4 }]);
export const supertopup = second(1, [{ k: 1, b: 2 }, { k: 1, b: 4 }, { k: 1, b: 7 }, { k: 0, b: 4 }]);
