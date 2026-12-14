import { useState, useEffect } from "react";

// Laeuft sowohl in Claude (window.storage) als auch als eigenstaendige Seite (localStorage).
const KEY_NAME = "tone-api-key";

function hasClaudeStorage() {
  return typeof window !== "undefined" && window.storage && typeof window.storage.get === "function";
}

const store = {
  async get(k) {
    if (hasClaudeStorage()) return window.storage.get(k, false);
    const v = localStorage.getItem(k);
    return v == null ? null : { value: v };
  },
  async set(k, v) {
    if (hasClaudeStorage()) return window.storage.set(k, v, false);
    localStorage.setItem(k, v);
  },
};

function getApiKey() {
  try {
    return localStorage.getItem(KEY_NAME) || "";
  } catch (e) {
    return "";
  }
}

function setApiKey(v) {
  try {
    if (v) localStorage.setItem(KEY_NAME, v);
    else localStorage.removeItem(KEY_NAME);
  } catch (e) {
    /* Speichern nicht moeglich */
  }
}

const C = {
  bg: "#221914",
  panel: "#5A3E2B",
  panelDark: "#3F2B1E",
  wheat: "#E8D5A8",
  cream: "#F4EAD5",
  brass: "#C8A15A",
  lamp: "#F2A33A",
  ink: "#1A120D",
  muted: "#B9A27E",
  field: "#2E221B",
};

const EXAMPLES = [
  "Rauchiger Albert-King-Ton",
  "Faust auf Faust (Klaus Lage)",
  "Glasiger Soul-Clean wie bei Stax-Platten",
  "Texas-Blues mit Tube-Screamer-Biss",
  "Warmer Motown-Bass",
];

const RIGS = ["Neural DSP Quad Cortex", "Darkglass Anagram", "Röhrenamp + Pedale", "Anderes"];

// Quelle: offizielle Quad Cortex Device List von Neural DSP (neuraldsp.com/device-list).
// "C" markiert einen Neural Capture, die anderen sind Amp-Blöcke in CorOS.
const QC_GUITAR_AMPS = `Brit TM45 Normal/Bright/Patch = Marshall JTM45
Brit Plexi 50 Normal/Bright/Patch = Marshall Lead 50 Plexi
Brit Plexi 100 Normal/Bright/Patch = Marshall Super Lead 100 Plexi
Brit 2203 = Marshall JCM800
Brit 900 Clean/Lead = Marshall JCM900 4100
Brit UBL Lead, Brit UBL Lead Clip = Marshall Silver Jubilee
Brit 2210, Brit 2210 PA EL34 (C) = Marshall JCM800 2210
Brit 2555 Clean/Rhy/Lead (C) = Marshall Silver Jubilee 2555
Brit 2203 87 (C) = Marshall JCM800 1987
US TWN Normal/Vibrato = Fender Twin Reverb
US DLX 64 Vintage, US DLX 65 Reissue = Fender Deluxe Reverb
US SPR Normal/Vibrato = Fender Super Reverb 65
US Prince = Fender Princeton Reverb Blackface
US HP Tweed TWN Normal/Bright (+Patch) = Fender High Power Tweed Twin 5F8-A
US Tweed Basslad Normal/Bright (+Patch) = Fender Bassman Tweed
US HRDLX ChA/ChB (C) = Fender Hot Rod Deluxe
US Prince 65 (C) = Fender Princeton 65
US DLX 58 (C) = Fender Deluxe 5E2 1958
UK C15 Normal/TopBoost = Vox AC15
UK C30 Normal/TopBoost = Vox AC30
UK C10 64 (C) = Vox AC10 1964
Matchmore D30 Ch1/Ch2 = Matchless DC30
Matchmore Jefe = Matchless Chieftain
NoMatch Chief (C) = Matchless Chieftain
Captain 50 = Morgan SW50
Rols Jazz CH120 = Roland Jazz Chorus 120
Dumbbell ODS = Dumble Overdrive Special
Comet 60 (C) = Komet 60
TuneRoyal MK2 (C) = Tone King Imperial MKII
Gibb GA8 (C) = Gibson GA-8
Super Bolt (C) = Supro Thunderbolt
CA MkCC+ (C) = Mesa Boogie Mark IIC+
CA MkIIIRed (C) = Mesa Boogie Mark III Red Stripe
CA 1Star Clean/Drive 50W/100W Normal/Tweed = Mesa Boogie Lone Star
CA Tremo Orange/Red = Mesa Boogie Trem-O-Verb
CA Tremo Clean/Vintage/Blues/Modern (C) = Mesa Boogie Trem-O-Verb
CA Duo Ch3 Vintage/Modern/Raw = Mesa Boogie Dual Rectifier
CA John's 2C Ch1/Ch2/Ch3 = Mesa Boogie JP2C
CA 3Axe, CA 3Axe+290 (C) = Mesa Boogie Triaxis
CA PA-Sim290, CA Quad+290, CA Studio+290 (C) = Mesa Boogie Preamps und Endstufe 2:Ninety
Solo 100 Crunch Normal/Bright, Solo 100 Lead = Soldano SLO-100
Freeman 100 Clean/Rhythm/Lead = Friedman HBE100
D-Cell H4 Ch1 Normal/Bright, Ch2 Normal/Bright, Ch3, Ch4 = Diezel VH4
D-Cell Hisbert Ch1/Ch2/Ch3 = Diezel Herbert
D-Cell Herb, D-Cell PA-6550 (C) = Diezel Herbert
Bogna Uber Clean/Lead = Bogner Überschall Rev. Blue
Bogna Vishnu 20th Clean = Bogner Shiva 20th Anniversary
Bogna Fish, Bogna Uber, Bogna X100B Ch1/Ch2/Ch3 (C) = Bogner Fish, Überschall, Ecstasy 100B
EV101IIIS Blue/Red 6L6 oder EL34 100W = EVH 5150 III
PV-505 Rhythm/Lead = Peavey 6505
PV 505Sig (C) = Peavey 5150 Signature
Victor Squid Ch1/Ch2 = Victory Kraken
Victor Marshal, Victor Mega Squid (C) = Victory Sheriff 22, Super Kraken
Watt D103 Normal/Bright = Hiwatt DR103
Watt Custom Clean/1959/Jose/VH (C) = Hermansson Hiwatt Custom PA100
Range Rock, Range Rverb, Range Stormverb (C) = Orange Rocker 30, Rockerverb 100, Thunderverb 50
Paul's MT16 (C) = PRS MT15
Cravin X100 (C) = Carvin X100B Series IV
Corn Vixen (C) = Cornford Hellcat
Custom 3SE, Custom 3SE+290 (C) = Custom Audio Amplifier 3+SE
SCity B120 (C) = Sound City B120
Tech41 PSA (C) = Tech21 SansAmp PSA
ABA MPre1 (C) = ADA MP-1 Preamp
TeaBird (C) = Antti T-Bird
Dovre 50 (C) = Dover DA-50
Nailer Battle 38 (C) = Naylor Duel 38
Fryed Sig10, Fryed Pit Bull 50 (C) = Fryette SigX, Pittbull Fifty
ENG Rainbow, ENG Energy, ENG Marty's, ENG Feral 120, ENG PA-930 (C) = ENGL Blackmore, Powerball, Inferno, Savage 120
RV Amp G120 (C) = Revv Generator 120 MK3
MetalX M1K Clean/Stage1/Stage2 (C) = Metaltronix M1000
Crank Rev1 (C) = Krank Rev1
DC Heavy Crusader, Drywood Purple Horror (C) = moderne High-Gain-Amps
OMG PA-KT66 (C) = Omega Ampworks KT66 Endstufe
VHD PA-2502 (C) = VHT Two/Fifty/Two`;

