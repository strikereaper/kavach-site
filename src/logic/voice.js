// Demo state for this page. renderVals() returns the values read by the {{holes}}
// in src/sections/voice.html. Converted from the design canvas.
import { DCLogic } from '../lib/dc';

export class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { mode: 'beep' };
  }
  renderVals() {
    const m = this.state.mode;
    const bars = [];
    for (let i = 0; i < 80; i++) {
      const h = 14 + Math.round(Math.abs(Math.sin(i * 1.7) * 40 + Math.cos(i * 0.6) * 22));
      const r = (i >= 24 && i <= 38) || (i >= 54 && i <= 63);
      let hh = h;
      let c = '#B9B3A3';
      if (r) {
        if (m === 'original') { c = '#C2410C'; }
        else if (m === 'beep') { hh = 12; c = '#1E2C6B'; }
        else if (m === 'silence') { hh = 2; c = '#C9C3B3'; }
        else { hh = Math.round(h * 0.55); c = '#3A4A94'; }
      }
      bars.push({ style: 'flex: 0 0 6px; height: ' + hh + 'px; border-radius: 3px; background: ' + c });
    }
    const on = 'font: inherit; font-size: 15px; font-weight: 600; padding: 9px 14px; min-height: 42px; border: 0; border-radius: 5px; cursor: pointer; background: #1E2C6B; color: #FBFAF5';
    const off = 'font: inherit; font-size: 15px; font-weight: 500; padding: 9px 14px; min-height: 42px; border: 0; border-radius: 5px; cursor: pointer; background: transparent; color: #454A60';
    const opts = [['original', 'Original'], ['beep', 'Beep'], ['silence', 'Silence'], ['voice', 'Voice-over']];
    const styles = opts.map((o) => ({ label: o[1], on: m === o[0], style: m === o[0] ? on : off, pick: () => this.setState({ mode: o[0] }) }));
    const spoken = { original: 'paanch shoonya ek, zero zero two three', beep: 'beep', silence: 'silence', voice: '“number withheld”' }[m];
    const spoken2 = { original: 'A B C P K one two three four K', beep: 'beep', silence: 'silence', voice: '“ID withheld”' }[m];
    const chip = m === 'original'
      ? 'background: rgba(194, 65, 12, 0.12); border-bottom: 2px solid #C2410C; padding: 0 3px'
      : 'background: #1E2C6B; color: #F4F1E8; padding: 2px 9px; border-radius: 3px; font-family: "JetBrains Mono Variable", monospace; font-size: 15px; white-space: nowrap';
    const notes = {
      original: 'The original call: an account number read out in Hindi and a PAN spelled letter by letter.',
      beep: 'A short tone covers each detail. Listeners know something was removed, and the call keeps its rhythm.',
      silence: 'The detail is muted. A good fit for archives and speech analytics.',
      voice: 'A neutral voice says what was removed, in the language of the call. It sounds natural to listeners.'
    };
    return { styles: styles, bars: bars, spoken: spoken, spoken2: spoken2, chip: chip, styleNote: notes[m] };
  }
}
