function queryServers(serverName, q) {
  const primary = getJSON(`/${serverName}?q=${q}`);
  const backup  = getJSON(`/${serverName}_backup?q=${q}`);
  return Promise.race([primary, backup]);
}

function gougleSearch(q) {
  const servers = ["web", "image", "video"];

  const allResults = Promise.all(
    servers.map(name =>
      queryServers(name, q).then(value => [name, value])
    )
  ).then(entries => Object.fromEntries(entries));

  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("timeout")), 80)
  );

  return Promise.race([allResults, timeout]);
}
