function flags(obj) {
  const alias = { h: 'help' };

  for (const k of Object.keys(obj)) {
    if (k === 'help') continue;
    alias[k[0].toLowerCase()] = k;
  }

  let list;
  if (Array.isArray(obj.help)) {
    list = obj.help.filter(k => k !== 'help' && Object.prototype.hasOwnProperty.call(obj, k));
  } else {
    list = Object.keys(obj).filter(k => k !== 'help');
  }

  const description = list.map(k => `-${k[0].toLowerCase()}, --${k}: ${obj[k]}`).join('\n');

  return { alias, description };
}

