"""Reads lines.json and writes one wav per line, with the free Kokoro voice (Apache-2.0).
Usage: python voice.py <folder with kokoro.onnx and voices.bin> <work folder> [lesson ids]"""
import json, re, sys, os
import soundfile as sf
from kokoro_onnx import Kokoro
N = "शून्य एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस चालीस इकतालीस बयालीस तैंतालीस चौवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उनासी अस्सी इक्यासी बयासी तिरासी चौरासी पचासी छियासी सत्तासी अट्ठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पचानवे छियानवे सत्तानवे अट्ठानवे निन्यानवे".split()
assert len(N) == 100
def num(n):
    out = []
    for size, name in ((10**7, "करोड़"), (10**5, "लाख"), (1000, "हज़ार"), (100, "सौ")):
        if n >= size: out += [num(n // size), name]; n %= size
    if n or not out: out.append(N[n])
    return " ".join(out)
LETTERS = {"IRDAI": "आई आर डी ए आई", "RBI": "आर बी आई", "OTP": "ओ टी पी", "PIN": "पिन", "UPI": "यू पी आई", "FD": "एफ डी", "ICU": "आई सी यू", "MRP": "एम आर पी", "CBI": "सी बी आई", "NABL": "एन ए बी एल", "apk": "ए पी के", "OPD": "ओ पी डी", "MRI": "एम आर आई", "AYUSH": "आयुष", "TPA": "टी पी ए", "CIS": "सी आई एस", "UIN": "यू आई एन", "GST": "जी एस टी", "HR": "एच आर", "EMI": "ई एम आई", "MWP": "एम डब्ल्यू पी", "premium payment term": "प्रीमियम पेमेंट टर्म", "policy term": "पॉलिसी टर्म", "single": "सिंगल", "A": "ए", "B": "बी", "C": "सी", "D": "डी", "E": "ई"}

def say(t):
    t = re.sub(r"\s*\([^)]*\)", "", t).replace("bimabharosa.irdai.gov.in", "बीमा भरोसा डॉट आई आर डी ए आई डॉट गव डॉट इन").replace("ID", "आई डी").replace("Exclusions", "एक्सक्लूज़न्स")
    for a, b in LETTERS.items():
        t = re.sub(rf"(?<![A-Za-z]){a}(?![A-Za-z])", b, t)
    t = re.sub(r"(?<![₹,\d])\b(1930|1915|1947|1600|140|112|14555|14448|155255|12345)\b(?!%)", lambda m: " ".join(N[int(c)] for c in m[1]), t)
    t = re.sub(r"(\d+)x", lambda m: num(int(m[1])) + " एक्स", t)
    t = re.sub(r"\b(20\d\d)-(\d\d)\b(?!-)", lambda m: num(int(m[1])) + " " + num(int(m[2])), t)
    t = re.sub(r"(\d+)-(\d+)", lambda m: num(int(m[1])) + " से " + num(int(m[2])), t)
    t = re.sub(r"(\d+)\.(\d)", lambda m: num(int(m[1])) + " दशमलव " + num(int(m[2])), t)
    t = re.sub(r"₹([\d,]+)( लाख| करोड़)?", lambda m: num(int(m[1].replace(",", ""))) + (m[2] or "") + " रुपये", t)
    t = re.sub(r"(\d+)%", lambda m: num(int(m[1])) + " परसेंट", t)
    return re.sub(r"\d+", lambda m: num(int(m[0])), t)
if __name__ == "__main__":
    assert num(156667) == "एक लाख छप्पन हज़ार छह सौ सड़सठ" and say("₹75,000") == "पचहत्तर हज़ार रुपये"
    assert say("1930 पर") == "एक नौ तीन शून्य पर" and say("₹140") == "एक सौ चालीस रुपये"
    assert say("18-35 का 3.7 गुना (SI)") == "अठारह से पैंतीस का तीन दशमलव सात गुना"
    model, work, *only = sys.argv[1:]
    k = Kokoro(f"{model}/kokoro.onnx", f"{model}/voices.bin")
    for name, lines in json.load(open(f"{work}/lines.json", encoding="utf8")).items():
        if only and name not in only: continue
        for i, line in enumerate(lines):
            s, r = k.create(say(line), voice="hf_alpha", speed=0.95, lang="hi")
            sf.write(f"{work}/{name}-{i}.wav", s, r)
