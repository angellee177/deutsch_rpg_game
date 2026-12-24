/* ---------- Speak or type an answer ----------
   A text field with a Speak button. What you say appears in the field, so it can be read and corrected before sending. */
const answerField = (placeholder, send) =>
  `<div class="answer"><textarea id="ta" rows="2" lang="de" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Your answer in German" placeholder="${placeholder}"></textarea><p id="tl" class="live" lang="de" aria-live="off"></p><div id="tn" class="fb n" role="status"></div><div class="row"><button type="button" id="tm" class="mic">Speak</button><button type="button" id="ts" class="go">${send}</button></div>${umlautKeys()}</div>`;
/* onSend(text, spoken) */
function connectAnswerField(onSend) {
  const field = $('ta'),
    target = micInto(field, $('tm'), $('tl'), $('tn')),
    send = async () => {
      if ($('ts').disabled) return;
      if (micActive()) await stopMic();
      if (!field.isConnected) return;
      const text = field.value.trim();
      if (!text) return target.problem('Say or type something first.');
      target.problem('');
      onSend(text, !!field.spoken);
    };
  $('tm').onclick = () => toggleMic(target);
  $('ts').onclick = send;
  field.onkeydown = e => {
    if (e.key != 'Enter' || e.shiftKey || e.isComposing) return;
    e.preventDefault();
    send();
  };
  connectUmlauts(field, field.parentNode);
}

/* Which of the replies did the player say? Compares letters, so small speech mistakes do not matter */
function letterDistance(a, b) {
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] != b[j - 1]));
    row = next;
  }
  return row[b.length];
}
function closestReply(text, replies) {
  const plain = s =>
      normalise(s)
        .replace(/[^a-z0-9 ]/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    said = plain(text),
    best = replies
      .map(r => ({ r, d: letterDistance(said, plain(r)) / Math.max(1, plain(r).length) }))
      .sort((a, b) => a.d - b.d)[0];
  return best.d < 0.35 ? best.r : null;
}
