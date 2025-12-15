function neuron(lines) {
  const out = {};

  for (const line of lines) {
    if (typeof line !== 'string') continue;

    const m = line.match(/^\s*(\w+)\s*:\s*(.+?)\s*-\s*Response\s*:\s*(.+?)\s*$/i);
    if (!m) continue;

    const [, catRaw, textRaw, respRaw] = m;
    const cat = catRaw.toLowerCase().trim();
    const singular = cat.endsWith('s') ? cat.slice(0, -1) : cat;
    const text = textRaw.trim();
    const resp = respRaw.trim();
    const key = text.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');

    if (!out[cat]) out[cat] = {};
    if (!out[cat][key]) out[cat][key] = { [singular]: text, responses: [] };
    out[cat][key].responses.push(resp);
  }

  return out;
}





// console.log(neuron([
//   'Questions: what is ounces? - Response: Ounce, unit of weight in the avoirdupois system',
//   'Questions: what is ounces? - Response: equal to 1/16 pound (437 1/2 grains)',
//   'Questions: what is Mud dauber - Response: Mud dauber is a name commonly applied to a number of wasps',
//   'Orders: shutdown! - Response: Yes Sr!',
//   'Orders: Quote something! - Response: Pursue what catches your heart, not what catches your eyes.'
// ])
// )