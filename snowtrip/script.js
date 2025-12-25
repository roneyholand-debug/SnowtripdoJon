const grid = document.getElementById("grid");
let streams = [];

function getEmbed(platform, value) {
  const domain = window.location.hostname || "localhost";

  if (platform === "twitch") {
    return `https://player.twitch.tv/?channel=${value}&parent=${domain}&muted=true`;
  }

  if (platform === "youtube") {
    return `https://www.youtube.com/embed/${value}?mute=1`;
  }

  if (platform === "kick") {
    return `https://player.kick.com/${value}`;
  }
}

function addStream() {
  const platform = document.getElementById("platform").value;
  const value = document.getElementById("streamInput").value.trim();
  if (!value) return;

  streams.push({ platform, value });
  document.getElementById("streamInput").value = "";
  render();
  updateURL();
}

function removeStream(index) {
  streams.splice(index, 1);
  render();
  updateURL();
}

function render() {
  grid.innerHTML = "";

  streams.forEach((s, i) => {
    const div = document.createElement("div");
    div.className = "stream";

    div.innerHTML = `
      <iframe src="${getEmbed(s.platform, s.value)}" allowfullscreen></iframe>
      <div class="overlay">
        <button onclick="removeStream(${i})">✖</button>
      </div>
    `;

    grid.appendChild(div);
  });
}

function changeLayout() {
  const layout = document.getElementById("layout").value;
  grid.className = `grid grid-${layout}`;
}

function muteAll() {
  document.querySelectorAll("iframe").forEach(f => {
    f.src = f.src; // reload (forces mute)
  });
}

function updateURL() {
  const params = streams.map(s => `${s.platform}:${s.value}`).join(",");
  history.replaceState(null, "", `?streams=${params}`);
}

function loadFromURL() {
  const params = new URLSearchParams(window.location.search);
  const s = params.get("streams");
  if (!s) return;

  streams = s.split(",").map(x => {
    const [platform, value] = x.split(":");
    return { platform, value };
  });
  render();
}

loadFromURL();
