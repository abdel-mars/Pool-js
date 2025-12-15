function getJSON(path, params = {}) {
  const search = new URLSearchParams(params).toString();
  const url = search ? `${path}?${search}` : path;

  return fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(response.statusText);
      }
      return response.json();
    })
    .then(json => {
      if (json.error) {
        throw new Error(json.error);
      }
      return json.data;
    });
}
