//Spotify Now Playing API Script

let currentSong = "";

async function updateSpotify() {
const response = await fetch(
    "https://spotify-api-bice-three.vercel.app/api/spotify"
);

const data = await response.json();

if (data.isPlaying) {

if (data.title !== currentSong) {

    currentSong = data.title;

    document.getElementById("song-title").textContent =
        data.title;

    document.getElementById("artist-name").textContent =
        data.artist;

    document.getElementById("album-art").src =
        data.albumArt;

    document.getElementById("spotify-widget").href =
        data.spotifyUrl;

    document.getElementById("song-title-2").textContent =
        data.title;

    document.getElementById("artist-name-2").textContent =
        data.artist;

    document.getElementById("album-art-2").src =
        data.albumArt;

    document.getElementById("spotify-widget-2").href =
        data.spotifyUrl;
}
} 

if (data.isPlaying === false) {

    document.getElementById("song-title").textContent =
        "No songs currently playing";

    document.getElementById("artist-name").textContent =
        "I'm offline right now";

    document.getElementById("album-art").src =
        "images/5c1cc71abf1ee_genericcoverart.jpg";

    document.getElementById("spotify-widget").href =
        "https://open.spotify.com/";

    document.getElementById("song-title-2").textContent =
        "No songs currently playing";

    document.getElementById("artist-name-2").textContent =
        "I'm offline right now";

    document.getElementById("album-art-2").src =
        "images/5c1cc71abf1ee_genericcoverart.jpg";

    document.getElementById("spotify-widget-2").href =
        "https://open.spotify.com/";
}






    }
    
    updateSpotify();
    
    setInterval(updateSpotify, 10000);