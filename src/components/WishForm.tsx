import { useState, type FormEvent } from 'react';
import { CONTACT_EMAIL, FORMSPREE_ID } from '../config';
import { useToast } from './Toast';

type State = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'copy'; text: string } | { kind: 'error'; msg: string };

/**
 * Wunschstück-Anfrage.
 * Mit VITE_FORMSPREE_ID in der .env wird die Anfrage direkt an deine E-Mail geschickt.
 * Ohne ID bekommt die Kundin einen fertigen Text zum Kopieren und einen Mail-Link.
 */
export default function WishForm() {
  const [state, setState] = useState<State>({ kind: 'idle' });
  const toast = useToast();

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const text = `Wunschstück-Anfrage Merasya\n\nName: ${data.name}\nE-Mail: ${data.email}\nArt: ${data.kind}\nBudget: ${data.budget || '–'}\nIdee: ${data.idea}`;

    if (!FORMSPREE_ID) {
      setState({ kind: 'copy', text });
      return;
    }
    setState({ kind: 'sending' });
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setState({ kind: 'sent' });
      form.reset();
    } catch {
      setState({ kind: 'error', msg: `Das hat nicht geklappt. Schreib mir gern direkt an ${CONTACT_EMAIL}.` });
    }
  }

  return (
    <form className="f wishform" onSubmit={submit}>
      <div className="two">
        <div><label htmlFor="w-name">Name</label><input id="w-name" name="name" required autoComplete="name" /></div>
        <div><label htmlFor="w-mail">E-Mail</label><input id="w-mail" name="email" type="email" required autoComplete="email" /></div>
      </div>
      <div className="two">
        <div>
          <label htmlFor="w-kind">Was soll es werden?</label>
          <select id="w-kind" name="kind">
            <option>Kette</option><option>Armband</option><option>Tasche</option><option>Socken</option><option>Mütze</option><option>Etwas anderes</option>
          </select>
        </div>
        <div><label htmlFor="w-budget">Budget (optional)</label><input id="w-budget" name="budget" placeholder="z. B. 30 €" /></div>
      </div>
      <div><label htmlFor="w-idea">Deine Idee</label><textarea id="w-idea" name="idea" rows={4} required placeholder="Farben, Größe, Buchstaben, Anlass …" /></div>
      <button className="btn sun" type="submit" disabled={state.kind === 'sending'}>
        {state.kind === 'sending' ? 'Wird gesendet …' : 'Anfrage senden'}
      </button>

      <div aria-live="polite">
        {state.kind === 'sent' && <div className="msg">Danke! Ich melde mich in den nächsten Tagen bei dir.</div>}
        {state.kind === 'error' && <div className="msg err">{state.msg}</div>}
        {state.kind === 'copy' && (
          <div className="msg">
            <strong>Fast geschafft</strong>
            <p className="small">Schick mir diesen Text per E-Mail an {CONTACT_EMAIL} oder per Instagram-DM.</p>
            <pre>{state.text}</pre>
            <div className="acts">
              <a className="btn" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Wunschstück-Anfrage')}&body=${encodeURIComponent(state.text)}`}>Per E-Mail senden</a>
              <button
                type="button"
                className="btn ghost"
                onClick={async () => {
                  try { await navigator.clipboard.writeText(state.text); toast('Kopiert'); }
                  catch { toast('Bitte Text markieren und kopieren'); }
                }}
              >Text kopieren</button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
