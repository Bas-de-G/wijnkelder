import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const APP = path.resolve(__dirname, '..', 'src', 'app');

// React maakt een formulier met een action na afloop leeg, ook als de server
// alleen een waarschuwing gaf. Na "staat al in je kelder" kon je dan alles
// opnieuw intypen, en was de naam leeg als je toch wilde toevoegen.
describe('een waarschuwing of fout maakt het formulier niet leeg', () => {
  it.each(['WineForm.tsx', 'verlanglijst/WishPanel.tsx', 'wijn/[id]/WineActions.tsx'])('%s', (bestand) => {
    const tekst = fs.readFileSync(path.join(APP, bestand), 'utf8');
    expect(tekst).toContain('<form action={action} onSubmit={behoudInvoer(action)}');
    expect(tekst).not.toMatch(/<form action=\{action\}(?! onSubmit)/);
  });
});
