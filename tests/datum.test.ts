import { describe, it, expect } from 'vitest';
import { leesDatum, toonDatum } from '../src/lib/datum';
import { changedFields, mapWine } from '../src/lib/import';
import { exportRow, EXPORT_HEADERS } from '../src/lib/export';
import type { Wine } from '../src/lib/types';

describe('leesDatum', () => {
  it('laat een bestaande dag door', () => {
    expect(leesDatum('2024-03-12')).toBe('2024-03-12');
    expect(leesDatum(' 2024-02-29 ')).toBe('2024-02-29');
  });

  it('maakt van iets anders null, zodat de database er niet op stukloopt', () => {
    for (const v of ['', null, undefined, 2024, '12-03-2024', '2024-02-30', '2024-13-01', '0024-03-12']) {
      expect(leesDatum(v), String(v)).toBeNull();
    }
  });
});

describe('toonDatum', () => {
  it('schrijft de datum uit', () => {
    expect(toonDatum('2024-03-12')).toBe('12 maart 2024');
  });

  it('verspringt geen dag in een andere tijdzone', () => {
    const tz = process.env.TZ;
    try {
      for (const zone of ['America/Los_Angeles', 'Europe/Amsterdam', 'Pacific/Auckland']) {
        process.env.TZ = zone;
        expect(toonDatum('2024-01-01'), zone).toBe('1 januari 2024');
      }
    } finally {
      if (tz === undefined) delete process.env.TZ;
      else process.env.TZ = tz;
    }
  });

  it('geeft niets terug zonder datum', () => {
    expect(toonDatum(null)).toBeNull();
  });
});

describe('de verkrijgingsdatum in export en back-up', () => {
  it('staat in de export onder zijn eigen kop', () => {
    const rij = exportRow({ naam: 'x', type: 'Rood', aantal: 1, verkregen_op: '2024-03-12' } as Wine);
    expect(rij[EXPORT_HEADERS.indexOf('Verkregen op')]).toBe('2024-03-12');
  });

  it('komt terug uit een back-up', () => {
    expect(mapWine({ naam: 'x', verkregen: '2024-03-12' }).verkregen_op).toBe('2024-03-12');
  });

  it('wordt niet gewist door een back-up van de oude app, die het veld niet kent', () => {
    const patch = mapWine({ naam: 'x' });
    expect(patch.verkregen_op).toBeNull();
    expect(changedFields(patch, { naam: 'x', type: null, verkregen_op: '2024-03-12' })).toEqual([]);
  });
});
