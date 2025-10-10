getData();
async function getData() {
  const response = await fetch("/api");
  const data = await response.json();

  for (item of data) {
    const root = document.createElement("p");
    const mood = document.createElement("div");
    const geo = document.createElement("div");
    const timeStamp = document.createElement("div");
    const dateString = new Date(item.timestamp).toLocaleDateString();

    mood.textContent = `mood is: ${item.mood}`;
    geo.textContent = `${item.lat}°, ${item.lon}°`;
    timeStamp.textContent = dateString;
    root.append(mood, geo, timeStamp);

    document.body.append(root);
  }
}
