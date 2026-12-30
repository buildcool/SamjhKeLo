/** Finds the important lines in the text of a policy paper. It only finds words; it never says whether a policy is good. */
export interface Rule { id: string; find: RegExp; /** Words that make a line the real condition and not a passing mention. */ best: RegExp; /** Words that show it is about something else. */ not?: RegExp; /** The surest sign of the real line. */ key?: RegExp }
export interface Found { id: string; page: number; line: string; score: number }
const num = /₹|\brs\.?\s?\d|\binr\b|\d+\s?%|\d+ ?(days|months|years|hours|lakhs?|lacs?|crores?)\b/i;

export const RULES: Rule[] = [
  { id: 'room-rent', find: /room (rent|category|type)|room accommodation|single private/i, best: /\d\s?%|per day|private|shared|pro-?rat|proportion|any room|up ?to|no (limit|capping)/i },
  { id: 'co-pay', find: /\bco-?\s?pay(ment|s)?\b/i, best: /\d+\s?%/i },
  { id: 'deductible', find: /\bdeductible\b/i, best: /₹|\brs\.?\s?\d|\binr\b|aggregate|each and every|per policy year|will be liable|exceed/i },
  { id: 'old-illness', find: /pre-?\s?existing/i, best: /\d+ (continuous )?months|until the expiry|waiting/i, key: /until the expiry|covered after|shall be excluded/i, not: /baby|new-?\s?born/i },
  { id: 'waiting-period', find: /(specified|specific|listed) (disease|illness|condition|ailment|procedure)|initial wait|first 30 days|within 30 days from|30[- ]days? waiting/i, best: /\d+ (continuous )?(days|months)|excluded|waiting/i, key: /(listed|specified) .{0,80}until the expiry|named ailments/i, not: /receipt of|baby|new-?\s?born|discrepancy/i },
  { id: 'small-limits', find: /sub-?\s?limits?\b|cataract|joint replacement|disease[- ]wise limit/i, best: /₹|\brs\.?\s?\d|\binr\b|\d\s?%|up ?to|per eye|maximum|limit/i, key: /cataract.{0,80}(up ?to|₹|\brs\b|\binr\b|limit)|following sub-?\s?limits/i, not: /for example|not be applicable/i },
  { id: 'not-covered', find: /non-?\s?payable|consumables?\b|list[- ](i|1)\b|items .{0,30}not (covered|payable)|expenses not covered/i, best: /not (be )?(covered|payable|paid|pay)|will (cover|pay)|exclud|annexure/i },
  { id: 'before-after', find: /pre-?\s?(and post-?\s?)?hospitali[sz]ation|post-?\s?hospitali[sz]ation|\d+ days (before|prior to|immediately before)/i, best: /\d+ days/i, not: /renewal|migrat|port(ing|ability)|notice|withdrawn|expiry of the policy/i },
  { id: 'refill', find: /\b(restor(e|ation)|recharge|reinstate(ment)?|refill)\b|\breassure\+? is triggered/i, best: /sum insured|unlimited|once|same illness|subsequent claim|\d+\s?%/i, key: /unlimited|will restore|is reinstated|once in a policy year/i, not: /shall not be considered/i },
  { id: 'bonus', find: /cumulative bonus|no[- ]claims? bonus|carr(y|ies) forward|booster/i, best: /\d+\s?%|\d+ times|maximum|up ?to|reduc|decreas/i, key: /(increase|enhance|cumulative|carr(y|ies) forward).{0,120}(\d+\s?%|times)|\d+\s?%.{0,40}(bonus|for every claim free)/i },
  { id: 'maternity', find: /matern(al|ity)|child ?birth|new-?\s?born/i, best: /\d+ months|exclud|₹|\binr\b|limit|not covered|waiting/i },
  { id: 'loading', find: /\bloading\b/i, best: /\d+\s?%|renewal|premium/i, key: /maximum .{0,40}loading/i },
  { id: 'city-zone', find: /\bzone\b|zonal|city of residence/i, best: /\d+\s?%|premium|co-?pay/i },
  { id: 'five-year-rule', find: /moratorium|sixty continuous months|60 continuous months|contestable/i, best: /sixty|60|fraud/i },
  { id: 'health-check', find: /(preventive |annual |yearly )?health check-?\s?-?\s?ups?\b|preventive check-?\s?ups?/i, best: /once|every|cashless|\d\s?%|₹|\brs\.?\s?\d|\binr\b|maximum|carried forward/i, key: /once (in a|in every|every|per|during a) policy year|once every|carried forward|every policy year|up ?to .{0,30}(%|₹|\brs\b|\binr\b)/i, not: /will not apply|not be applicable|exclu|co-?\s?pay|deductible|vaccination/i },
  { id: 'late', find: /within (24|48|72|\d+) (hours|days) (of|from|after) .{0,60}(admission|hospitali|discharge|occurrence)|notified .{0,60}hours|claim must be (filed|submitted)/i, best: /\d+ (hours|days)/i, key: /notif|inform|intimat|claim must|shall be submitted|prior to/i, not: /relapse|death|post-?\s?hospitali|receipt of the policy|medical expenses/i },
  { id: 'disclosure', find: /mis-?\s?representation|non-?\s?disclosure/i, best: /void|forfeit|cancel|reject|repudiat/i },
];

