// Demo state for this page. renderVals() returns the values read by the {{holes}}
// in src/sections/relay.html. Converted from the design canvas.
import { DCLogic } from '../lib/dc';

export class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { dest: 'llm' };
  }
  renderVals() {
    const d = this.state.dest;
    const on = 'font: inherit; font-size: 15px; font-weight: 600; padding: 9px 14px; min-height: 42px; border: 0; border-radius: 5px; cursor: pointer; background: #1E2C6B; color: #FBFAF5';
    const off = 'font: inherit; font-size: 15px; font-weight: 500; padding: 9px 14px; min-height: 42px; border: 0; border-radius: 5px; cursor: pointer; background: transparent; color: #454A60';
    const dests = [['llm', 'Outside AI model'], ['tool', 'Your booking tool'], ['partner', 'Partner insurer'], ['audit', 'Audit log']].map((x) => ({
      label: x[1], on: d === x[0], style: d === x[0] ? on : off, pick: () => this.setState({ dest: x[0] })
    }));
    const tok = 'background: #1E2C6B; color: #F4F1E8; padding: 2px 8px; border-radius: 3px; font-family: "JetBrains Mono Variable", monospace; font-size: 14px; white-space: nowrap';
    const gone = 'background: #C9C3B3; color: #161A2E; padding: 2px 8px; border-radius: 3px; font-family: "JetBrains Mono Variable", monospace; font-size: 14px; white-space: nowrap';
    const kept = 'color: #9A3412; font-weight: 600';
    const T = (t, st) => ({ text: t, style: st || '' });
    const msgs = {
      llm: [T('Book a follow-up for '), T('NAME_1', tok), T(' (PAN '), T('PAN_1', tok), T(', phone '), T('PHONE_1', tok), T(') at the Whitefield branch on Friday. His policy '), T('POLICY_1', tok), T(' renews next month.')],
      tool: [T('Book a follow-up for '), T('Rohit Sharma', kept), T(' (PAN '), T('REMOVED', gone), T(', phone '), T('98860 22113', kept), T(') at the Whitefield branch on Friday. His policy '), T('POLICY_1', tok), T(' renews next month.')],
      partner: [T('Book a follow-up for '), T('REMOVED', gone), T(' (PAN '), T('REMOVED', gone), T(', phone '), T('REMOVED', gone), T(') at the Whitefield branch on Friday. His policy '), T('HX-55120-90011', kept), T(' renews next month.')],
      audit: [T('14 Nov, 12:41 · support assistant → outside AI model · hidden: 1 name, 1 PAN, 1 phone, 1 policy number · details restored for the agent', 'font-family: "JetBrains Mono Variable", monospace; font-size: 15px; color: #454A60')]
    };
    const titles = { llm: 'What the outside AI model receives', tool: 'What your internal booking tool receives', partner: 'What the partner insurer’s system receives', audit: 'What your audit log records' };
    const notes = {
      llm: 'Every personal detail becomes a placeholder. The AI still plans the booking, and Kavach puts the real details back in its reply for your agent.',
      tool: 'Your own booking tool needs the name and phone number, so your rules let them through. It never needs the PAN, so that is removed.',
      partner: 'The insurer only needs the policy number. Everything else is removed for good and can’t be recovered on their side.',
      audit: 'A record of what crossed, where it went and what was protected. The personal details themselves are never written down.'
    };
    return { dests: dests, segs: msgs[d], destTitle: titles[d], destNote: notes[d] };
  }
}
