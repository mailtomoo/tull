import { createChatLogger, createMoveLogger, glyphToLetter } from './logging.js';

const FILES = 'abcdefgh';
const START_POSITION = [
  'rnbqkbnr',
  'pppppppp',
  '........',
  '........',
  '........',
  '........',
  'PPPPPPPP',
  'RNBQKBNR',
];

const PIECES = {
  r: { glyph: '♜', color: 'black' },
  n: { glyph: '♞', color: 'black' },
  b: { glyph: '♝', color: 'black' },
  q: { glyph: '♛', color: 'black' },
  k: { glyph: '♚', color: 'black' },
  p: { glyph: '♟', color: 'black' },
  R: { glyph: '♖', color: 'white' },
  N: { glyph: '♘', color: 'white' },
  B: { glyph: '♗', color: 'white' },
  Q: { glyph: '♕', color: 'white' },
  K: { glyph: '♔', color: 'white' },
  P: { glyph: '♙', color: 'white' },
};

function createPiece(char) {
  const pieceData = PIECES[char];
  if (!pieceData) return null;
  const el = document.createElement('span');
  el.className = `piece ${pieceData.color}`;
  el.textContent = pieceData.glyph;
  return el;
}

function buildBoard(boardEl) {
  boardEl.innerHTML = '';
  const squares = [];
  START_POSITION.forEach((row, rowIndex) => {
    [...row].forEach((char, colIndex) => {
      const square = document.createElement('div');
      const isLight = (rowIndex + colIndex) % 2 === 1;
      square.className = `sq ${isLight ? 'light' : 'dark'}`;

      const piece = createPiece(char);
      if (piece) square.appendChild(piece);

      boardEl.appendChild(square);
      squares.push(square);
    });
  });
  return squares;
}

function squareFromPoint(x, y) {
  const el = document.elementFromPoint(x, y);
  if (!el) return null;
  if (el.classList.contains('sq')) return el;
  return el.closest?.('.sq') || null;
}

function coordinateOf(square, squares) {
  const idx = squares.indexOf(square);
  const file = FILES[idx % 8];
  const rank = 8 - Math.floor(idx / 8);
  return `${file}${rank}`;
}

function clearMarks(squares) {
  squares.forEach((sq) => sq.classList.remove('pick', 'drop'));
}

function markLastMove(fromSq, toSq, refs) {
  const { last } = refs;
  last.from?.classList.remove('last');
  last.to?.classList.remove('last');
  fromSq.classList.add('last');
  toSq.classList.add('last');
  refs.last = { from: fromSq, to: toSq };
}

export function initBoard({ boardElement, chatlogEl, movesListEl }) {
  const squares = buildBoard(boardElement);
  const logChat = createChatLogger(chatlogEl);
  const logMoves = createMoveLogger(movesListEl);

  const refs = {
    dragging: false,
    dragGhost: null,
    pickedFrom: null,
    pickedPiece: null,
    tappedSquare: null,
    ply: 0,
    last: { from: null, to: null },
  };

  function moveGhost(x, y) {
    if (!refs.dragGhost) return;
    refs.dragGhost.style.left = `${x}px`;
    refs.dragGhost.style.top = `${y}px`;
    const target = squareFromPoint(x, y);
    squares.forEach((sq) => sq.classList.toggle('drop', sq === target));
  }

  function startDrag(piece, startSquare, x, y, pointerId) {
    refs.dragging = true;
    refs.pickedPiece = piece;
    refs.pickedFrom = startSquare;
    clearMarks(squares);
    startSquare.classList.add('pick');

    refs.dragGhost = piece.cloneNode(true);
    refs.dragGhost.classList.add('drag-ghost');
    document.body.appendChild(refs.dragGhost);
    moveGhost(x, y);

    piece.style.opacity = '0';
    piece.style.filter = 'none';
    piece.setPointerCapture(pointerId);
  }

  function finishMove(srcSq, dstSq, movingPieceEl) {
    dstSq.querySelector('.piece')?.remove();
    dstSq.appendChild(movingPieceEl);
    const from = coordinateOf(srcSq, squares);
    const to = coordinateOf(dstSq, squares);
    const glyph = movingPieceEl.textContent.trim();
    const san = `${glyphToLetter(glyph)}${to}`;
    const isWhite = (++refs.ply % 2) === 1;

    logChat(from, to, glyph);
    logMoves(san, glyph, isWhite);
    markLastMove(srcSq, dstSq, refs);
  }

  function endDrag(x, y) {
    const target = squareFromPoint(x, y);
    if (refs.dragging && refs.pickedPiece && refs.pickedFrom) {
      if (target && squares.includes(target)) {
        finishMove(refs.pickedFrom, target, refs.pickedPiece);
      } else {
        refs.pickedFrom.appendChild(refs.pickedPiece);
      }
      refs.pickedPiece.style.opacity = '';
      clearMarks(squares);
    }
    refs.dragGhost?.remove();
    refs.dragGhost = null;
    refs.dragging = false;
    refs.pickedFrom = null;
    refs.pickedPiece = null;
  }

  boardElement.addEventListener('pointerdown', (event) => {
    const piece = event.target.closest('.piece');
    if (!piece) {
      if (refs.tappedSquare && event.target.closest('.sq')) {
        const target = event.target.closest('.sq');
        const srcPiece = refs.tappedSquare.querySelector('.piece');
        if (srcPiece) {
          finishMove(refs.tappedSquare, target, srcPiece);
        }
        refs.tappedSquare.classList.remove('pick');
        refs.tappedSquare = null;
        clearMarks(squares);
      }
      return;
    }
    startDrag(piece, piece.closest('.sq'), event.clientX, event.clientY, event.pointerId);
  });

  boardElement.addEventListener('pointermove', (event) => {
    if (refs.dragging) moveGhost(event.clientX, event.clientY);
  });

  boardElement.addEventListener('pointerup', (event) => {
    if (refs.dragging) {
      endDrag(event.clientX, event.clientY);
      return;
    }
    const sq = event.target.closest('.sq');
    if (!sq) return;
    if (refs.tappedSquare && refs.tappedSquare === sq) {
      refs.tappedSquare.classList.remove('pick');
      refs.tappedSquare = null;
      clearMarks(squares);
      return;
    }
    if (sq.querySelector('.piece')) {
      refs.tappedSquare?.classList.remove('pick');
      refs.tappedSquare = sq;
      clearMarks(squares);
      sq.classList.add('pick');
    }
  });

  boardElement.addEventListener('pointercancel', (event) => {
    if (refs.dragging) endDrag(event.clientX || 0, event.clientY || 0);
  });

  boardElement.addEventListener('contextmenu', (event) => event.preventDefault());
}
