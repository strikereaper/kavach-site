// Demo state for this page. renderVals() returns the values read by the {{holes}}
// in src/sections/pilot.html. Converted from the design canvas.
import { DCLogic } from '../lib/dc';
import { config } from '../config';

export class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { needs: ['ai'], want: 'demo', sent: false, via: 'mail', sending: false };
  }
  renderVals() {
    const s = this.state;
    const base = 'font: inherit; font-size: 15px; padding: 10px 14px; min-height: 44px; border-radius: 6px; cursor: pointer; ';
    const opts = [['ai', 'AI agents and assistants'], ['calls', 'Customer calls'], ['docs', 'Documents and images'], ['archive', 'Old data for AI training'], ['all', 'All of these']];
    // Any combination can be picked. "All of these" selects the four categories at once.
    const cats = opts.filter((o) => o[0] !== 'all');
    const picked = s.needs;
    const allOn = cats.every((c) => picked.includes(c[0]));
    const toggle = (id) => {
      if (id === 'all') return this.setState({ needs: allOn ? ['ai'] : cats.map((c) => c[0]) });
      const next = picked.includes(id) ? picked.filter((x) => x !== id) : picked.concat(id);
      if (next.length) this.setState({ needs: next }); // keep at least one selected
    };
    const needs = opts.map((o) => {
      const on = o[0] === 'all' ? allOn : picked.includes(o[0]);
      return {
        label: o[1], on: on,
        style: base + (on ? 'font-weight: 600; background: #1E2C6B; color: #FBFAF5; border: 1px solid #1E2C6B' : 'font-weight: 500; background: #FFFFFF; color: #161A2E; border: 1px solid #A9A291'),
        pick: () => toggle(o[0])
      };
    });
    const chosen = cats.filter((c) => picked.includes(c[0])).map((c) => c[1]);
    const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
    const needText = list(chosen);
    const wopts = [['demo', 'A demo', 'your demo'], ['pricing', 'Pricing', 'pricing'], ['both', 'Both', 'a demo and pricing']];
    const wants = wopts.map((o) => ({
      label: o[1], on: s.want === o[0],
      style: base + (s.want === o[0] ? 'font-weight: 600; background: #1E2C6B; color: #FBFAF5; border: 1px solid #1E2C6B' : 'font-weight: 500; background: #FFFFFF; color: #161A2E; border: 1px solid #A9A291'),
      pick: () => this.setState({ want: o[0] })
    }));
    const cw = wopts.find((o) => o[0] === s.want) || wopts[0];
    return {
      wants: wants, wantLabel: cw[2],
      needs: needs, open: !s.sent, sent: s.sent, needLabel: list(chosen.map((t) => t.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase()))),
      viaRelay: s.sent && s.via === 'relay', viaMail: s.sent && s.via !== 'relay',
      sendLabel: s.sending ? 'Sending…' : 'Send request',
      submit: async () => {
        if (s.sending) return;
        const form = document.querySelector('#book form');
        if (form && !form.reportValidity()) return;
        const v = (n) => { const el = document.querySelector('input[name="' + n + '"]'); return el ? el.value.trim() : ''; };
        const subject = 'Kavach: ' + cw[1] + ' request' + (v('company') ? ' from ' + v('company') : '');
        const body = 'Hi Kavach team,\n\nI would like ' + cw[2] + ', focused on ' + needText + '.\n\nName: ' + v('name') + '\nWork email: ' + v('email') + '\nCompany: ' + v('company') + '\n';
        // 1. Send through the form relay, straight to the inbox.
        if (config.formEndpoint) {
          this.setState({ sending: true });
          try {
            const res = await fetch(config.formEndpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify({ _subject: subject, _template: 'table', _replyto: v('email'), Request: cw[1], Protect: needText, Name: v('name'), 'Work email': v('email'), Company: v('company') })
            });
            const data = await res.json().catch(() => ({}));
            if (res.ok && String(data.success) === 'true') {
              this.setState({ sending: false, sent: true, via: 'relay' });
              return;
            }
          } catch (e) {}
          this.setState({ sending: false });
        }
        // 2. Fallback: open the visitor's email app with the request filled in.
        const url = 'mailto:' + config.contactEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        try { const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); } catch (e) {}
        this.setState({ sent: true, via: 'mail' });
      },
      reset: () => this.setState({ sent: false })
    };
  }
}
