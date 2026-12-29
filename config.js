var GAMETYPE = "Deathmatch";
var MUSIC_VOLUME = 0.5;
var TIP_TIME = 10;
var FILE_ROWS = 8;

// files play in order, so the intro goes first
var MUSIC = [
	{ title: "At Fortress' Gate", artist: "MrModez", files: ["afg_loop_intro.ogg", "afg_loop.ogg"] },
	{ title: "Badworks", artist: "ChargingTurnip", files: ["badworks_intro.ogg", "badworks_loop.ogg"] },
	{ title: "Nuclear Sticky Trap", artist: "Thoopje", files: ["crossfire.ogg"] },
	{ title: "Caught up in the Crossfire", artist: "Mace & Thoopje", files: ["crossfire2.ogg"] },
	{ title: "Dance Floor", artist: "ChargingTurnip", files: ["Dance_Floor_Intro.ogg", "Dance_Floor_Loop.ogg"] },
	{ title: "Discontech", artist: "ChargingTurnip", files: ["discontech_intro.ogg", "discontech_loop.ogg"] },
	{ title: "DEATHMATCH!", artist: "Magnus & MrModez", files: ["dm_loop.ogg"] },
	{ title: "Skate Theme", artist: "Thoopje", files: ["dm_skateb3loop_intro.ogg", "dm_skateb3loop.ogg"] },
	{ title: "TurFunk", artist: "ChargingTurnip", files: ["TurFunk_Intro.ogg", "TurFunk_Loop.ogg"] },
	{ title: "Chase", artist: "Thoopje", files: ["dmchase_loop.ogg"] },
	{ title: "Chase", artist: "Thoopje", files: ["newspeed.ogg"] },
	{ title: "Magnum Smooth", artist: "MrModez", files: ["dm_magnumsmooth_loop.ogg"] },
	{ title: "Stalker", artist: "Magnus", files: ["stalker_loop.ogg"] },
	{ title: "Shortwave", artist: "Magnus", files: ["shortwave_loop.ogg"] },
	{ title: "Wiseau", artist: "Thoopje", files: ["dm_wiseau_loop_intro.ogg", "dm_wiseau_loop.ogg"] },
	{ title: "Drawn and Quartered", artist: "Mattie Konig", files: ["drawnandquartered_intro.ogg", "drawnandquartered.ogg"] },
	{ title: "Facility", artist: "ChargingTurnip, Magnus", files: ["Facility2_Intro.ogg", "Facility2_Loop.ogg"] },
	{ title: "Get Psyched!", artist: "Thoopje & Lena", files: ["getpsychedloop.ogg"] },
	{ title: "Lobsters on the Moon", artist: "Withered Rose & Thoopje & Magnus", files: ["lobstersonthemoon.ogg"] },
	{ title: "The Long Ride", artist: "MrModez", files: ["stuff.ogg"] },
	{ title: "Team Fortresque", artist: "Magnus", files: ["turbineturmoil_loop.ogg"] }
];

// open fortress's own tips, only the ones that fit our gamemode
var TIPS = [
	"Always remember to jump! Jump!",
	"If you need a quick escape, try baiting your enemies into shooting you. The knockback will give you quite a boost!",
	"When bunnyhopping, you can 'surf' on most sloped surfaces and you won't lose any speed. Gnarly!",
	"To defeat the Mercenary, shoot at him until he dies.",
	"The Super Shotgun is a deadly close range killer, but its modest spread is useful for finishing blows to already wounded targets as well!",
	"While the Chaingun is very powerful for one-on-one matchups, its sustained damage can be outpaced by single burst weapons such as the Shotgun.",
	"The Super Shotgun can easily get you punished if you miss in a head on engagement, so try to sweep up kills on distracted foes!",
	"In free for all, everyone is out for themselves! In many instances, you won't be the one to initiate fights, so you'll need to clean up kills on already damaged foes.",
	"The precise, burst-fire pattern of the Assault Rifle makes it ideal for mid-range engagements, but awkward to aim in close range.",
	"A typewriter...for your death warrant! The Tommy Gun's generous ammo pool makes it a reliable addition to your arsenal, not to be underestimated!",
	"Be cautious when using the Railgun for long-distance kills - zooming in while trying to line up the perfect shot can make you an easy target. No camping!",
	"The Chaingun's high firerate, damage, ammo pool, and spread help make it a deadly room clearer. Cry some more!",
	"Taunting after an impressive kill can make brief engagements all the more memorable for your victim. Engage in psychological warfare!",
	"In games of Deathmatch without teams, be greedy with the item pickups - if you don't, your enemies will!",
	"Try and predict what your enemy will do next based on their current status. Are they low on health? They may be on their way to a healthpack!",
	"The Railgun can always headshot, even when not scoped in. Use the scope only if absolutely necessary!",
	"The Rocket Launcher may be powerful, but it requires more than random blasting to master. Aim at the feet of your enemies for maximum splash damage!",
	"When you've run out of ammo, your Crowbar is your last resort. When the gun's clackin', get to whackin'!",
	"When bunnyhopping, the sound of your jumps will be audible to enemies - but so will theirs. Keep an ear open!",
	"Loading up an empty Deathmatch map is a great way to familiarize yourself with its layout. Don't be afraid to get a bit of solo practice in before heading out into a game!",
	"Sometimes the best offense is a good defense! Don't always try to push, as doing so may get you killed if ill prepared!",
	"When in a Deathmatch, be sure to stock up on weapons and health before engaging enemies. Your future self will thank you!",
	"Want some extra speed? Try fitting in a rocket jump when bunnyhopping!",
	"Switching weapons in a fight is usually faster than reloading. Think fast!",
	"The Chaingun has a short but notable windup, so it may not be the best option for immediate damage. Judge when to use it carefully!",
	"Don't be afraid to try some fancy moves! Blast an enemy into the sky with the Rocket Launcher, then use the Railgun or Shotgun to finish them off!",
	"Try to reach a vantage point when using powerful primary weapons. If you have the high ground, it's over for your enemies!",
	"Grabbin' pills! Overheal from pills can mean the difference between life and death!",
	"When picking fights, try to consider what direction you're attacking from, and make sure there's an escape route in case things go south!",
	"Try to focus on taking down the merc with the most kills! You wouldn't want them to win, would you? Would you?",
	"Avoid picking fights when you have low HP, run for a health kit!",
	"Be unpredictable with your movement, so enemies will have a harder time landing shots on you! Serpentine!",
	"Spawn points for powerful weapons are often camped by players waiting for them to respawn. Look around before trying to take an important looking gun!",
	"Weapons like the Super Shotgun and Railgun can be very rewarding, but also risky! Make sure you're landing those shots, otherwise you'll wind up a sitting duck!",
	"When you have to shoot, shoot, don't talk! Sorry, the Mercenary asked us to put this tip here. We're not sure what it means!",
	"Remember that above all else, fun trumps victory!",
	"Celebrate all of your victories, even small ones. Practice makes perfect!",
	"Try and memorize how long it takes for pickups to respawn, so you can reach them before anyone else does!"
];
