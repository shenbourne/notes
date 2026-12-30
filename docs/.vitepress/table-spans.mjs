function mergeSection(rows, removed) {
  const owners = [];
  const groups = [];
  for (const [row, cells] of rows.entries()) {
    owners[row] = [];
    for (const [column, cell] of cells.entries()) {
      const previous = cell.direction === 'up' ? owners[row - 1]?.[column]
        : cell.direction === 'left' ? owners[row][column - 1] : undefined;
      if (previous) {
        previous.cells.push(cell);
        previous.width = Math.max(previous.width, column - previous.column + 1);
        previous.height = row - previous.row + 1;
        owners[row][column] = previous;
      } else if (!cell.direction && cell.content) {
        const group = { row, column, cells: [cell], width: 1, height: 1 };
        owners[row][column] = group;
        groups.push(group);
      }
    }
  }

  for (const { cells, width, height } of groups) {
    if (cells.length < 2 || cells.length !== width * height) continue;
    const [anchor, ...covered] = cells;
    if (width > 1) anchor.token.attrSet('colspan', String(width));
    if (height > 1) anchor.token.attrSet('rowspan', String(height));
    for (const { index } of covered) {
      removed.add(index);
      removed.add(index + 1);
      removed.add(index + 2);
    }
  }
}

export function tableSpans(md) {
  md.core.ruler.before('inline', 'notes_table_spans', (state) => {
    const lines = state.src.split('\n');
    const removed = new Set();
    let rows;
    let cells;
    let rawCells;
    for (const [index, token] of state.tokens.entries()) {
      if (token.type === 'thead_open' || token.type === 'tbody_open') {
        rows = [];
      } else if (token.type === 'thead_close' || token.type === 'tbody_close') {
        mergeSection(rows, removed);
        rows = undefined;
      } else if (rows && token.type === 'tr_open') {
        cells = [];
        rows.push(cells);
        const line = lines[token.map[0]].replace(/^(?:[ \t]*(?:>|[-+*] |[0-9]+[.)] ))*/, '').trim();
        rawCells = line.split(/(?<!\\)\|/);
        if (line.startsWith('|')) rawCells.shift();
        if (rawCells.at(-1) === '') rawCells.pop();
      } else if (rows && (token.type === 'th_open' || token.type === 'td_open')) {
        const content = state.tokens[index + 1].content.trim();
        const direction = content === '^' || content === '^^' ? 'up'
          : content === '<' || (content === '' && rawCells[cells.length] === '') ? 'left' : undefined;
        cells.push({ token, index, content, direction });
      }
    }
    if (removed.size) state.tokens = state.tokens.filter((_, index) => !removed.has(index));
  });
}