/** The same search for a term plan. The ids are lessons about life insurance. */
export const LIFE_RULES: Rule[] = [
  { id: 'life-cover', find: /sum assured (on|payable on) death|death benefit|basic sum assured/i, best: /highest|higher of|105\s?%|times|₹|\brs\.?\s?\d/i, key: /(highest|higher|maximum) of/i, not: /surrender|suicide|terminal|on maturity|accidental/i },
  { id: 'not-paid', find: /suicide/i, best: /12 months|twelve|80\s?%/i, key: /within (12|twelve)/i },
  { id: 'missed-payment', find: /grace period/i, best: /(30|thirty|15|fifteen).{0,12}days/i, key: /(15|fifteen).{0,60}(monthly|days)|(30|thirty).{0,12}days/i },
  { id: 'revival', find: /\breviv(al|e|ed)\b|reinstate(ment|d)?/i, best: /(5|five).{0,8}years|years from|interest|evidence|good health/i, key: /(within|period of) .{0,60}years/i, not: /in question|suicide|ground of fraud|duplicate/i },
  { id: 'three-years', find: /section 45|three years from|3 years from|called in question/i, best: /(three|3) years|question/i, key: /no policy .{0,60}in question|after the expiry of (three|3)/i, not: /ground of fraud|penalty/i },
  { id: 'tell-truth', find: /mis-?\s?statement of age|age .{0,30}(incorrect|misstated|mis-stated)|non-?\s?disclosure|material (fact|information)/i, best: /void|cancel|repudiat|adjust|correct|reduc/i },
  { id: 'nominee', find: /\bnomin(ee|ation)\b/i, best: /section 39|sec\.? 39|minor|appointee/i, key: /section 39|sec\.? 39/i, not: /name of nominee|assignee|<</i },
  { id: 'assignment', find: /\bassignment\b/i, best: /section 38|transfer|notice/i, key: /section 38/i, not: /prefer a claim|refusal/i },
  { id: 'return-days', find: /free[- ]?look/i, best: /(30|thirty).{0,12}days/i, key: /(30|thirty).{0,12}days.{0,160}(return|cancel|receipt)/i, not: /is over/i },
  { id: 'stop-early', find: /surrender (value|benefit)|unexpired risk|surrender/i, best: /\d\s?%|no .{0,20}(value|benefit)|payable|premiums? paid/i, key: /no surrender|surrender value (shall|will) not|\d\s?%.{0,80}(unexpired|premium)/i, not: /suicide|date of death|nominee|staggered/i },
  { id: 'smart-exit', find: /(smart|special|zero cost|early) exit|exit (value|option|benefit)|cancel.{0,40}refund of (total )?premium/i, best: /year|premium|refund|return/i, key: /(total|all) premiums? paid/i, not: /free[- ]?look/i },
  { id: 'return-premium', find: /return of premium|survival benefit|maturity benefit/i, best: /100\s?%|total premiums?|no .{0,30}(payable|benefit)|not payable|premiums? paid/i },
  { id: 'accident-cover', find: /accidental death|accident benefit|due to (an )?accident/i, best: /additional|within (180|120|90)|exclu|days/i, key: /within .{0,20}(180|120|90) days/i },
  { id: 'serious-illness', find: /critical illness/i, best: /(90|ninety|180) days|waiting|surviv|first diagnos|list/i, key: /waiting period|surviv/i },
  { id: 'terminal-illness', find: /terminal(ly)? ill(ness)?/i, best: /(6|six|12|twelve) months|accelerat|payable|paid|advance/i, key: /death within|lead to death|within (6|six|12|twelve) months/i },
  { id: 'premium-waiver', find: /waiver of (all )?(future )?premium|premiums? .{0,30}waived/i, best: /disab|critical|permanent|accident/i },
  { id: 'payout', find: /(monthly|level|increasing) income|instal?ments?.{0,40}(death|claim|nominee)|lump ?-?sum/i, best: /death|nominee|claimant|year|month/i, key: /(months|years)/i, not: /premium instal/i },
  { id: 'family-claim', find: /(intimat|claim).{0,80}(death certificate|within \d+ days)|documents .{0,60}death claim|death certificate/i, best: /within|claimant|original|submitted|required/i, key: /death claim|death certificate/i, not: /assign|refusal|accident|recover|refund|endors/i },
];