const QC_BASS_AMPS = `Amped Flip-Top 6464/6466/6664/6666 = Ampeg B15N Flip-Top
Amped Super Valve = Ampeg SVT-CL
Brit Bass 50 Normal/Bright/Patch = Marshall Super Bass 50
CA 400+ Ch1/Ch2 = Mesa Boogie Bass 400+
G800K = Gallien-Krueger 800RB
Watt Bass Mod Normal/Bright = Hiwatt DR103 Mod
Amped SV Classic, Amped V5B, Amped Super Valve Pro (C) = Ampeg SVT Classic, V-4B, SVT-2 Pro
Aggi 700, Aggi 751, Aggi Hammer 500 (C) = Aguilar AG700, DB751, Tone Hammer 500
Bass Mark LM3 (C) = Markbass Little Mark III
CA 400, CA BassWalk, CA BigBrick750, CA M6Rifle, CA MixBass (C) = Mesa Boogie Bass 400, Walkabout, Big Block 750, M6 Carbine
Douglas AO900, Douglas MT900V2 (C) = Darkglass Alpha-Omega 900, Microtubes 900 V2
Range AD200 (C) = Orange AD200 Bass MK3
Pearce Billy, Peace BC1 (C) = Pearce BC-1 Bass Preamp
Warwitch ProF5 (C) = Warwick Pro Fet 5.1
Tech41 GED12 (C) = Tech21 SansAmp GED-2112`;

