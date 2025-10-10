function setup() {
  noCanvas();
  let video = createCapture(VIDEO);
  video.size(320, 240);
  image(video, 0, 0);
  let lat, lon;
  const button = document.getElementById("submitButton");
  button.addEventListener("click", async (event) => {
    const mood = document.getElementById("moodInput").value;
    const data = { lat, lon, mood };
    const options = {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    };
    const response = await fetch("/api", options);
    const json = await response.json();
    console.log(json);
    navigator.geolocation.getCurrentPosition(async (position) => {
      lat = position.coords.latitude;
      document.getElementById("latitude").textContent = lat;
      lon = position.coords.longitude;
      document.getElementById("longitude").textContent = lon;
    });
  });
  if ("geolocation" in navigator) {
    console.log("geolocation available");
  } else {
    console.log("geolocation not available");
  }
}
