console.log("Playlist Builder startar...");

const form = document.querySelector("#track-form") as HTMLFormElement;
const artistInput = document.querySelector("#artist") as HTMLFormElement;
const titleInput = document.querySelector("#title") as HTMLInputElement;
const durationInput = document.querySelector("#duration") as HTMLInputElement;
const list = document.querySelector("#list") as HTMLUListElement;
const totalEl = document.querySelector("#total") as HTMLSpanElement;

interface Track {
  artist: string;
  title: string;
  duration: number;
}

let playlist: Track[] = [];

function parseDuration(duration: string): number | null {
  if (!duration) return null;

  const parts = duration.split(":");
  if (parts.length !== 2) return null;

  const minutes = parseInt(parts[0]!, 10);
  const seconds = parseInt(parts[1]!, 10);

  if (isNaN(minutes) || isNaN(seconds) || seconds >= 60) {
    return null;
  }

  return minutes * 60 + seconds;
}

function formatDuration(num: number): string {
  const str = num.toString();
  const len = str.length;

  if (len <= 2) return `0:${str.padStart(2, "0")}`;

  const minutes = str.slice(0, len - 2);
  const seconds = str.slice(len - 2);
  return `${minutes}:${seconds}`;
}

function render() {
  list.innerHTML = "";
  let total = 0;

  for (const track of playlist) {
    const li = document.createElement("li");
    li.textContent = `${track.title} (${formatDuration(track.duration)})`;
    list.appendChild(li);
    total += track.duration;
  }

  totalEl.textContent = formatDuration(total);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const artist = artistInput.value.trim();
  const title = titleInput.value.trim();
  const duration = parseDuration(durationInput.value);

  if (!title || duration === null) {
    alert("Fel: du måste skriva nåt");
    return;
  }

  const newTrack: Track = { artist, title, duration };
  playlist.push(newTrack);

  artistInput.value = "";
  titleInput.value = "";
  durationInput.value = "";

  render();
});