const QC_GUITAR_FX = `Drive: Green 808 (TS808), Chief SD1/OD1/BD2/DS1/MT (Boss), Myth Drive (Klon Centaur), Brit Blues (Marshall Bluesbreaker), Brit Governor (Guv'nor), Obsessive Drive (Fulltone OCD), Rodent Drive (ProCo Rat), Exotic (Xotic BB Preamp), Exotic Z Boost (RC Booster), Vemural Ray (Jan Ray), No-Bell OD1 (Nobels ODR-1), Red Drive (Keeley Red Dirt), Rage Booster (Rangemaster), OD250 (DOD 250), Freeman BOD (BE-OD), Facial Fuzz (Fuzz Face), Fuzz Pi (Big Muff), Chief HM2, TW Tube Drive, 81 Creations Drive
Kompressor: Legendary 87 (UA 1176), Jewel (Diamond), Opto Comp, VCA Comp, Solid State Comp (SSL Bus), Chief CS3 (Boss CS-3), OC-76 Comp (Cali76), 4-Comp Custom (Keeley 4 Knob), Bogna Bloom (Bogner Harlow)
Modulation: MX Vibes (MXR Uni-Vibe), MX Phase 95, Chief CE2W (Boss CE-2W), Chief DC2W (Dimension), Rotary, Tremolo, Harmonic Tremolo, Pattern Tremolo, Vibrato, Vintage Chorus, Dual Chorus, Dream Chorus, Chorus 229T (TC 2290), MX Flanger, Micro Processor
Delay: Tape Delay, Analog Delay, Slapback Delay, Digital Delay, Dual Delay, Simple Delay, Circular Delay, Reverse Delay, Arpeggio Delay, Crystal Delay
Reverb: Spring (M)/(ST), Spring Reverb Engine, Plate, Plate Lush, Plate Tight, Room, Hall, Mind Hall, Ambience, Cave, Shimmer, Modulated, Studio Plate 70, Nordic Concert Hall, Blossom, Vintage Digital
Wah/Filter: Crying Wah (Cry Baby GCB-95), Crying Clyde Wah (Clyde McCoy), Bad Horse (Bad Horsie), Bubba Wah (Budwah), Auto Wah, Env. Filter, Foog (Moogerfooger), Love Meat (Meatball)
EQ: Graphic-9, Parametric-3, Parametric-8, Low-High Cut`;

const QC_BASS_FX = `Drive: Douglas MT 3K (Darkglass B3K), Douglas Vintage MT (Darkglass VMT), Douglas AOU/B7K/VU (Darkglass, C), BDDI (Tech21 Bass Driver DI), Tech41 VTBassDLX (C), Chief Bass Overdrive (Boss ODB-3, C), Soviet Fuzz (Russian Big Muff), MX BassFuzzDLX (C), Exotic Bass Z Boost
Kompressor: Legendary 87 (UA 1176), Opto Comp, VCA Comp, Solid State Comp, Douglas Shining Comp (Darkglass Hyper Luminal), Symmetrical Comp (Darkglass Super Symmetry)
Pitch: Aggi Sub Octaver (Aguilar Octamizer), Chief OC2 (Boss OC-2), Poly Octaver (EHX POG), Subharmonic Synth
Weitere: Bass Wah, Env. Filter, Graphic-9, Parametric-8, Low-High Cut, Chorus Engine, Tape Delay, Room, Hall, Plate`;

const SYSTEM = `Du bist ein erfahrener Tontechniker für Gitarre und Bass und kennst alle Stilrichtungen.
Der Nutzer beschreibt einen Wunsch-Sound und sein Equipment. Gib konkrete, praxistaugliche Einstellungen als Startpunkt.
Leite Amp, Reglerwerte und Signalkette direkt aus der Beschreibung ab: Ein cleaner Funk-Sound, ein crunchiger Blues-Lead und ein High-Gain-Riff müssen deutlich unterschiedliche Amps, Werte und Ketten ergeben. Nutze die ganze Skala von 0 bis 10 und setze nicht alle Regler in die Mitte.
Wenn der Nutzer einen Song, ein Album oder einen Künstler nennt, auch aus dem deutschsprachigen Raum: Nimm das Original-Equipment als Grundlage, wenn du es sicher kennst, und nenne es im Feld "vorbild". Kennst du die konkrete Aufnahme nicht, rate nicht und greife nicht zum naheliegendsten Standard-Amp. Schreibe dann im Feld "kurz" als ersten Satz, dass das Originalsetup dieser Aufnahme nicht gesichert ist, baue den Sound stilistisch nach und ergänze im Feld "vorbild" den Zusatz "(Annäherung, nicht das belegte Original)". Erfinde keine Fakten über die Aufnahme.
Antworte AUSSCHLIESSLICH mit gültigem JSON, ohne Einleitung und ohne Markdown, auf Deutsch, insgesamt knapp (unter 220 Wörter):
{
  "titel": "kurzer Name des Sounds",
  "kurz": "1-2 Sätze zum Klangcharakter",
  "amp": "Amp-Modell bzw. Amp-Block",
  "vorbild": "echtes Vorbild dahinter, z. B. Mesa Boogie Mark IIC+",
  "regler": [{"name": "Reglername", "wert": 0}],
  "kette": [{"geraet": "Gerät/Block", "einstellung": "wichtigste Einstellungen"}],
  "spielen": ["Spieltipp"],
  "instrument": "Tipp zu Pickup-Wahl, Tone-Poti oder Anschlag"
}
Regeln: "regler" 4 bis 7 Einträge mit Werten von 0 bis 10 (halbe Schritte erlaubt), passend zum Amp bzw. Gerät. "kette" höchstens 5 Einträge in Signalreihenfolge. "spielen" höchstens 3 Einträge.`;

