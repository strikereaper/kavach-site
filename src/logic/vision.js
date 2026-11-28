// Demo state for this page. renderVals() returns the values read by the {{holes}}
// in src/sections/vision.html. Converted from the design canvas.
import { DCLogic } from '../lib/dc';

export class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { doc: 'id', prot: true };
  }
  renderVals() {
    const s = this.state;
    const p = s.prot;
    const on = 'font: inherit; font-size: 15px; font-weight: 600; padding: 8px 13px; min-height: 40px; border: 0; border-radius: 5px; cursor: pointer; background: #1E2C6B; color: #FBFAF5';
    const off = 'font: inherit; font-size: 15px; font-weight: 500; padding: 8px 13px; min-height: 40px; border: 0; border-radius: 5px; cursor: pointer; background: transparent; color: #454A60';
    const docs = [['id', 'ID card'], ['cheque', 'Cheque'], ['rx', 'Prescription']].map((d) => ({
      label: d[1], on: s.doc === d[0], style: s.doc === d[0] ? on : off, pick: () => this.setState({ doc: d[0] })
    }));
    const ink = '';
    const box = 'background: #161A2E; color: transparent; border-radius: 2px; padding: 0 4px';
    const notes = {
      id: p ? 'Photo blurred, name and date of birth covered, QR code hidden. The ID number keeps only its last four digits.' : 'A sample identity card in Hindi and English, photographed on a phone.',
      cheque: p ? 'Payee, account number, signature and the code line are covered. Amount and date stay readable for reconciliation.' : 'A sample cheque image from a payments archive.',
      rx: p ? 'Patient name, phone and ABHA ID are covered. Medicines and dosage stay readable for clinical review.' : 'A sample prescription from a clinic.'
    };
    return {
      docs: docs,
      isId: s.doc === 'id', isCheque: s.doc === 'cheque', isRx: s.doc === 'rx',
      raw: !p, prot: p,
      rawBtn: p ? off : on, protBtn: p ? on : off,
      showRaw: () => this.setState({ prot: false }),
      showProt: () => this.setState({ prot: true }),
      f1: p ? box : ink, f2: p ? box : ink, f3: p ? box : ink,
      idNum: p ? 'XXXX XXXX 4417' : '5821 0937 4417',
      photo: 'flex: 0 0 96px; height: 116px; border-radius: 6px; ' + (p ? 'background: repeating-linear-gradient(45deg, #A9A291 0 8px, #C9C3B3 8px 16px)' : 'background: radial-gradient(circle at 50% 38%, #C89F7E 0 22px, transparent 23px), radial-gradient(ellipse at 50% 100%, #556B8D 0 44px, transparent 45px), #E5E0D3'),
      qr: 'flex: 0 0 72px; height: 72px; border-radius: 4px; align-self: flex-end; ' + (p ? 'background: #161A2E' : 'background: repeating-linear-gradient(90deg, #161A2E 0 5px, #FFFFFF 5px 9px)'),
      sign: p ? 'display: inline-block; width: 110px; height: 24px; background: #161A2E; border-radius: 2px; color: transparent; overflow: hidden' : 'font-family: cursive; font-size: 19px; color: #1E2C6B',
      docNote: notes[s.doc]
    };
  }
}
