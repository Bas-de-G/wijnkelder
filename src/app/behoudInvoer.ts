import { startTransition, type FormEvent } from 'react';

/**
 * Verstuurt een formulier zonder het daarna leeg te maken.
 *
 * React zet een formulier met een `action` na afloop altijd terug, ook als de
 * server een fout of een waarschuwing teruggaf. Dan was alles wat je had
 * ingevuld weg. Zelf versturen slaat dat over. Laat `action` er wel naast staan:
 * die vangt een klik op voordat de pagina helemaal geladen is.
 */
export function behoudInvoer(action: (form: FormData) => void) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    // De naam en waarde van de knop horen erbij, maar zitten niet vanzelf in FormData.
    const knop = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (knop?.name) form.append(knop.name, knop.value);
    startTransition(() => action(form));
  };
}