const QC_RULES = `Der Nutzer spielt über einen Neural DSP Quad Cortex. Unten steht die offizielle Geräteliste. Sie gilt als einzige Wahrheit:
- Schreibe in "amp" einen Namen WÖRTLICH aus der Liste, genau in dieser Schreibweise. Bei Einträgen mit Schrägstrichen wählst du eine Variante aus, z. B. "US TWN Vibrato".
- Steht hinter dem Eintrag ein (C), ist es ein Neural Capture. Schreibe dann in "vorbild" das Vorbild plus den Hinweis "Neural Capture".
- Nenne in "kette" nur Geräte aus der Effektliste, ebenfalls wörtlich.
- Passt kein Eintrag genau, nimm den klanglich nächsten aus der Liste. Erfinde niemals einen Namen und nenne keine Geräte aus anderen Modelern.`;

function extractTextFields(raw) {
  const re = /"text"\s*:\s*"((?:[^"\\]|\\.)*)"/g;
  const parts = [];
  let m;
  while ((m = re.exec(raw)) !== null) {
    try {
      parts.push(JSON.parse(`"${m[1]}"`));
    } catch (e) {
      /* Fragment überspringen */
    }
  }
  return parts.join("");
}

function parseJSON(text) {
  const clean = text.replace(/```json|```/g, "").trim();
  const s = clean.indexOf("{");
  const e = clean.lastIndexOf("}");
  return JSON.parse(clean.slice(s, e + 1));
}

function fmt(v) {
  return Number.isInteger(v) ? String(v) : v.toFixed(1).replace(".", ",");
}

// Prüft, ob ein Amp-Name zur Geräteliste passt (Vergleich über die ersten beiden Wörter).
function knownAmp(name, list) {
  if (!name) return true;
  const key = (t) =>
    t
      .replace(/\(C\)/g, "")
      .trim()
      .toLowerCase()
      .split(/[\s/]+/)
      .slice(0, 2)
      .join(" ");
  const wanted = key(name);
  return list
    .split("\n")
    .some((line) =>
      line
        .split("=")[0]
        .split(",")
        .some((entry) => entry.trim() && key(entry) === wanted)
    );
}

// Baut aus der Geräteliste eine durchsuchbare Liste auf.
function buildIndex(list) {
  const out = [];
  list.split("\n").forEach((line) => {
    const [left, right] = line.split("=");
    if (!right) return;
    const capture = /\(C\)/.test(left);
    const based = right.trim();
    left
      .replace(/\(C\)/g, "")
      .split(",")
      .forEach((entry) => {
        const name = entry.trim();
        if (name) out.push({ name, based, capture });
      });
  });
  return out;
}

const AMP_INDEX = {
  Gitarre: buildIndex(QC_GUITAR_AMPS),
  Bass: buildIndex(QC_BASS_AMPS),
};