const clean = (s: string) => s.replace(/[\u0000-\u001f\u00a0]+/g, ' ').replace(/\s+/g, ' ').trim();
/** The sentence around a match, cut at a full stop or a new numbered point, never longer than 340 letters. */
export const around = (text: string, at: number, len: number): string => {
  const before = text.slice(Math.max(0, at - 160), at), after = text.slice(at + len, at + len + 180);
  const starts = [...(before + text.slice(at, at + 1)).matchAll(/[.;:•●▪]\s+(?=[A-Z(\d•])|\s(?=\(?[a-z0-9ivx]{1,4}[).]\s)/g)]; const s = starts.length ? starts[starts.length - 1]!.index! + 1 : at > 160 ? before.indexOf(' ') + 1 : 0;
  const e = after.search(/[.;](\s+[A-Z(•]|\s*$)|[•●▪]/); let end = e >= 0 ? e + 1 : after.length;
  if (e < 0 && after.length === 180) end = after.lastIndexOf(' ');
  return clean(before.slice(s) + text.slice(at, at + len) + after.slice(0, end)).replace(/^[-–•●▪.,;:)\s]+/, '');
};
export const scan = (pages: readonly string[], rules: readonly Rule[] = RULES): Found[] => {
  const out: Found[] = [];
  for (const r of rules) {
    let top: Found | undefined;
    pages.forEach((raw, i) => {
      const t = clean(raw);
      for (const m of t.matchAll(new RegExp(r.find.source, 'gi'))) {
        const line = around(t, m.index, m[0].length);
        if (line.length < 25) continue;
        const words = line.split(' ').length;
        const score = 1 + (r.best.test(line) ? 4 : 0) + (num.test(line) ? 2 : 0) + (r.key?.test(line) ? 3 : 0) - (r.not?.test(line) ? 6 : 0) - (/\bmeans\b|definition/i.test(line) ? 2 : 0) - (words < 7 ? 2 : 0) - (/\.{4,}|table of contents|index/i.test(line) ? 5 : 0);
        if (!top || score > top.score) top = { id: r.id, page: i + 1, line, score };
      }
    });
    if (top && top.score >= 5) out.push(top);
  }
  return out;
};
/** Fewer than 200 letters in the whole file means photos of pages, which this reader cannot read. */
export const isScanned = (pages: readonly string[]): boolean => pages.join('').replace(/\s/g, '').length < 200;
