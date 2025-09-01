console.log("Playlist Builder startar...");
const form = document.querySelector("#track-form");
const artistInput = document.querySelector("#artist");
const titleInput = document.querySelector("#title");
const durationInput = document.querySelector("#duration");
const list = document.querySelector("#list");
const totalEl = document.querySelector("#total");
let playlist = [];
function parseDuration(duration) {
    if (!duration)
        return null;
    const parts = duration.split(":");
    if (parts.length !== 2)
        return null;
    const minutes = parseInt(parts[0], 10);
    const seconds = parseInt(parts[1], 10);
    if (isNaN(minutes) || isNaN(seconds) || seconds >= 60) {
        return null;
    }
    return minutes * 60 + seconds;
}
function formatDuration(num) {
    const str = num.toString();
    const len = str.length;
    if (len <= 2)
        return `0:${str.padStart(2, "0")}`;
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
    const newTrack = { artist, title, duration };
    playlist.push(newTrack);
    artistInput.value = "";
    titleInput.value = "";
    durationInput.value = "";
    render();
});
export {};
//# sourceMappingURL=main.js.map