const GLYPH_TO_LETTER = {
  '♔': 'K',
  '♕': 'Q',
  '♖': 'R',
  '♗': 'B',
  '♘': 'N',
  '♙': '',
  '♚': 'K',
  '♛': 'Q',
  '♜': 'R',
  '♝': 'B',
  '♞': 'N',
  '♟': '',
};

export function glyphToLetter(glyph) {
  return GLYPH_TO_LETTER[glyph] ?? '';
}

export function createChatLogger(chatlogEl) {
  return (from, to, glyph) => {
    const letter = glyphToLetter(glyph);
    const row = document.createElement('div');
    row.className = 'row me';

    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.textContent = `${letter}${to} (${from}→${to})`;

    row.appendChild(bubble);
    chatlogEl.appendChild(row);
    chatlogEl.scrollTop = chatlogEl.scrollHeight;
  };
}

export function createMoveLogger(movesListEl) {
  return (san, glyph, isWhite) => {
    const li = document.createElement('li');
    li.className = 'move-row';

    const icon = document.createElement('span');
    icon.className = `picon ${isWhite ? 'white' : 'black'}`;
    icon.textContent = glyph;

    const mv = document.createElement('span');
    mv.className = 'mv';
    mv.textContent = san;

    li.append(icon, mv);
    movesListEl.appendChild(li);

    const scroller = li.closest('.moves');
    if (scroller) {
      scroller.scrollTop = scroller.scrollHeight;
    }
  };
}
