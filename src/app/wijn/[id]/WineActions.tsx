'use client';

import { useActionState, useRef, useState } from 'react';
import { drinkBottle, deleteWine, type FormResult } from '@/lib/actions';
import type { Wine } from '@/lib/types';
import { behoudInvoer } from '../../behoudInvoer';

const EMPTY: FormResult = {};

export function WineActions({ wine, meteenOpen = false }: { wine: Wine; meteenOpen?: boolean }) {
  const [result, action, pending] = useActionState(drinkBottle, EMPTY);
  // De kaart in het register linkt hierheen met ?drinken=1, zodat "Gedronken"
  // daar één tik blijft en het formulier maar op één plek staat.
  const [open, setOpen] = useState(meteenOpen && wine.aantal > 0);
  const [confirmDelete, setConfirmDelete] = useState(false);
  // De keuze bij de laatste fles. De naam en waarde van de knop waarmee je
  // verstuurt, kwamen niet mee in het formulier dat bij de server aankwam — en
  // dan werd "Uit de kelder halen" stilletjes "Bewaren". Daarom zet de knop zijn
  // keuze eerst in een verborgen veld, dat altijd meegaat.
  const keuze = useRef<HTMLInputElement>(null);
  const kies = (waarde: 'ja' | 'nee') => () => {
    if (keuze.current) keuze.current.value = waarde;
  };

  const laatste = wine.aantal === 1;

  if (open) {
    return (
      <form action={action} onSubmit={behoudInvoer(action)} className="panel">
        <p className="label" style={{ marginBottom: 14 }}>
          {laatste ? 'Laatste fles geopend' : 'Fles geopend'}
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
          <input type="hidden" name="id" value={wine.id} />
          {laatste && <input type="hidden" name="verwijderen" defaultValue="nee" ref={keuze} />}
          <div className="grid-2">
            <div className="field">
              <label htmlFor="met_wie">Met wie?</label>
              <input id="met_wie" name="met_wie" placeholder="bijv. met Anne" />
            </div>
            <div className="field">
              <label htmlFor="gelegenheid">Gelegenheid</label>
              <input id="gelegenheid" name="gelegenheid" placeholder="bijv. verjaardagsdiner" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="log-note">Hoe was het?</label>
            <textarea id="log-note" name="note" style={{ minHeight: 80 }} />
          </div>
          {result.error && <div className="notice" role="alert">{result.error}</div>}

          {laatste ? (
            <>
              <p style={{ fontSize: 13.5, color: 'var(--ink-3)', lineHeight: 1.6 }}>
                Dit was je laatste fles. Wil je de wijn als herinnering laten staan, of uit je
                kelder halen? Je dagboekregel blijft hoe dan ook bestaan.
              </p>
              <div className="knoprij">
                <button className="btn btn-primary" type="submit" name="verwijderen" value="nee"
                  onClick={kies('nee')} disabled={pending}>
                  {pending ? 'Bezig…' : 'Bewaren als herinnering'}
                </button>
                <button className="btn" type="submit" name="verwijderen" value="ja"
                  onClick={kies('ja')} disabled={pending}>
                  Uit de kelder halen
                </button>
                <button className="btn btn-quiet" type="button" onClick={() => setOpen(false)}>
                  Annuleren
                </button>
              </div>
            </>
          ) : (
            <div className="knoprij">
              <button className="btn btn-primary" type="submit" disabled={pending}>
                {pending ? 'Bezig…' : 'Vastleggen in dagboek'}
              </button>
              <button className="btn btn-quiet" type="button" onClick={() => setOpen(false)}>
                Annuleren
              </button>
            </div>
          )}
        </div>
      </form>
    );
  }

  return (
    <div className="knoprij">
      <button className="btn btn-primary" onClick={() => setOpen(true)} disabled={wine.aantal === 0}>
        {wine.aantal === 0 ? 'Geen flessen meer' : 'Fles gedronken'}
      </button>
      {confirmDelete ? (
        <form action={deleteWine.bind(null, wine.id)} style={{ display: 'flex', gap: 10 }}>
          <button className="btn" type="submit">Ja, verwijderen</button>
          <button className="btn btn-quiet" type="button" onClick={() => setConfirmDelete(false)}>
            Toch niet
          </button>
        </form>
      ) : (
        <button className="btn btn-quiet" onClick={() => setConfirmDelete(true)}>
          Verwijderen
        </button>
      )}
    </div>
  );
}