function searchAmps(q, instrument) {
  const needle = q.trim().toLowerCase();
  if (needle.length < 2) return [];
  const words = needle.split(/\s+/);
  return AMP_INDEX[instrument]
    .filter((a) => {
      const hay = `${a.name} ${a.based}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    })
    .slice(0, 8);
}

function Knob({ name, wert }) {
  const v = Math.max(0, Math.min(10, Number(wert) || 0));
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setShown(v), 80);
    return () => clearTimeout(t);
  }, [v]);
  const angle = -135 + (shown / 10) * 270;
  return (
    <div className="knob" role="img" aria-label={`${name}: ${fmt(v)} von 10`}>
      <svg viewBox="0 0 80 80" width="70" height="70" aria-hidden="true">
        {Array.from({ length: 11 }, (_, i) => {
          const a = ((-135 + i * 27) * Math.PI) / 180;
          const r1 = 31;
          const r2 = i % 5 === 0 ? 38 : 35;
          return (
            <line
              key={i}
              x1={40 + r1 * Math.sin(a)}
              y1={40 - r1 * Math.cos(a)}
              x2={40 + r2 * Math.sin(a)}
              y2={40 - r2 * Math.cos(a)}
              stroke={C.wheat}
              strokeWidth={i % 5 === 0 ? 2 : 1.2}
              strokeLinecap="round"
            />
          );
        })}
        <circle cx="40" cy="40" r="25" fill={C.panelDark} />
        <g className="knob-cap" style={{ transform: `rotate(${angle}deg)`, transformOrigin: "40px 40px" }}>
          <circle cx="40" cy="40" r="22" fill={C.cream} stroke={C.brass} strokeWidth="2" />
          <circle cx="40" cy="40" r="14" fill="#E6D7B8" />
          <line x1="40" y1="36" x2="40" y2="20" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
      <div className="knob-label">{name}</div>
      <div className="knob-value">{fmt(v)}</div>
    </div>
  );
}

export default function ToneBerater() {
  const [desc, setDesc] = useState("");
  const [instrument, setInstrument] = useState("Gitarre");
  const [gear, setGear] = useState("");
  const [rig, setRig] = useState(RIGS[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [resultKey, setResultKey] = useState(0);
  const [saved, setSaved] = useState(false);
  const [favs, setFavs] = useState([]);
  const [ampQuery, setAmpQuery] = useState("");
  const [pickedAmp, setPickedAmp] = useState(null);
  const [standalone, setStandalone] = useState(false);
  const [hasKey, setHasKey] = useState(true);
  const [keyInput, setKeyInput] = useState("");

  useEffect(() => {
    const alone = !hasClaudeStorage();
    setStandalone(alone);
    setHasKey(!alone || Boolean(getApiKey()));
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const r = await store.get("tone-favorites");
        if (r && r.value) setFavs(JSON.parse(r.value));
      } catch (e) {
        /* noch keine gespeicherten Sounds */
      }
    })();
  }, []);

  async function persist(list) {
    setFavs(list);
    try {
      await store.set("tone-favorites", JSON.stringify(list));
    } catch (e) {
      console.error("Speichern fehlgeschlagen", e);
    }
  }

  async function findTone() {
    if (!desc.trim() || loading) return;
    setLoading(true);
    setError("");
    setSaved(false);
    setResult(null);
    const isQC = rig === RIGS[0];
    const ampList = instrument === "Bass" ? QC_BASS_AMPS : QC_GUITAR_AMPS;
    const fxList = instrument === "Bass" ? QC_BASS_FX : QC_GUITAR_FX;
    const gearBlock = isQC
      ? `AMP-LISTE QUAD CORTEX (${instrument}), Format "Name = Vorbild":
${ampList}

EFFEKT-LISTE QUAD CORTEX:
${fxList}

${QC_RULES}`
      : "";
    const lock = pickedAmp
      ? `PFLICHT: Der Nutzer hat den Amp bereits festgelegt. Schreibe in "amp" exakt "${pickedAmp.name}" und in "vorbild" "${pickedAmp.based}${
          pickedAmp.capture ? ", Neural Capture" : ""
        }". Wähle keinen anderen Amp, auch wenn dir ein anderer typischer erscheint. Passe Regler, Kette und Tipps an genau diesen Amp an.`
      : "";
    const prompt = [
      SYSTEM,
      gearBlock,
      lock,
      `ANFRAGE
Gewünschter Sound: ${desc.trim()}
Instrument: ${instrument}
Modell: ${gear.trim() || "nicht angegeben"}
Amp/Modeler: ${rig}`,
    ]
      .filter(Boolean)
      .join("\n\n");
    let res;
    try {
      const key = getApiKey();
      const headers = { "Content-Type": "application/json" };
      if (key) {
        headers["x-api-key"] = key;
        headers["anthropic-version"] = "2023-06-01";
        headers["anthropic-dangerous-direct-browser-access"] = "true";
      }
      res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers,
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1300,
          messages: [{ role: "user", content: prompt }],
        }),
      });
    } catch (e) {
      setError(`Die Anfrage kam nicht beim Tone-Berater an. Technische Meldung: ${e?.message || e}`);
      setLoading(false);
      return;
    }
    try {
      const raw = await res.text();
      let data = null;
      try {
        data = JSON.parse(raw.replace(/^\uFEFF/, "").trim());
      } catch (e) {
        data = null;
      }
      if (!res.ok || data?.error) {
        setError(`Der Tone-Berater hat die Anfrage abgelehnt (Status ${res.status}): ${data?.error?.message || raw.slice(0, 160) || "ohne Begründung"}`);
        return;
      }
      const stop = data ? data.stop_reason : (raw.match(/"stop_reason"\s*:\s*"([^"]+)"/) || [])[1];
      if (stop === "max_tokens") {
        setError("Die Antwort war zu lang und wurde abgeschnitten. Tipp noch einmal auf „Sound finden“.");
        return;
      }
      const text = data
        ? (data.content || []).map((b) => (b.type === "text" ? b.text : "")).join("\n")
        : extractTextFields(raw);
      if (!text) {
        setError(`Unerwartete Antwort (Status ${res.status}): ${raw.slice(0, 160) || "leer"}`);
        return;
      }
      try {
        const parsed = parseJSON(text);
        const check = isQC && !knownAmp(parsed.amp, ampList);
        setResult({ ...parsed, _check: check, _meta: { desc: desc.trim(), instrument, gear: gear.trim(), rig } });
        setResultKey((k) => k + 1);
      } catch (e) {
        setError("Die Antwort ließ sich nicht auslesen. Tipp noch einmal auf „Sound finden“.");
      }
    } catch (e) {
      setError(`Fehler beim Lesen der Antwort: ${e?.message || e}`);
    } finally {
      setLoading(false);
    }
  }

  function saveTone() {
    if (!result) return;
    const entry = { id: Date.now(), result };
    persist([entry, ...favs].slice(0, 30));
    setSaved(true);
  }

  function openFav(f) {
    setResult(f.result);
    setResultKey((k) => k + 1);
    setSaved(true);
    const m = f.result._meta || {};
    setDesc(m.desc || "");
    if (m.instrument) setInstrument(m.instrument);
    setGear(m.gear || "");
    if (m.rig) setRig(m.rig);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteFav(id) {
    persist(favs.filter((f) => f.id !== id));
  }

  const regler = Array.isArray(result?.regler) ? result.regler.slice(0, 7) : [];
  const kette = Array.isArray(result?.kette) ? result.kette.slice(0, 5) : [];
  const spielen = Array.isArray(result?.spielen) ? result.spielen.slice(0, 3) : [];

  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Yellowtail&family=Barlow+Condensed:wght@500;600&family=Barlow:wght@400;500;600&display=swap');
        .app { min-height: 100vh; background: ${C.bg}; color: ${C.cream}; font-family: 'Barlow', system-ui, sans-serif; font-size: 16px; line-height: 1.5; padding: 28px 16px 56px; }
        .wrap { max-width: 620px; margin: 0 auto; }
        .brand { font-family: 'Yellowtail', cursive; font-size: 52px; line-height: 1; color: ${C.wheat}; margin: 0; transform: rotate(-3deg); transform-origin: left; }
        .sub { color: ${C.muted}; margin: 12px 0 28px; }
        label.f { display: block; font-family: 'Barlow Condensed', sans-serif; font-size: 17px; font-weight: 600; color: ${C.wheat}; margin: 18px 0 6px; }
        textarea, input, select { width: 100%; box-sizing: border-box; background: ${C.field}; color: ${C.cream}; border: 1px solid #4A382C; border-radius: 6px; padding: 11px 12px; font: inherit; }
        textarea { min-height: 88px; resize: vertical; }
        textarea::placeholder, input::placeholder { color: #8C7A62; }
        .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
        .chip { background: transparent; color: ${C.muted}; border: 1px solid #5A4636; border-radius: 999px; padding: 6px 12px; font: inherit; font-size: 14px; cursor: pointer; }
        .chip:hover { color: ${C.cream}; border-color: ${C.brass}; }
        .seg { display: flex; gap: 0; border: 1px solid #4A382C; border-radius: 6px; overflow: hidden; }
        .seg button { flex: 1; background: ${C.field}; color: ${C.muted}; border: 0; padding: 10px; font: inherit; cursor: pointer; }
        .seg button[aria-pressed="true"] { background: ${C.panel}; color: ${C.cream}; font-weight: 600; }
        .row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        @media (max-width: 480px) { .row { grid-template-columns: 1fr; } }
        .cta { margin-top: 24px; width: 100%; background: ${C.lamp}; color: ${C.ink}; border: 0; border-radius: 6px; padding: 14px; font-family: 'Barlow Condensed', sans-serif; font-size: 21px; font-weight: 600; cursor: pointer; }
        .cta:disabled { opacity: .5; cursor: default; }
        .ghost { background: transparent; color: ${C.wheat}; border: 1px solid ${C.brass}; border-radius: 6px; padding: 10px 16px; font: inherit; font-weight: 500; cursor: pointer; }
        .ghost:disabled { opacity: .6; cursor: default; }
        button:focus-visible, textarea:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid ${C.lamp}; outline-offset: 2px; }
        .err { margin-top: 16px; color: #F3B8A0; }
        .loading { display: flex; align-items: center; gap: 10px; margin-top: 22px; color: ${C.muted}; }
        .lamp { width: 14px; height: 14px; border-radius: 50%; background: ${C.lamp}; box-shadow: 0 0 10px ${C.lamp}, 0 0 22px rgba(242,163,58,.5); flex: none; }
        .loading .lamp { animation: pulse 1s ease-in-out infinite; }
        @keyframes pulse { 50% { opacity: .35; box-shadow: none; } }
        .plate { margin-top: 36px; background: linear-gradient(180deg, #654631, ${C.panel} 40%, #4E3524); border: 3px solid #2C1E15; border-radius: 10px; padding: 18px 14px 20px; box-shadow: inset 0 1px 0 rgba(255,255,255,.08); }
        .plate-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 14px; }
        .badge { background: linear-gradient(180deg, #D9B66C, ${C.brass}); color: ${C.ink}; border-radius: 3px; padding: 4px 10px; font-family: 'Barlow Condensed', sans-serif; font-weight: 600; font-size: 16px; }
        .hits { display: grid; gap: 6px; margin-top: 8px; }
        .hit { text-align: left; background: ${C.field}; color: ${C.cream}; border: 1px solid #4A382C; border-radius: 6px; padding: 9px 12px; font: inherit; cursor: pointer; }
        .hit:hover { border-color: ${C.brass}; }
        .hit b, .picked b { display: block; font-weight: 600; }
        .hit small, .picked small { display: block; color: ${C.muted}; font-size: 13px; }
        .picked { display: flex; align-items: center; justify-content: space-between; gap: 12px; background: ${C.panelDark}; border: 1px solid ${C.brass}; border-radius: 6px; padding: 10px 12px; }
        .info { color: ${C.muted}; font-size: 14px; margin: 8px 0 0; }
        .vorbild { color: ${C.wheat}; font-size: 15px; margin: 0 0 14px; }
        .vorbild b { font-weight: 600; }
        .warn { color: #F3C98A; font-size: 14px; margin: 0 0 14px; }
        .knobs { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 10px; }
        .knob { width: 78px; text-align: center; }
        .knob-cap { transition: transform 1s cubic-bezier(.3,1.35,.5,1); }
        .knob-label { font-family: 'Barlow Condensed', sans-serif; font-size: 15px; color: ${C.wheat}; line-height: 1.15; margin-top: 2px; }
        .knob-value { font-size: 13px; color: ${C.muted}; }
        h2.title { font-family: 'Barlow Condensed', sans-serif; font-size: 32px; font-weight: 600; line-height: 1.1; margin: 24px 0 6px; color: ${C.cream}; }
        .lead { color: ${C.wheat}; margin: 0 0 8px; }
        h3 { font-family: 'Barlow Condensed', sans-serif; font-size: 21px; font-weight: 600; color: ${C.wheat}; margin: 26px 0 8px; }
        ol.chain { list-style: none; counter-reset: c; padding: 0; margin: 0; }
        ol.chain li { counter-increment: c; position: relative; padding: 0 0 14px 40px; }
        ol.chain li::before { content: counter(c); position: absolute; left: 0; top: 0; width: 26px; height: 26px; border-radius: 50%; border: 1px solid ${C.brass}; color: ${C.brass}; font-size: 14px; display: grid; place-items: center; }
        ol.chain li:not(:last-child)::after { content: ""; position: absolute; left: 13px; top: 28px; bottom: 2px; width: 1px; background: #5A4636; }
        .dev { font-weight: 600; }
        .set { color: ${C.muted}; }
        ul.tips { margin: 0; padding-left: 20px; }
        ul.tips li { margin-bottom: 6px; }
        .actions { margin-top: 24px; }
        .favs { margin-top: 44px; border-top: 1px solid #3D2E24; padding-top: 8px; }
        .fav { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 0; border-bottom: 1px solid #33271F; }
        .fav-name { background: none; border: 0; color: ${C.cream}; font: inherit; text-align: left; cursor: pointer; padding: 0; }
        .fav-name small { display: block; color: ${C.muted}; font-size: 13px; }
        .del { background: none; border: 0; color: ${C.muted}; font: inherit; font-size: 14px; cursor: pointer; }
        .del:hover { color: #F3B8A0; }
        .note { color: #8C7A62; font-size: 13px; margin-top: 28px; }
        @media (prefers-reduced-motion: reduce) { .knob-cap { transition: none; } .loading .lamp { animation: none; } }
      `}</style>

      <div className="wrap">
        <h1 className="brand">Tone-Berater</h1>
        <p className="sub">Beschreib den Sound, den du im Kopf hast. Du bekommst Amp-Einstellungen, Signalkette und Spieltipps als Startpunkt.</p>

        <label className="f" htmlFor="desc">Welcher Sound schwebt dir vor?</label>
        <textarea
          id="desc"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="z. B. rauchiger Blues-Lead, der bei leisem Anschlag clean bleibt"
        />
        <div className="chips">
          {EXAMPLES.map((ex) => (
            <button key={ex} className="chip" onClick={() => setDesc(ex)}>{ex}</button>
          ))}
        </div>

        <label className="f" id="inst-l">Instrument</label>
        <div className="seg" role="group" aria-labelledby="inst-l">
          {["Gitarre", "Bass"].map((i) => (
            <button key={i} aria-pressed={instrument === i} onClick={() => setInstrument(i)}>{i}</button>
          ))}
        </div>

        <div className="row">
          <div>
            <label className="f" htmlFor="gear">Modell</label>
            <input
              id="gear"
              value={gear}
              onChange={(e) => setGear(e.target.value)}
              placeholder={instrument === "Bass" ? "z. B. Ibanez SR, Jazz Bass" : "z. B. Gibson Les Paul, PRS"}
            />
          </div>
          <div>
            <label className="f" htmlFor="rig">Amp oder Modeler</label>
            <select id="rig" value={rig} onChange={(e) => setRig(e.target.value)}>
              {RIGS.map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>
        </div>

        {rig === RIGS[0] && (
          <>
            <label className="f" htmlFor="ampq">Amp festlegen (optional)</label>
            {pickedAmp ? (
              <div className="picked">
                <div>
                  <b>{pickedAmp.name}</b>
                  <small>
                    {pickedAmp.based}
                    {pickedAmp.capture ? ", Neural Capture" : ""}
                  </small>
                </div>
                <button
                  className="del"
                  onClick={() => {
                    setPickedAmp(null);
                    setAmpQuery("");
                  }}
                >
                  Lösen
                </button>
              </div>
            ) : (
              <>
                <input
                  id="ampq"
                  value={ampQuery}
                  onChange={(e) => setAmpQuery(e.target.value)}
                  placeholder="z. B. Mark IIC+, Mesa, Vox AC30"
                />
                {ampQuery.trim().length >= 2 && (
                  <div className="hits">
                    {searchAmps(ampQuery, instrument).map((a) => (
                      <button
                        key={a.name}
                        className="hit"
                        onClick={() => {
                          setPickedAmp(a);
                          setAmpQuery("");
                        }}
                      >
                        <b>{a.name}</b>
                        <small>
                          {a.based}
                          {a.capture ? ", Neural Capture" : ""}
                        </small>
                      </button>
                    ))}
                    {searchAmps(ampQuery, instrument).length === 0 && (
                      <p className="info">
                        Kein Treffer in der Geräteliste. Such nach dem Hersteller, etwa „Mesa“ oder
                        „Fender“.
                      </p>
                    )}
                  </div>
                )}
              </>
            )}
          </>
        )}

        <button className="cta" onClick={findTone} disabled={!desc.trim() || loading || !hasKey}>
          {loading ? "Sound wird eingestellt …" : hasKey ? "Sound finden" : "Erst API-Schlüssel eintragen"}
        </button>

        {loading && (
          <div className="loading" aria-live="polite"><span className="lamp" /> Röhren glühen vor …</div>
        )}
        {error && <p className="err" role="alert">{error}</p>}

        {result && !loading && (
          <section key={resultKey} aria-live="polite">
            <div className="plate">
              <div className="plate-top">
                <span className="badge">{result.amp || "Amp"}</span>
                <span className="lamp" aria-hidden="true" />
              </div>
              <div className="knobs">
                {regler.map((r, i) => <Knob key={i} name={r.name} wert={r.wert} />)}
              </div>
            </div>

            <h2 className="title">{result.titel}</h2>
            {result.vorbild && (
              <p className="vorbild">
                <b>Vorbild:</b> {result.vorbild}
              </p>
            )}
            {result._check && (
              <p className="warn">
                Diesen Namen konnte die App nicht in der Quad-Cortex-Geräteliste finden. Prüf ihn am Gerät
                oder such nach dem Vorbild.
              </p>
            )}
            {result.kurz && <p className="lead">{result.kurz}</p>}

            {kette.length > 0 && (
              <>
                <h3>Signalkette</h3>
                <ol className="chain">
                  {kette.map((k, i) => (
                    <li key={i}>
                      <div className="dev">{k.geraet}</div>
                      <div className="set">{k.einstellung}</div>
                    </li>
                  ))}
                </ol>
              </>
            )}

            {spielen.length > 0 && (
              <>
                <h3>So spielst du ihn</h3>
                <ul className="tips">{spielen.map((s, i) => <li key={i}>{s}</li>)}</ul>
              </>
            )}

            {result.instrument && (
              <>
                <h3>Am Instrument</h3>
                <p style={{ margin: 0 }}>{result.instrument}</p>
              </>
            )}

            <div className="actions">
              <button className="ghost" onClick={saveTone} disabled={saved}>
                {saved ? "Gespeichert" : "Sound speichern"}
              </button>
            </div>
          </section>
        )}

        {favs.length > 0 && (
          <div className="favs">
            <h3>Gespeicherte Sounds</h3>
            {favs.map((f) => (
              <div className="fav" key={f.id}>
                <button className="fav-name" onClick={() => openFav(f)}>
                  {f.result.titel || "Sound"}
                  <small>{[f.result._meta?.instrument, f.result._meta?.rig].filter(Boolean).join(", ")}</small>
                </button>
                <button className="del" onClick={() => deleteFav(f.id)} aria-label={`${f.result.titel} löschen`}>Löschen</button>
              </div>
            ))}
          </div>
        )}

        {standalone && (
          <>
            <label className="f" htmlFor="apikey">Zugang</label>
            {hasKey ? (
              <div className="picked">
                <div>
                  <b>API-Schlüssel gespeichert</b>
                  <small>Er liegt nur in diesem Browser und wird an niemanden sonst gesendet.</small>
                </div>
                <button
                  className="del"
                  onClick={() => {
                    setApiKey("");
                    setHasKey(false);
                    setKeyInput("");
                  }}
                >
                  Entfernen
                </button>
              </div>
            ) : (
              <>
                <input
                  id="apikey"
                  type="password"
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  placeholder="sk-ant-…"
                  autoComplete="off"
                />
                <p className="info">
                  Diese Seite spricht die KI direkt an und braucht dafür deinen eigenen Anthropic-API-Schlüssel
                  aus der Claude Console. Er wird nur in diesem Browser gespeichert.
                </p>
                <div className="actions">
                  <button
                    className="ghost"
                    disabled={!keyInput.trim()}
                    onClick={() => {
                      setApiKey(keyInput.trim());
                      setHasKey(true);
                    }}
                  >
                    Schlüssel speichern
                  </button>
                </div>
              </>
            )}
          </>
        )}

        <p className="note">
          Die Werte sind Startpunkte. Stell nach Gehör nach, denn Raum, Lautstärke und Instrument verändern
          alles. Beim Quad Cortex stammen die Amp-Namen aus der offiziellen Geräteliste von Neural DSP;
          Einträge mit dem Zusatz „Neural Capture“ findest du unter den Captures, nicht bei den Amps.
        </p>
      </div>
    </div>
  );
}
