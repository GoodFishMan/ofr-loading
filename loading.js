var totalFiles = 0;
var progress = 0;
var gameVolume = 1;
var song = 0;
var songFile = 0;
var tip = 0;
var audio = new Audio();

// how far along the bar is for what the game is doing
var STEPS = [
	{ text: "retrieving server info", amount: 5 },
	{ text: "mounting", amount: 10 },
	{ text: "workshop complete", amount: 80 },
	{ text: "sending client info", amount: 85 },
	{ text: "client info sent", amount: 90 },
	{ text: "received all lua files", amount: 95 },
	{ text: "starting lua", amount: 97 }
];

function getElement(id) {
	return document.getElementById(id);
}

function getSetting(name) {
	var parts = location.search.substring(1).split("&");
	for (var i = 0; i < parts.length; i++) {
		var pair = parts[i].split("=");
		if (pair[0] === name) {
			return decodeURIComponent(pair[1] || "");
		}
	}
	return null;
}

function shuffle(list) {
	for (var i = list.length - 1; i > 0; i--) {
		var other = Math.floor(Math.random() * (i + 1));
		var saved = list[i];
		list[i] = list[other];
		list[other] = saved;
	}
}

function fitMapName() {
	var label = getElement("mapName");
	label.style.fontSize = "";
	var unit = window.innerHeight / 72;
	var maxWidth = 41 * unit;
	if (label.offsetWidth > maxWidth) {
		label.style.fontSize = 7.4 * maxWidth / label.offsetWidth + "rem";
	}
}

function resize() {
	document.documentElement.style.fontSize = window.innerHeight / 72 + "px";
	fitMapName();
}

// ofdm_coaltown is coaltown, duel_imperial_b1 is imperial
function setMap(map) {
	var name = map.toLowerCase();
	name = name.substring(name.indexOf("_") + 1);
	name = name.replace(/_(a|b|rc|v)\d+[a-z]?$/, "");
	getElement("mapName").textContent = name.replace(/_/g, " ");
	fitMapName();
	var picture = new Image();
	picture.onload = function() {
		getElement("background").src = picture.src;
	};
	picture.src = "maps/" + encodeURIComponent(name) + ".jpg";
}

function setProgress(amount) {
	if (amount <= progress) {
		return;
	}
	progress = amount;
	getElement("progressFill").style.width = progress + "%";
}

function addFile(name) {
	var list = getElement("files");
	var row = document.createElement("div");
	row.className = "file";
	row.textContent = name;
	list.appendChild(row);
	while (list.children.length > FILE_ROWS) {
		list.removeChild(list.firstChild);
	}
}

function showTip() {
	var label = getElement("tipText");
	label.style.opacity = 0;
	setTimeout(function() {
		label.textContent = TIPS[tip];
		label.style.opacity = 1;
		tip = (tip + 1) % TIPS.length;
	}, 300);
}

function updateVolume() {
	audio.volume = Math.max(0, Math.min(1, MUSIC_VOLUME * gameVolume));
}

function playFile() {
	audio.src = "music/" + MUSIC[song].files[songFile];
	var playing = audio.play();
	if (playing) {
		playing.catch(function() {});
	}
}

function playSong() {
	songFile = 0;
	getElement("track").className = "";
	playFile();
}

function nextSong() {
	song = (song + 1) % MUSIC.length;
	playSong();
}

audio.onplaying = function() {
	getElement("trackTitle").textContent = MUSIC[song].title;
	getElement("trackArtist").textContent = MUSIC[song].artist;
	getElement("track").className = "shown";
};

audio.onended = function() {
	songFile++;
	if (songFile < MUSIC[song].files.length) {
		playFile();
	} else {
		nextSong();
	}
};

// a missing file just goes to the next song
audio.onerror = function() {
	setTimeout(nextSong, 1000);
};

// the game calls these by name
function GameDetails(serverName, serverUrl, mapName, maxPlayers, steamId, gamemode, volume) {
	if (mapName) {
		setMap(mapName);
	}
	if (volume !== undefined && !isNaN(parseFloat(volume))) {
		gameVolume = parseFloat(volume);
		updateVolume();
	}
}

function SetFilesTotal(total) {
	totalFiles = Number(total);
}

function SetFilesNeeded(needed) {
	if (totalFiles <= 0) {
		return;
	}
	var done = Math.max(0, totalFiles - Number(needed));
	var count = getElement("fileCount");
	count.style.display = "block";
	count.textContent = done + " / " + totalFiles;
	setProgress(10 + 70 * done / totalFiles);
}

function DownloadingFile(fileName) {
	addFile(fileName);
	getElement("status").textContent = "Downloading files...";
}

function SetStatusChanged(status) {
	getElement("status").textContent = status;
	var text = status.toLowerCase();
	for (var i = 0; i < STEPS.length; i++) {
		if (text.indexOf(STEPS[i].text) !== -1) {
			setProgress(STEPS[i].amount);
		}
	}
}

// add ?demo to the address to see it in a normal browser
function startDemo() {
	var files = [
		"materials/models/weapons/v_shotgun_merc.vtf",
		"models/weapons/v_models/v_railgun_mercenary.mdl",
		"models/player/mercenary.mdl",
		"particles/deathmatch_fx.pcf",
		"sound/vo/mercenary_battlecry01.wav",
		"materials/ofr/hud/menutitle_fill.png",
		"sound/music/deathmatch/dm_loop.ogg",
		"models/pickups/pickup_powerup_megahealth.mdl",
		"materials/sprites/bucket_railgun.vmt",
		"resource/fonts/tf2build.ttf"
	];
	var needed = 120;
	SetFilesTotal(needed);
	var timer = setInterval(function() {
		needed--;
		DownloadingFile(files[needed % files.length]);
		SetFilesNeeded(needed);
		if (needed === 0) {
			clearInterval(timer);
			SetStatusChanged("Sending client info...");
			setTimeout(function() {
				SetStatusChanged("Starting Lua...");
			}, 2000);
		}
	}, 250);
	// browsers don't play music until you click
	document.onclick = function() {
		if (audio.paused) {
			playSong();
		}
	};
}

window.onresize = resize;
resize();
if (document.fonts) {
	document.fonts.ready.then(fitMapName);
}
getElement("gametype").textContent = GAMETYPE;
shuffle(MUSIC);
shuffle(TIPS);
showTip();
setInterval(showTip, TIP_TIME * 1000);
setProgress(5);
updateVolume();
playSong();
var map = getSetting("map");
if (map) {
	setMap(map);
}
if (getSetting("demo") !== null) {
	startDemo();
}
