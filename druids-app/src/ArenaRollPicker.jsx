import React from 'react';

// The arena roll for a chukka day: after which chukkas the surface is rolled,
// and for how long. Shown to the captain only while the day's ground is the
// Arena. `roll` is { after: [chukka numbers], mins }; onChange gets the next
// one. The phone's day settings and the desktop chukka board both use this.
//
// A tap on a number puts a roll after that chukka or takes it away, so the
// usual single roll after the second chukka is one tap to move and the odd
// day with two rolls is one more. No numbers ticked means no roll at all.
export default function ArenaRollPicker({ roll, onChange, chukkas = 7, compact = false }) {
  const after = (roll && roll.after) || [];
  const mins = (roll && roll.mins) || 15;
  const toggle = (n) => onChange({
    after: after.includes(n) ? after.filter(a => a !== n) : [...after, n],
    mins,
  });
  const btn = (on) => ({
    minWidth: 28, height: 28, padding: '0 6px', borderRadius: 6, cursor: 'pointer',
    font: 'inherit', fontSize: 12, fontWeight: 600,
    border: `1px solid ${on ? 'var(--gold)' : 'var(--line)'}`,
    background: on ? 'var(--gold)' : 'transparent',
    color: on ? 'var(--burgundy-deep, #3a0f16)' : 'var(--muted)',
  });
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: compact ? 'stretch' : 'center' }}>
      <div style={{ fontSize: 10, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--muted)' }}>
        Arena roll after chukka
      </div>
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: compact ? 'flex-start' : 'center' }} role="group" aria-label="Arena roll after chukka">
        {Array.from({ length: chukkas }, (_, i) => i + 1).map(n => (
          <button key={n} type="button" aria-pressed={after.includes(n)} onClick={() => toggle(n)} style={btn(after.includes(n))}>{n}</button>
        ))}
      </div>
      <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--muted)', justifyContent: compact ? 'flex-start' : 'center' }}>
        Lasting
        <select
          value={mins}
          onChange={e => onChange({ after, mins: Number(e.target.value) })}
          style={{ padding: '4px 8px', border: '1px solid var(--line)', borderRadius: 4, fontSize: 12, fontFamily: 'inherit', background: '#fff', color: 'var(--ink)' }}
        >
          {[5, 10, 15, 20, 25, 30].map(m => <option key={m} value={m}>{m} min</option>)}
        </select>
        {after.length === 0 && <span>· no roll today</span>}
      </label>
    </div>
  );
}
