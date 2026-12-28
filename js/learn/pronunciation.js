/* ---------- Pronunciation scoring ----------
   Compares what the player said (via Whisper STT) to the expected German text.
   Scores word-by-word accuracy using normalised string comparison.
   Shows green/red per word + overall percentage. */

/* Score pronunciation: compare expected vs spoken text word-by-word */
function scorePronunciation(expected, spoken) {
  const norm = s =>
    s
      .trim()
      .toLowerCase()
      .replace(/ä/g, 'ae')
      .replace(/ö/g, 'oe')
      .replace(/ü/g, 'ue')
      .replace(/ß/g, 'ss')
      .replace(/[.,!?;:'"()]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const expWords = norm(expected).split(' ').filter(Boolean);
  const gotWords = norm(spoken).split(' ').filter(Boolean);

  if (!expWords.length) return { score: 0, words: [], feedback: '' };

  const results = [];
  for (let i = 0; i < expWords.length; i++) {
    const exp = expWords[i];
    const got = gotWords[i] || '';
    const dist = letterDistance(exp, got);
    // Allow 1 char difference (Whisper transcription tolerance)
    const correct = dist <= 1 && got.length > 0;
    results.push({ expected: exp, got, correct, distance: dist });
  }

  // Extra words spoken (not penalised, just noted)
  for (let i = expWords.length; i < gotWords.length; i++) {
    results.push({ expected: '', got: gotWords[i], correct: false, extra: true });
  }

  const matched = results.filter(r => r.correct && !r.extra).length;
  const score = Math.round((matched / expWords.length) * 100);
  const missed = results.filter(r => !r.correct && !r.extra && r.expected).map(r => r.expected);

  return {
    score,
    words: results,
    feedback:
      missed.length === 0
        ? t('perfectPronunciation')
        : t('pronunciationScore', { n: matched, total: expWords.length, missed: missed.join(', ') })
  };
}

/* Render pronunciation result as HTML */
function pronunciationHtml(result) {
  const circleColor = result.score >= 80 ? 'var(--ok)' : result.score >= 50 ? 'var(--sun)' : 'var(--no)';
  return `<div class="pronunciation">
    <div class="pr-score" style="border-color:${circleColor};color:${circleColor}">${result.score}%</div>
    <div class="pr-words">${result.words
      .filter(w => !w.extra)
      .map(
        w =>
          `<span class="${w.correct ? 'pr-ok' : 'pr-miss'}" ${!w.correct && w.got ? `title="${t('youSaid')}: ${w.got}"` : ''}>${w.expected || w.got}</span>`
      )
      .join(' ')}</div>
    <p class="pr-feedback">${result.feedback}</p>
  </div>`;
}

/* Record and score pronunciation of a word or sentence */
function practisePronunciation(expected, onResult) {
  if (typeof _whisperReady === 'undefined' || !_whisperReady) {
    // Whisper not loaded — try to load it first
    if (typeof whisperLoad === 'function' && typeof aiSupported === 'function') {
      whisperLoad().then(ok => {
        if (ok) practisePronunciation(expected, onResult);
        else onResult(null);
      });
      return;
    }
    onResult(null);
    return;
  }

  // Play the reference audio first
  say(expected);

  // Wait a beat, then start recording
  setTimeout(() => {
    const target = {
      final: text => {
        const result = scorePronunciation(expected, text);
        // Track stats
        if (!state.pr) state.pr = { total: 0, good: 0, best: 0, streak: 0 };
        state.pr.total++;
        if (result.score >= 80) {
          state.pr.good++;
          state.pr.streak++;
        } else {
          state.pr.streak = 0;
        }
        state.pr.best = Math.max(state.pr.best, result.score);
        save();
        onResult(result);
      },
      partial: text => {},
      state: name => {},
      problem: text => {
        if (text) onResult(null);
      }
    };
    whisperListen(target);

    // Auto-stop after 4 seconds
    setTimeout(() => {
      if (typeof stopWhisper === 'function') stopWhisper();
    }, 4000);
  }, 1200);
}

/* Show "Say it!" button after a correct battle answer for bonus XP */
function showSayItButton(speak, explain) {
  if (!state.snd) return;
  if (typeof _whisperReady === 'undefined' || !_whisperReady) return;

  const fb = $('fb');
  if (!fb) return;

  const btn = document.createElement('button');
  btn.className = 'go pr-sayit';
  btn.textContent = t('sayIt');
  btn.onclick = () => {
    btn.disabled = true;
    btn.textContent = t('listening') + '...';
    say(speak);
    setTimeout(() => {
      const target = {
        final: text => {
          const result = scorePronunciation(speak, text);
          btn.remove();
          const div = document.createElement('div');
          div.innerHTML = pronunciationHtml(result);
          fb.appendChild(div);
          if (result.score >= 80) {
            state.xp += 2;
            if (typeof trackQuest === 'function') trackQuest('pronunciation');
            updateHud();
            save();
          }
        },
        partial: () => {},
        state: name => {
          if (name === 'listening') btn.textContent = t('speakNow') + '...';
        },
        problem: () => {
          btn.textContent = t('sayIt');
          btn.disabled = false;
        }
      };
      whisperListen(target);
      setTimeout(() => {
        if (typeof stopWhisper === 'function') stopWhisper();
      }, 4000);
    }, 1000);
  };
  fb.insertBefore(btn, fb.querySelector('#ct'));
}
