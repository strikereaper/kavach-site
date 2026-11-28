// Demo state for this page. renderVals() returns the values read by the {{holes}}
// in src/sections/index.html. Converted from the design canvas.
import { DCLogic } from '../lib/dc';
import { u } from '../lib/url';

export class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { ind: 'bank', lang: 'hi', langProt: true };
  }
  renderVals() {
    const s = this.state;
    const hs = [22,40,58,30,64,46,26,54,70,38,30,58,48,22,40,66,46,34,52,68,42,60,48,72,34,56,44,28,38,58,32,50,24,42,62,36,48,64,40,56,34,68,46,30,52,60,38,26,44,54,32,48,36,22,30,18];
    const wave = hs.map((h, i) => ({ style: 'display: block; flex: 1 1 0; max-width: 5px; height: ' + h + 'px; border-radius: 3px; background: ' + ((i >= 18 && i <= 27) || (i >= 38 && i <= 45) ? '#1E2C6B' : '#B9B3A3') + '; animation-delay: -' + ((i % 9) * 0.13).toFixed(2) + 's' }));

    const I = [
      ['bank', 'Banking & fintech', 'Serve customers with AI and share data with partners, without putting account details at risk.', 'AI agents · Calls · Documents', [
        ['Safer customer support AI', 'Let your AI assistant handle refunds and queries without exposing account or card numbers.'],
        ['KYC files for co-lending partners', 'Share Aadhaar, PAN and bank statements with only the details each partner needs.'],
        ['Call recordings for audits', 'Give auditors and quality teams recordings with spoken account numbers removed.'],
        ['Old loan files for AI training', 'Redact PII from years of loan and KYC files in your DMS so they can train your own credit and fraud models.']]],
      ['ins', 'Insurance', 'Move claims faster across TPAs, hospitals and reinsurers while keeping policyholder details private.', 'Documents · AI agents · Calls', [
        ['Claim files to TPAs and reinsurers', 'Send forms, bills and discharge summaries with identities removed and medical detail intact.'],
        ['Underwriting with AI', 'Let AI read applications and reports without seeing who applied.'],
        ['Policyholder calls', 'Review sales and service calls for quality without exposing personal details.'],
        ['Past claims for AI models', 'Redact PII from your claims archive so it can train fraud detection and claim triage models.']]],
      ['health', 'Healthcare', 'Use patient data for care, research and AI while protecting patient privacy.', 'Documents · Calls · AI agents', [
        ['Research-ready records', 'Remove patient identities from prescriptions, lab reports and scans before they leave the hospital.'],
        ['Teleconsult recordings', 'Remove patient names, ABHA IDs and phone numbers from consultation audio.'],
        ['Clinical AI assistants', 'Let doctors use AI summaries without sending patient identities outside.'],
        ['Staff and patient archives', 'Redact PII from old patient files and staff records before analytics or model training.']]],
      ['cc', 'Contact centres', 'Keep every customer conversation private, from the live call to the recording your client receives.', 'Calls · AI agents', [
        ['Live agent screens', 'Hide card and Aadhaar numbers on the agent’s screen while the customer reads them out.'],
        ['Recordings shared with clients', 'Deliver recordings and transcripts with personal details already removed.'],
        ['AI call summaries', 'Summarise calls with AI that never hears the customer’s personal details.'],
        ['Recording archives for voice AI', 'Redact PII from years of call recordings so they can train speech and quality models.']]],
      ['ai', 'AI & software companies', 'Selling AI to banks, insurers or hospitals? Add a privacy layer your customers’ security teams will trust.', 'AI agents · Calls · Documents', [
        ['Privacy built into your product', 'Embed Kavach so customer data is protected before it reaches any AI model.'],
        ['Safe training data', 'Turn real customer conversations into training data with personal details removed.'],
        ['Clean logs', 'Keep prompts, logs and traces free of customer data.'],
        ['Customer uploads', 'Redact PII from the files and recordings customers upload before they reach your models.']]],
      ['gov', 'Public sector', 'Publish, share and analyse citizen information without exposing citizens.', 'Documents · Calls · AI agents', [
        ['RTI replies and public records', 'Release documents with citizen details covered and the page otherwise unchanged.'],
        ['Helpline and grievance calls', 'Analyse citizen calls in regional languages with personal details removed.'],
        ['Data sharing between departments', 'Share records for analysis with only the details that are needed.'],
        ['Digitised archives', 'Redact citizen PII from scanned records before they are shared, published or used to train AI.']]]
    ];
    const tOn = 'font: inherit; font-size: 16px; font-weight: 600; padding: 11px 18px; min-height: 44px; border-radius: 999px; cursor: pointer; background: #1E2C6B; color: #FBFAF5; border: 1px solid #1E2C6B';
    const tOff = 'font: inherit; font-size: 16px; font-weight: 500; padding: 11px 18px; min-height: 44px; border-radius: 999px; cursor: pointer; background: #FBFAF5; color: #161A2E; border: 1px solid #C9C3B3';
    const inds = I.map((x) => ({ label: x[1], on: s.ind === x[0], style: s.ind === x[0] ? tOn : tOff, pick: () => this.setState({ ind: x[0] }) }));
    const ci = I.find((x) => x[0] === s.ind) || I[0];
    const hrefs = { 'AI agents': u('relay/'), 'Calls': u('voice/'), 'Documents': u('vision/') };
    const ind = { label: ci[1], lead: ci[2], uses: ci[3].split(' · ').map((u) => ({ label: u, href: hrefs[u] })), items: ci[4].map((u) => ({ t: u[0], d: u[1] })) };

    const L = [
      ['hi', 'हिन्दी', 'Hindi', ['मेरा नाम ', ['राहुल शर्मा', 'NAME'], ' है, फ़ोन ', ['98450 12345', 'PHONE'], ' और आधार ', ['2345 6789 0123', 'AADHAAR'], ' है।']],
      ['mr', 'मराठी', 'Marathi', ['माझे नाव ', ['सुनीता पाटील', 'NAME'], ' आहे आणि माझा मोबाईल नंबर ', ['98220 45678', 'PHONE'], ' आहे.']],
      ['kn', 'ಕನ್ನಡ', 'Kannada', ['ನನ್ನ ಹೆಸರು ', ['ಸುರೇಶ್ ಗೌಡ', 'NAME'], ', ನನ್ನ ಫೋನ್ ಸಂಖ್ಯೆ ', ['98860 22113', 'PHONE'], '.']],
      ['ta', 'தமிழ்', 'Tamil', ['என் பெயர் ', ['லக்ஷ்மி நாராயணன்', 'NAME'], ', என் தொலைபேசி எண் ', ['94440 55123', 'PHONE'], '.']],
      ['te', 'తెలుగు', 'Telugu', ['నా పేరు ', ['రవి కుమార్', 'NAME'], ', నా ఫోన్ నంబర్ ', ['99490 11223', 'PHONE'], '.']],
      ['ml', 'മലയാളം', 'Malayalam', ['എന്റെ പേര് ', ['അനില മേനോൻ', 'NAME'], ', എന്റെ ഫോൺ നമ്പർ ', ['94470 33221', 'PHONE'], '.']],
      ['bn', 'বাংলা', 'Bengali', ['আমার নাম ', ['সৌমিত্র দাস', 'NAME'], ', আমার ফোন নম্বর ', ['98300 44556', 'PHONE'], '।']],
      ['gu', 'ગુજરાતી', 'Gujarati', ['મારું નામ ', ['હેમલ પટેલ', 'NAME'], ' છે અને મારો ફોન નંબર ', ['98250 66778', 'PHONE'], ' છે.']],
      ['pa', 'ਪੰਜਾਬੀ', 'Punjabi', ['ਮੇਰਾ ਨਾਮ ', ['ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ', 'NAME'], ' ਹੈ ਅਤੇ ਮੇਰਾ ਫ਼ੋਨ ਨੰਬਰ ', ['98140 77889', 'PHONE'], ' ਹੈ।']],
      ['ur', 'اردو', 'Urdu', ['میرا نام ', ['عائشہ صدیقی', 'NAME'], ' ہے اور میرا فون نمبر ', ['98110 22334', 'PHONE'], ' ہے۔']],
      ['hng', 'Hinglish', 'Romanised', ['Mera naam ', ['Rohit Sharma', 'NAME'], ' hai aur number hai ', ['nau aath chaar paanch zero', 'PHONE'], '.']],
      ['mix', 'Mixed', 'Two scripts', ['Sir, मेरा PAN ', ['ABCPS1234K', 'PAN'], ' है and address is ', ['14, 4th Block, Jayanagar', 'ADDRESS'], '.']],
      ['en', 'English', 'English', ['Please send the refund to ', ['Anjali Menon', 'NAME'], ', account ', ['50100231187764', 'ACCOUNT'], '.']]
    ];
    const lOn = 'font: inherit; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 10px 12px; min-height: 64px; border-radius: 6px; cursor: pointer; text-align: left; background: #1E2C6B; color: #FBFAF5; border: 1px solid #1E2C6B';
    const lOff = 'font: inherit; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 10px 12px; min-height: 64px; border-radius: 6px; cursor: pointer; text-align: left; background: #FBFAF5; color: #161A2E; border: 1px solid #D9D3C3';
    const langs = L.map((l) => ({
      native: l[1], en: l[2], on: s.lang === l[0], style: s.lang === l[0] ? lOn : lOff,
      subStyle: 'font-size: 12.5px; color: ' + (s.lang === l[0] ? '#C9CDE0' : '#5C6075'),
      pick: () => this.setState({ lang: l[0] })
    }));
    const cur = L.find((l) => l[0] === s.lang) || L[0];
    const sample = cur[3].map((p) => {
      if (typeof p === 'string') return { text: p, style: '' };
      if (s.langProt) return { text: p[1], style: 'background: #1E2C6B; color: #F4F1E8; padding: 2px 9px; border-radius: 3px; font-family: "JetBrains Mono Variable", monospace; font-size: 16px; white-space: nowrap' };
      return { text: p[0], style: 'background: rgba(194, 65, 12, 0.12); border-bottom: 2px solid #C2410C; padding: 0 3px' };
    });
    const vOn = 'font: inherit; font-size: 14px; font-weight: 600; padding: 8px 14px; min-height: 40px; border: 0; border-radius: 5px; cursor: pointer; background: #1E2C6B; color: #FBFAF5';
    const vOff = 'font: inherit; font-size: 14px; font-weight: 500; padding: 8px 14px; min-height: 40px; border: 0; border-radius: 5px; cursor: pointer; background: transparent; color: #454A60';

    const rows = [
      ['Kavach', 90.7, '89.5%', '2%', true],
      ['EkaCare', 76.0, '79.9%', '100%', false],
      ['MeridianPII', 42.6, '44.3%', '90%', false],
      ['GLiNER', 40.3, '26.3%', '89%', false],
      ['Microsoft Presidio', 31.3, '23.3%', '99%', false],
      ['ai4privacy', 23.1, '21.6%', '91%', false]
    ];
    const bench = rows.map((r) => ({
      name: r[0], all: r[1].toFixed(1) + '%', indic: r[2], fa: r[3],
      rowStyle: r[4] ? 'background: #E9EBF4' : '',
      nameStyle: 'text-align: left; padding: 14px 12px 14px ' + (r[4] ? '12px' : '0') + '; border-top: 1px solid #E5E0D3; font-weight: ' + (r[4] ? '700; color: #1E2C6B' : '500'),
      barStyle: 'width: ' + r[1] + '%; height: 8px; border-radius: 4px; transform-origin: 0 50%; background: ' + (r[4] ? '#1E2C6B' : '#A9A291')
    }));

    return {
      wave: wave, inds: inds, ind: ind,
      langs: langs, sample: sample, sampleDir: cur[0] === 'ur' ? 'rtl' : 'ltr',
      langLabel: cur[1] === cur[2] ? cur[2] : cur[2] + ' · ' + cur[1],
      langRaw: !s.langProt, langProt: s.langProt,
      langRawBtn: s.langProt ? vOff : vOn, langProtBtn: s.langProt ? vOn : vOff,
      showLangRaw: () => this.setState({ langProt: false }),
      showLangProt: () => this.setState({ langProt: true }),
      bench: bench
    };
  }
}
