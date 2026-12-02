export type GameAspect = "square" | "portrait" | "landscape";

export type Game = {
  name: string;
  url: string;
  thumbnail: string;
  square: string | null;
  portrait: string | null;
  landscape: string | null;
  source: "premium" | "timepass" | "local";
  categories: string[];
};

export const GAMES: Game[] = [
  {
    "name": "Avenger Hydra Dash",
    "url": "https://htmlgames.play365game.com/avengerhydrarush/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Avenger Hydra Dash.jpg",
    "portrait": "/Gaming Portrait/Avenger Hydra Dash.jpg",
    "square": "/Gaming SQ/Avenger Hydra Dash.jpg",
    "thumbnail": "/Gaming SQ/Avenger Hydra Dash.jpg"
  },
  {
    "name": "Barbie Cooking",
    "url": "https://htmlgames.play365game.com/barbie-cooking/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Barbie Cooking.jpg",
    "portrait": "/Gaming Portrait/Barbie Cooking.jpg",
    "square": "/Gaming SQ/Barbie Cooking.jpg",
    "thumbnail": "/Gaming SQ/Barbie Cooking.jpg"
  },
  {
    "name": "Barbie MakeUp",
    "url": "https://htmlgames.play365game.com/BarbieMakeUp/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Barbie MakeUp.jpg",
    "portrait": "/Gaming Portrait/Barbie MakeUp.jpg",
    "square": "/Gaming SQ/Barbie MakeUp.jpg",
    "thumbnail": "/Gaming SQ/Barbie MakeUp.jpg"
  },
  {
    "name": "Barbie Sparkle Mountain Ride",
    "url": "https://htmlgames.play365game.com/Barbie%20Sparkle/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Barbie Sparkle Mountain Ride.jpg",
    "portrait": "/Gaming Portrait/Barbie Sparkle Mountain Ride.jpg",
    "square": "/Gaming SQ/Barbie Sparkle Mountain Ride.jpg",
    "thumbnail": "/Gaming SQ/Barbie Sparkle Mountain Ride.jpg"
  },
  {
    "name": "Bugs Bunny - Carrot Chase",
    "url": "https://htmlgames.play365game.com/Bugs%20Bunny%20-%20Carrot%20Chase/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Bugs Bunny - Carrot Chase.jpg",
    "portrait": "/Gaming Portrait/Bugs Bunny - Carrot Chase.jpg",
    "square": "/Gaming SQ/Bugs Bunny - Carrot Chase.jpg",
    "thumbnail": "/Gaming SQ/Bugs Bunny - Carrot Chase.jpg"
  },
  {
    "name": "Bugs Bunny - Dare Diver",
    "url": "https://htmlgames.play365game.com/Bugs%20Bunny%20-%20Dare%20Diver/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Bugs Bunny - Dare Diver.jpg",
    "portrait": "/Gaming Portrait/Bugs Bunny - Dare Diver.jpg",
    "square": "/Gaming SQ/Bugs Bunny - Dare Diver.jpg",
    "thumbnail": "/Gaming SQ/Bugs Bunny - Dare Diver.jpg"
  },
  {
    "name": "Bunnicula - Crop Control",
    "url": "https://htmlgames.play365game.com/Bunnicula%20-%20Crop%20Control/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Bunnicula - Crop Control.jpg",
    "portrait": "/Gaming Portrait/Bunnicula - Crop Control.jpg",
    "square": "/Gaming SQ/Bunnicula - Crop Control.jpg",
    "thumbnail": "/Gaming SQ/Bunnicula - Crop Control.jpg"
  },
  {
    "name": "Bunnicula - Juicy Bites",
    "url": "https://htmlgames.play365game.com/Bunnicula%20-%20Juicy%20Bites/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Bunnicula - Juicy Bites.jpg",
    "portrait": "/Gaming Portrait/Bunnicula - Juicy Bites.jpg",
    "square": "/Gaming SQ/Bunnicula - Juicy Bites.jpg",
    "thumbnail": "/Gaming SQ/Bunnicula - Juicy Bites.jpg"
  },
  {
    "name": "Bunnicula - Kaotic Kitchen",
    "url": "https://htmlgames.play365game.com/Bunnicula%20-%20Kaotic%20Kitchen/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Bunnicula - Kaotic Kitchen.jpg",
    "portrait": "/Gaming Portrait/Bunnicula - Kaotic Kitchen.jpg",
    "square": "/Gaming SQ/Bunnicula - Kaotic Kitchen.jpg",
    "thumbnail": "/Gaming SQ/Bunnicula - Kaotic Kitchen.jpg"
  },
  {
    "name": "Bunnicula - Monster Match",
    "url": "https://htmlgames.play365game.com/Bunnicula%20-%20Monster%20Match/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Bunnicula - Monster Match.jpg",
    "portrait": "/Gaming Portrait/Bunnicula - Monster Match.jpg",
    "square": "/Gaming SQ/Bunnicula - Monster Match.jpg",
    "thumbnail": "/Gaming SQ/Bunnicula - Monster Match.jpg"
  },
  {
    "name": "Bunnicula - Rescuing Harold",
    "url": "https://htmlgames.play365game.com/Bunnicula%20-%20Rescuing%20Harold/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Bunnicula - Rescuing Harold.jpg",
    "portrait": "/Gaming Portrait/Bunnicula - Rescuing Harold.jpg",
    "square": "/Gaming SQ/Bunnicula - Rescuing Harold.jpg",
    "thumbnail": "/Gaming SQ/Bunnicula - Rescuing Harold.jpg"
  },
  {
    "name": "Dennis & Gnasher Unleashed Clone Ranger",
    "url": "https://htmlgames.play365game.com/Dennis%20&%20Gnasher%20Unleashed%20Clone%20Ranger/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Dennis and Gnasher Unleashed Clone Ranger.jpg",
    "portrait": "/Gaming Portrait/Dennis and Gnasher Unleashed Clone Ranger.jpg",
    "square": "/Gaming SQ/Dennis and Gnasher Unleashed Clone Ranger.jpg",
    "thumbnail": "/Gaming SQ/Dennis and Gnasher Unleashed Clone Ranger.jpg"
  },
  {
    "name": "Descendants 2 - Mal Vs Uma",
    "url": "https://htmlgames.play365game.com/malvsuma/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Descendants 2 - Mal Vs Uma.jpg",
    "portrait": "/Gaming Portrait/Descendants 2 - Mal Vs Uma.jpg",
    "square": "/Gaming SQ/Descendants 2 - Mal Vs Uma.jpg",
    "thumbnail": "/Gaming SQ/Descendants 2 - Mal Vs Uma.jpg"
  },
  {
    "name": "DisneyNOW - Cart Blaster",
    "url": "https://htmlgames.play365game.com/DisneyNOW%20-%20Cart%20Blaster/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/DisneyNOW - Cart Blaster.jpg",
    "portrait": "/Gaming Portrait/DisneyNOW - Cart Blaster.jpg",
    "square": "/Gaming SQ/DisneyNOW - Cart Blaster.jpg",
    "thumbnail": "/Gaming SQ/DisneyNOW - Cart Blaster.jpg"
  },
  {
    "name": "Dora and Friends - Legend of the Lost Horses",
    "url": "https://htmlgames.play365game.com/Dora%20and%20Friends%20-%20Legend%20of%20the%20Lost%20Horses/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Dora and Friends - Legend of the Lost Horses.jpg",
    "portrait": "/Gaming Portrait/Dora and Friends - Legend of the Lost Horses.jpg",
    "square": "/Gaming SQ/Dora and Friends - Legend of the Lost Horses.jpg",
    "thumbnail": "/Gaming SQ/Dora and Friends - Legend of the Lost Horses.jpg"
  },
  {
    "name": "Dora",
    "url": "https://htmlgames.play365game.com/dora/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Dora.jpg",
    "portrait": "/Gaming Portrait/Dora.jpg",
    "square": "/Gaming SQ/Dora.jpg",
    "thumbnail": "/Gaming SQ/Dora.jpg"
  },
  {
    "name": "Elena of Avalor - Adventures in Avalor",
    "url": "https://htmlgames.play365game.com/Elena%20Of%20Avalor%20-%20Adventures%20In%20Avalor/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Elena of Avalor - Adventures in Avalor.jpg",
    "portrait": "/Gaming Portrait/Elena of Avalor - Adventures in Avalor.jpg",
    "square": "/Gaming SQ/Elena of Avalor - Adventures in Avalor.jpg",
    "thumbnail": "/Gaming SQ/Elena of Avalor - Adventures in Avalor.jpg"
  },
  {
    "name": "Food Fight",
    "url": "https://htmlgames.play365game.com/foodfight/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Food Fight.jpg",
    "portrait": "/Gaming Portrait/Food Fight.jpg",
    "square": "/Gaming SQ/Food Fight.jpg",
    "thumbnail": "/Gaming SQ/Food Fight.jpg"
  },
  {
    "name": "Goldie & Bear - Fairy Tale Forest Adventures",
    "url": "https://htmlgames.play365game.com/Goldie%20&%20Bear%20-%20Fairy%20Tale%20Forest%20Adventures/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Goldie and Bear - Fairy Tale Forest Adventures.jpg",
    "portrait": "/Gaming Portrait/Goldie and Bear - Fairy Tale Forest Adventures.jpg",
    "square": "/Gaming SQ/Goldie and Bear - Fairy Tale Forest Adventures.jpg",
    "thumbnail": "/Gaming SQ/Goldie and Bear - Fairy Tale Forest Adventures.jpg"
  },
  {
    "name": "Guardians - Defenders of Mathematica",
    "url": "https://htmlgames.play365game.com/Guardians%20-%20Defenders%20Of%20Mathematica/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Guardians - Defenders of Mathematica.jpg",
    "portrait": "/Gaming Portrait/Guardians - Defenders of Mathematica.jpg",
    "square": "/Gaming SQ/Guardians - Defenders of Mathematica.jpg",
    "thumbnail": "/Gaming SQ/Guardians - Defenders of Mathematica.jpg"
  },
  {
    "name": "Henry Danger - What’s Your Danger-Ous Power",
    "url": "https://htmlgames.play365game.com/Henry%20Danger%20-%20Whats%20Your%20Danger%20Ous%20Power/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Henry Danger - What’s Your Danger-Ous Power.jpg",
    "portrait": "/Gaming Portrait/Henry Danger - What’s Your Danger-Ous Power.jpg",
    "square": "/Gaming SQ/Henry Danger - What’s Your Danger-Ous Power.jpg",
    "thumbnail": "/Gaming SQ/Henry Danger - What’s Your Danger-Ous Power.jpg"
  },
  {
    "name": "Henry Danger - Who’s Your Enemy",
    "url": "https://htmlgames.play365game.com/Henry%20Danger%20-%20Whos%20Your%20Enemy/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Henry Danger - Who’s Your Enemy.jpg",
    "portrait": "/Gaming Portrait/Henry Danger - Who’s Your Enemy.jpg",
    "square": "/Gaming SQ/Henry Danger - Who’s Your Enemy.jpg",
    "thumbnail": "/Gaming SQ/Henry Danger - Who’s Your Enemy.jpg"
  },
  {
    "name": "Kim Possible - Mission Improbable",
    "url": "https://htmlgames.play365game.com/Kim%20Possible%20-%20Mission%20Improbable/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Kim Possible - Mission Improbable.jpg",
    "portrait": "/Gaming Portrait/Kim Possible - Mission Improbable.jpg",
    "square": "/Gaming SQ/Kim Possible - Mission Improbable.jpg",
    "thumbnail": "/Gaming SQ/Kim Possible - Mission Improbable.jpg"
  },
  {
    "name": "Kung Fu Panda - Paw’Some Panda",
    "url": "https://htmlgames.play365game.com/Kung%20Fu%20Panda%20-%20PawSome%20Panda/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Kung Fu Panda - Paw’Some Panda.jpg",
    "portrait": "/Gaming Portrait/Kung Fu Panda - Paw’Some Panda.jpg",
    "square": "/Gaming SQ/Kung Fu Panda - Paw’Some Panda.jpg",
    "thumbnail": "/Gaming SQ/Kung Fu Panda - Paw’Some Panda.jpg"
  },
  {
    "name": "LEGO Star Wars Battle Run",
    "url": "https://htmlgames.play365game.com/LEGO%20Star%20Wars%20Battle%20Run/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/LEGO Star Wars Battle Run.jpg",
    "portrait": "/Gaming Portrait/LEGO Star Wars Battle Run.jpg",
    "square": "/Gaming SQ/LEGO Star Wars Battle Run.jpg",
    "thumbnail": "/Gaming SQ/LEGO Star Wars Battle Run.jpg"
  },
  {
    "name": "Looney Tunes - Acme Rocket Dash",
    "url": "https://htmlgames.play365game.com/Looney%20Tunes%20-%20Acme%20Rocket%20Dash/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Looney Tunes - Acme Rocket Dash.jpg",
    "portrait": "/Gaming Portrait/Looney Tunes - Acme Rocket Dash.jpg",
    "square": "/Gaming SQ/Looney Tunes - Acme Rocket Dash.jpg",
    "thumbnail": "/Gaming SQ/Looney Tunes - Acme Rocket Dash.jpg"
  },
  {
    "name": "Looney Tunes - Recess",
    "url": "https://htmlgames.play365game.com/Looney%20Tunes%20-%20Recess/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Looney Tunes - Recess.jpg",
    "portrait": "/Gaming Portrait/Looney Tunes - Recess.jpg",
    "square": "/Gaming SQ/Looney Tunes - Recess.jpg",
    "thumbnail": "/Gaming SQ/Looney Tunes - Recess.jpg"
  },
  {
    "name": "Looney Tunes - Snap",
    "url": "https://htmlgames.play365game.com/Looney%20Tunes%20-%20Snap/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Looney Tunes - Snap.jpg",
    "portrait": "/Gaming Portrait/Looney Tunes - Snap.jpg",
    "square": "/Gaming SQ/Looney Tunes - Snap.jpg",
    "thumbnail": "/Gaming SQ/Looney Tunes - Snap.jpg"
  },
  {
    "name": "Looney Tunes - Tweety Takes Off",
    "url": "https://htmlgames.play365game.com/Looney%20Tunes%20-%20Tweety%20Takes%20Off/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Looney Tunes - Tweety Takes Off.jpg",
    "portrait": "/Gaming Portrait/Looney Tunes - Tweety Takes Off.jpg",
    "square": "/Gaming SQ/Looney Tunes - Tweety Takes Off.jpg",
    "thumbnail": "/Gaming SQ/Looney Tunes - Tweety Takes Off.jpg"
  },
  {
    "name": "Mr Bean - Backyard Junk",
    "url": "https://htmlgames.play365game.com/Mr%20Bean%20-%20Backyard%20Junk/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Mr Bean - Backyard Junk.jpg",
    "portrait": "/Gaming Portrait/Mr Bean - Backyard Junk.jpg",
    "square": "/Gaming SQ/Mr Bean - Backyard Junk.jpg",
    "thumbnail": "/Gaming SQ/Mr Bean - Backyard Junk.jpg"
  },
  {
    "name": "Mr Bean - Bean Skidding",
    "url": "https://htmlgames.play365game.com/Mr%20Bean%20-%20Bean%20Skidding/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Mr Bean - Bean Skidding.jpg",
    "portrait": "/Gaming Portrait/Mr Bean - Bean Skidding.jpg",
    "square": "/Gaming SQ/Mr Bean - Bean Skidding.jpg",
    "thumbnail": "/Gaming SQ/Mr Bean - Bean Skidding.jpg"
  },
  {
    "name": "Mr Bean - Goldfish Loopy Loopy",
    "url": "https://htmlgames.play365game.com/Mr%20Bean%20-%20Goldfish%20Loopy%20Loopy/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Mr Bean - Goldfish Loopy Loopy.jpg",
    "portrait": "/Gaming Portrait/Mr Bean - Goldfish Loopy Loopy.jpg",
    "square": "/Gaming SQ/Mr Bean - Goldfish Loopy Loopy.jpg",
    "thumbnail": "/Gaming SQ/Mr Bean - Goldfish Loopy Loopy.jpg"
  },
  {
    "name": "Mr Bean - Matching Pairs",
    "url": "https://htmlgames.play365game.com/Mr%20Bean%20-%20Matching%20Pairs/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Mr Bean - Matching Pairs.jpg",
    "portrait": "/Gaming Portrait/Mr Bean - Matching Pairs.jpg",
    "square": "/Gaming SQ/Mr Bean - Matching Pairs.jpg",
    "thumbnail": "/Gaming SQ/Mr Bean - Matching Pairs.jpg"
  },
  {
    "name": "Scooby-Doo - Snap",
    "url": "https://htmlgames.play365game.com/Scooby-Doo%20-%20Snap/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Scooby-Doo - Snap.jpg",
    "portrait": "/Gaming Portrait/Scooby-Doo - Snap.jpg",
    "square": "/Gaming SQ/Scooby-Doo - Snap.jpg",
    "thumbnail": "/Gaming SQ/Scooby-Doo - Snap.jpg"
  },
  {
    "name": "Scooby-Doo and Guess Who - Ghost Creator",
    "url": "https://htmlgames.play365game.com/Scooby-Doo%20and%20Guess%20Who%20-%20Ghost%20Creator/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Scooby-Doo and Guess Who - Ghost Creator.jpg",
    "portrait": "/Gaming Portrait/Scooby-Doo and Guess Who - Ghost Creator.jpg",
    "square": "/Gaming SQ/Scooby-Doo and Guess Who - Ghost Creator.jpg",
    "thumbnail": "/Gaming SQ/Scooby-Doo and Guess Who - Ghost Creator.jpg"
  },
  {
    "name": "Scooby-Doo and Guess Who - Midnight Munchies",
    "url": "https://htmlgames.play365game.com/Scooby-Doo%20and%20Guess%20Who%20-%20Midnight%20Munchies/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Scooby-Doo and Guess Who - Midnight Munchies.jpg",
    "portrait": "/Gaming Portrait/Scooby-Doo and Guess Who - Midnight Munchies.jpg",
    "square": "/Gaming SQ/Scooby-Doo and Guess Who - Midnight Munchies.jpg",
    "thumbnail": "/Gaming SQ/Scooby-Doo and Guess Who - Midnight Munchies.jpg"
  },
  {
    "name": "SpongeBob SquarePants - Bikini Bottom Mysteries Search",
    "url": "https://htmlgames.play365game.com/SpongeBob%20Squarepants%20-%20Bikini%20Bottom%20Mysteries%20Search/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/SpongeBob SquarePants - Bikini Bottom Mysteries Search.jpg",
    "portrait": "/Gaming Portrait/SpongeBob SquarePants - Bikini Bottom Mysteries Search.jpg",
    "square": "/Gaming SQ/SpongeBob SquarePants - Bikini Bottom Mysteries Search.jpg",
    "thumbnail": "/Gaming SQ/SpongeBob SquarePants - Bikini Bottom Mysteries Search.jpg"
  },
  {
    "name": "SpongeBob SquarePants - Which Krabby Patty Are You",
    "url": "https://htmlgames.play365game.com/SpongeBob%20SquarePants%20-%20Which%20Krabby%20Patty%20Are%20You/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/SpongeBob SquarePants - Which Krabby Patty Are You.jpg",
    "portrait": "/Gaming Portrait/SpongeBob SquarePants - Which Krabby Patty Are You.jpg",
    "square": "/Gaming SQ/SpongeBob SquarePants - Which Krabby Patty Are You.jpg",
    "thumbnail": "/Gaming SQ/SpongeBob SquarePants - Which Krabby Patty Are You.jpg"
  },
  {
    "name": "Star Wars Rogue One - Boots On The Ground",
    "url": "https://htmlgames.play365game.com/Star%20Wars%20Rogue%20One%20-%20Boots%20On%20The%20Ground/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Star Wars Rogue One - Boots On The Ground.jpg",
    "portrait": "/Gaming Portrait/Star Wars Rogue One - Boots On The Ground.jpg",
    "square": "/Gaming SQ/Star Wars Rogue One - Boots On The Ground.jpg",
    "thumbnail": "/Gaming SQ/Star Wars Rogue One - Boots On The Ground.jpg"
  },
  {
    "name": "Table Tennis Ultra Mega Tournament",
    "url": "https://htmlgames.play365game.com/Table%20Tennis%20Ultra%20Mega%20Tournament/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Table Tennis Ultra Mega Tournament.jpg",
    "portrait": "/Gaming Portrait/Table Tennis Ultra Mega Tournament.jpg",
    "square": "/Gaming SQ/Table Tennis Ultra Mega Tournament.jpg",
    "thumbnail": "/Gaming SQ/Table Tennis Ultra Mega Tournament.jpg"
  },
  {
    "name": "Teenage Mutant Ninja Turtles - Bumper Bros",
    "url": "https://htmlgames.play365game.com/Teenage%20Mutant%20Ninja%20Turtles%20-%20Bumper%20Bros/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Teenage Mutant Ninja Turtles - Bumper Bros.jpg",
    "portrait": "/Gaming Portrait/Teenage Mutant Ninja Turtles - Bumper Bros.jpg",
    "square": "/Gaming SQ/Teenage Mutant Ninja Turtles - Bumper Bros.jpg",
    "thumbnail": "/Gaming SQ/Teenage Mutant Ninja Turtles - Bumper Bros.jpg"
  },
  {
    "name": "Teenage Mutant Ninja Turtles - City Showdown",
    "url": "https://htmlgames.play365game.com/Teenage%20Mutant%20Ninja%20Turtles%20-%20City%20Showdown/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Teenage Mutant Ninja Turtles - City Showdown.jpg",
    "portrait": "/Gaming Portrait/Teenage Mutant Ninja Turtles - City Showdown.jpg",
    "square": "/Gaming SQ/Teenage Mutant Ninja Turtles - City Showdown.jpg",
    "thumbnail": "/Gaming SQ/Teenage Mutant Ninja Turtles - City Showdown.jpg"
  },
  {
    "name": "Teenage Mutant Ninja Turtles - Epic Mutant Missions",
    "url": "https://htmlgames.play365game.com/Teenage%20Mutant%20Ninja%20Turtles%20-%20Epic%20Mutant%20Missions/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Teenage Mutant Ninja Turtles - Epic Mutant Missions.jpg",
    "portrait": "/Gaming Portrait/Teenage Mutant Ninja Turtles - Epic Mutant Missions.jpg",
    "square": "/Gaming SQ/Teenage Mutant Ninja Turtles - Epic Mutant Missions.jpg",
    "thumbnail": "/Gaming SQ/Teenage Mutant Ninja Turtles - Epic Mutant Missions.jpg"
  },
  {
    "name": "The Adventures of Puss in Boots - Barrel Run",
    "url": "https://htmlgames.play365game.com/The%20Adventures%20of%20Puss%20In%20Boots%20-%20Barrel%20Run/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/The Adventures of Puss in Boots - Barrel Run.jpg",
    "portrait": "/Gaming Portrait/The Adventures of Puss in Boots - Barrel Run.jpg",
    "square": "/Gaming SQ/The Adventures of Puss in Boots - Barrel Run.jpg",
    "thumbnail": "/Gaming SQ/The Adventures of Puss in Boots - Barrel Run.jpg"
  },
  {
    "name": "The Adventures of Puss in Boots - Catch The Thief",
    "url": "https://htmlgames.play365game.com/The%20Adventures%20of%20Puss%20In%20Boots%20-%20Catch%20The%20Thief/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/The Adventures of Puss in Boots - Catch The Thief.jpg",
    "portrait": "/Gaming Portrait/The Adventures of Puss in Boots - Catch The Thief.jpg",
    "square": "/Gaming SQ/The Adventures of Puss in Boots - Catch The Thief.jpg",
    "thumbnail": "/Gaming SQ/The Adventures of Puss in Boots - Catch The Thief.jpg"
  },
  {
    "name": "The Powerpuff Girls - Hypno Bliss",
    "url": "https://htmlgames.play365game.com/The%20Powerpuff%20Girls%20-%20Hypno%20Bliss/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/The Powerpuff Girls - Hypno Bliss.jpg",
    "portrait": "/Gaming Portrait/The Powerpuff Girls - Hypno Bliss.jpg",
    "square": "/Gaming SQ/The Powerpuff Girls - Hypno Bliss.jpg",
    "thumbnail": "/Gaming SQ/The Powerpuff Girls - Hypno Bliss.jpg"
  },
  {
    "name": "The Powerpuff Girls - Mech Mayhem",
    "url": "https://htmlgames.play365game.com/The%20Powerpuff%20Girls%20-%20Mech%20Mayhem/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/The Powerpuff Girls - Mech Mayhem.jpg",
    "portrait": "/Gaming Portrait/The Powerpuff Girls - Mech Mayhem.jpg",
    "square": "/Gaming SQ/The Powerpuff Girls - Mech Mayhem.jpg",
    "thumbnail": "/Gaming SQ/The Powerpuff Girls - Mech Mayhem.jpg"
  },
  {
    "name": "The Powerpuff Girls - Morning Mix Up",
    "url": "https://htmlgames.play365game.com/The%20Powerpuff%20Girls%20-%20Morning%20Mix%20Up/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/The Powerpuff Girls - Morning Mix Up.jpg",
    "portrait": "/Gaming Portrait/The Powerpuff Girls – Morning Mix-Up.jpg",
    "square": "/Gaming SQ/The Powerpuff Girls - Morning Mix Up.jpg",
    "thumbnail": "/Gaming SQ/The Powerpuff Girls - Morning Mix Up.jpg"
  },
  {
    "name": "Thundercats - Roar Character Creator",
    "url": "https://htmlgames.play365game.com/Thundercats%20-%20Roar%20Character%20Creator/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Thundercats - Roar Character Creator.jpg",
    "portrait": "/Gaming Portrait/Thundercats - Roar Character Creator.jpg",
    "square": "/Gaming SQ/Thundercats - Roar Character Creator.jpg",
    "thumbnail": "/Gaming SQ/Thundercats - Roar Character Creator.jpg"
  },
  {
    "name": "Tom and Jerry - Backyard Hoops",
    "url": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Backyard%20Hoops/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Tom and Jerry - Backyard Hoops.jpg",
    "portrait": "/Gaming Portrait/Tom and Jerry - Backyard Hoops.jpg",
    "square": "/Gaming SQ/Tom and Jerry - Backyard Hoops.jpg",
    "thumbnail": "/Gaming SQ/Tom and Jerry - Backyard Hoops.jpg"
  },
  {
    "name": "Tom and Jerry - Blast Off",
    "url": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Blast%20Off/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Tom and Jerry - Blast Off.jpg",
    "portrait": "/Gaming Portrait/Tom and Jerry - Blast Off.jpg",
    "square": "/Gaming SQ/Tom and Jerry - Blast Off.jpg",
    "thumbnail": "/Gaming SQ/Tom and Jerry - Blast Off.jpg"
  },
  {
    "name": "Tom and Jerry - Broom Riders",
    "url": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Broom%20Riders/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Tom and Jerry - Broom Riders.jpg",
    "portrait": "/Gaming Portrait/Tom and Jerry - Broom Riders.jpg",
    "square": "/Gaming SQ/Tom and Jerry - Broom Riders.jpg",
    "thumbnail": "/Gaming SQ/Tom and Jerry - Broom Riders.jpg"
  },
  {
    "name": "Tom and Jerry - Cats Gone Bats",
    "url": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Cats%20Gone%20Bats/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Tom and Jerry - Cats Gone Bats.jpg",
    "portrait": "/Gaming Portrait/Tom and Jerry - Cats Gone Bats.jpg",
    "square": "/Gaming SQ/Tom and Jerry - Cats Gone Bats.jpg",
    "thumbnail": "/Gaming SQ/Tom and Jerry - Cats Gone Bats.jpg"
  },
  {
    "name": "Tom and Jerry - Chasing Jerry",
    "url": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Chasing%20Jerry/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Tom and Jerry - Chasing Jerry.jpg",
    "portrait": "/Gaming Portrait/Tom and Jerry - Chasing Jerry.jpg",
    "square": "/Gaming SQ/Tom and Jerry - Chasing Jerry.jpg",
    "thumbnail": "/Gaming SQ/Tom and Jerry - Chasing Jerry.jpg"
  },
  {
    "name": "Tom and Jerry - Dont Make a Mess",
    "url": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Dont%20Make%20A%20Mess/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Tom and Jerry - Dont Make a Mess.jpg",
    "portrait": "/Gaming Portrait/Tom and Jerry - Dont Make a Mess.jpg",
    "square": "/Gaming SQ/Tom and Jerry - Dont Make a Mess.jpg",
    "thumbnail": "/Gaming SQ/Tom and Jerry - Dont Make a Mess.jpg"
  },
  {
    "name": "Tom and Jerry - Dress Up",
    "url": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Dress%20Up/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Tom and Jerry - Dress Up.jpg",
    "portrait": "/Gaming Portrait/Tom and Jerry - Dress Up.jpg",
    "square": "/Gaming SQ/Tom and Jerry - Dress Up.jpg",
    "thumbnail": "/Gaming SQ/Tom and Jerry - Dress Up.jpg"
  },
  {
    "name": "Tom and Jerry - Freefalling Tom",
    "url": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Freefalling%20Tom/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Tom and Jerry - Freefalling Tom.jpg",
    "portrait": "/Gaming Portrait/Tom and Jerry - Freefalling Tom.jpg",
    "square": "/Gaming SQ/Tom and Jerry - Freefalling Tom.jpg",
    "thumbnail": "/Gaming SQ/Tom and Jerry - Freefalling Tom.jpg"
  },
  {
    "name": "Tom and Jerry - Matching Pals",
    "url": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Matching%20Pairs/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/Tom and Jerry - Matching Pals.jpg",
    "portrait": "/Gaming Portrait/Tom and Jerry - Matching Pals.jpg",
    "square": "/Gaming SQ/Tom and Jerry - Matching Pals.jpg",
    "thumbnail": "/Gaming SQ/Tom and Jerry - Matching Pals.jpg"
  },
  {
    "name": "X-Wing Fighter",
    "url": "https://htmlgames.play365game.com/X-Wing%20Fighter/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": "/Gaming Landscape/X-Wing Fighter.jpg",
    "portrait": "/Gaming Portrait/X-Wing Fighter.jpg",
    "square": "/Gaming SQ/X-Wing Fighter.jpg",
    "thumbnail": "/Gaming SQ/X-Wing Fighter.jpg"
  },
  {
    "name": "Pond",
    "url": "https://htmlgames.play365game.com/Pond/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/Pond.jpg",
    "square": "/Gaming SQ/Pond.jpg",
    "thumbnail": "/Gaming SQ/Pond.jpg"
  },
  {
    "name": "Racer",
    "url": "https://htmlgames.play365game.com/Racer/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/Racer.jpg",
    "square": "/Gaming SQ/Racer.jpg",
    "thumbnail": "/Gaming SQ/Racer.jpg"
  },
  {
    "name": "Bear Chase",
    "url": "https://htmlgames.play365game.com/bearchase/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/bearchase.jpg",
    "square": "/Gaming SQ/bearchase.jpg",
    "thumbnail": "/Gaming SQ/bearchase.jpg"
  },
  {
    "name": "Egggo",
    "url": "https://htmlgames.play365game.com/egggo/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/EggGo.jpg",
    "square": "/Gaming SQ/EggGo.jpg",
    "thumbnail": "/Gaming SQ/EggGo.jpg"
  },
  {
    "name": "Jack Adventures",
    "url": "https://htmlgames.play365game.com/jackadventures/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/jackadventures.jpg",
    "square": "/Gaming SQ/jackadventures.jpg",
    "thumbnail": "/Gaming SQ/jackadventures.jpg"
  },
  {
    "name": "Beer Pushing",
    "url": "https://htmlgames.play365game.com/beerpushing/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/beerpushing.jpg",
    "square": "/Gaming SQ/beerpushing.jpg",
    "thumbnail": "/Gaming SQ/beerpushing.jpg"
  },
  {
    "name": "Match Color",
    "url": "https://htmlgames.play365game.com/Match-color/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/Match-color.jpg",
    "square": "/Gaming SQ/Match-color.jpg",
    "thumbnail": "/Gaming SQ/Match-color.jpg"
  },
  {
    "name": "Goof Runner",
    "url": "https://htmlgames.play365game.com/goofrunner/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/goofrunner.jpg",
    "square": "/Gaming SQ/goofrunner.jpg",
    "thumbnail": "/Gaming SQ/goofrunner.jpg"
  },
  {
    "name": "Heroin Super Action Adventure",
    "url": "https://htmlgames.play365game.com/heroinsuperactionadventure/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/heroinsuperactionadventure.jpg",
    "square": "/Gaming SQ/heroinsuperactionadventure.jpg",
    "thumbnail": "/Gaming SQ/heroinsuperactionadventure.jpg"
  },
  {
    "name": "Hurdles",
    "url": "https://htmlgames.play365game.com/hurdles/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/hurdles.jpg",
    "square": "/Gaming SQ/hurdles.jpg",
    "thumbnail": "/Gaming SQ/hurdles.jpg"
  },
  {
    "name": "Airport Rush",
    "url": "https://htmlgames.play365game.com/airportrush/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/airportrush.jpg",
    "square": "/Gaming SQ/airportrush.jpg",
    "thumbnail": "/Gaming SQ/airportrush.jpg"
  },
  {
    "name": "Copter",
    "url": "https://htmlgames.play365game.com/Copter/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/Copter.jpg",
    "square": "/Gaming SQ/Copter.jpg",
    "thumbnail": "/Gaming SQ/Copter.jpg"
  },
  {
    "name": "Dark Country",
    "url": "https://htmlgames.play365game.com/Dark-Country/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/DarkCountry.jpg",
    "square": "/Gaming SQ/DarkCountry.jpg",
    "thumbnail": "/Gaming SQ/DarkCountry.jpg"
  },
  {
    "name": "Mini Golf World",
    "url": "https://htmlgames.play365game.com/minigolfworld/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/minigolfworld.jpg",
    "square": "/Gaming SQ/minigolfworld.jpg",
    "thumbnail": "/Gaming SQ/minigolfworld.jpg"
  },
  {
    "name": "Violence Run",
    "url": "https://htmlgames.play365game.com/violencerun/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/violencerun.jpg",
    "square": "/Gaming SQ/violencerun.jpg",
    "thumbnail": "/Gaming SQ/violencerun.jpg"
  },
  {
    "name": "Pin The Ball",
    "url": "https://htmlgames.play365game.com/pin-the-ball/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/pintheball.jpg",
    "square": "/Gaming SQ/pintheball.jpg",
    "thumbnail": "/Gaming SQ/pintheball.jpg"
  },
  {
    "name": "Catch The Monster",
    "url": "https://htmlgames.play365game.com/catchthemonster/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/catchthemonster.jpg",
    "square": "/Gaming SQ/catchthemonster.jpg",
    "thumbnail": "/Gaming SQ/catchthemonster.jpg"
  },
  {
    "name": "Babel",
    "url": "https://htmlgames.play365game.com/babel/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/babel.jpg",
    "square": "/Gaming SQ/babel.jpg",
    "thumbnail": "/Gaming SQ/babel.jpg"
  },
  {
    "name": "Terror Attack",
    "url": "https://htmlgames.play365game.com/Terror-Attack/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/TerrorAttack.jpg",
    "square": "/Gaming SQ/TerrorAttack.jpg",
    "thumbnail": "/Gaming SQ/TerrorAttack.jpg"
  },
  {
    "name": "Bottle Shoot",
    "url": "https://htmlgames.play365game.com/bottle-shoot/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/bottleshoot.jpg",
    "square": "/Gaming SQ/bottleshoot.jpg",
    "thumbnail": "/Gaming SQ/bottleshoot.jpg"
  },
  {
    "name": "Great Air Battles",
    "url": "https://htmlgames.play365game.com/greatairbattles/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/greatairbattles.jpg",
    "square": "/Gaming SQ/greatairbattles.jpg",
    "thumbnail": "/Gaming SQ/greatairbattles.jpg"
  },
  {
    "name": "Rail Rush",
    "url": "https://htmlgames.play365game.com/railrush/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/railrush.jpg",
    "square": "/Gaming SQ/railrush.jpg",
    "thumbnail": "/Gaming SQ/railrush.jpg"
  },
  {
    "name": "Trick Shot Ball",
    "url": "https://htmlgames.play365game.com/trickshotball/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/trickshotball.jpg",
    "square": "/Gaming SQ/trickshotball.jpg",
    "thumbnail": "/Gaming SQ/trickshotball.jpg"
  },
  {
    "name": "Storm Shadow Runner",
    "url": "https://htmlgames.play365game.com/stormshadowrunner/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/stormshadowrunner.jpg",
    "square": "/Gaming SQ/stormshadowrunner.jpg",
    "thumbnail": "/Gaming SQ/stormshadowrunner.jpg"
  },
  {
    "name": "Forest Game",
    "url": "https://htmlgames.play365game.com/forestgame/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/forestgame.jpg",
    "square": "/Gaming SQ/forestgame.jpg",
    "thumbnail": "/Gaming SQ/forestgame.jpg"
  },
  {
    "name": "Princess Goldblade",
    "url": "https://htmlgames.play365game.com/princessgoldblade/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/princessgoldblade.jpg",
    "square": "/Gaming SQ/princessgoldblade.jpg",
    "thumbnail": "/Gaming SQ/princessgoldblade.jpg"
  },
  {
    "name": "Side Chain",
    "url": "https://htmlgames.play365game.com/Side-Chain/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/SideChain.jpg",
    "square": "/Gaming SQ/SideChain.jpg",
    "thumbnail": "/Gaming SQ/SideChain.jpg"
  },
  {
    "name": "Tom Jump",
    "url": "https://htmlgames.play365game.com/tom-jump/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/tom-jump.jpg",
    "square": "/Gaming SQ/tom-jump.jpg",
    "thumbnail": "/Gaming SQ/tom-jump.jpg"
  },
  {
    "name": "Duck Shooter",
    "url": "https://htmlgames.play365game.com/duckshooter/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/duckshooter.jpg",
    "square": "/Gaming SQ/duckshooter.jpg",
    "thumbnail": "/Gaming SQ/duckshooter.jpg"
  },
  {
    "name": "Mind Grands",
    "url": "https://htmlgames.play365game.com/mind-grands/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/mindgrands.jpg",
    "square": "/Gaming SQ/mindgrands.jpg",
    "thumbnail": "/Gaming SQ/mindgrands.jpg"
  },
  {
    "name": "Ball Up",
    "url": "https://htmlgames.play365game.com/ballup/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/ballup.jpg",
    "square": "/Gaming SQ/ballup.jpg",
    "thumbnail": "/Gaming SQ/ballup.jpg"
  },
  {
    "name": "Dino Bubbles",
    "url": "https://htmlgames.play365game.com/dinobubbles/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/dinobubbles.jpg",
    "square": "/Gaming SQ/dinobubbles.jpg",
    "thumbnail": "/Gaming SQ/dinobubbles.jpg"
  },
  {
    "name": "Ghost Country",
    "url": "https://htmlgames.play365game.com/Ghost-Country/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/GhostCountry.jpg",
    "square": "/Gaming SQ/GhostCountry.jpg",
    "thumbnail": "/Gaming SQ/GhostCountry.jpg"
  },
  {
    "name": "Air Hockey",
    "url": "https://htmlgames.play365game.com/airhockey/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/Airhockey.jpg",
    "square": "/Gaming SQ/Airhockey.jpg",
    "thumbnail": "/Gaming SQ/Airhockey.jpg"
  },
  {
    "name": "Clan Samurai",
    "url": "https://htmlgames.play365game.com/clansamurai/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/clansamurai.jpg",
    "square": "/Gaming SQ/clansamurai.jpg",
    "thumbnail": "/Gaming SQ/clansamurai.jpg"
  },
  {
    "name": "Spongebob Squarepants - Marble Bash",
    "url": "https://htmlgames.play365game.com/Spongebob%20Squarepants%20-%20Marble%20Bash/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/SpongebobSquarepantsMarbleBash.jpg",
    "square": "/Gaming SQ/SpongebobSquarepantsMarbleBash.jpg",
    "thumbnail": "/Gaming SQ/SpongebobSquarepantsMarbleBash.jpg"
  },
  {
    "name": "Plane",
    "url": "https://htmlgames.play365game.com/Plane/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/Plane.jpg",
    "square": "/Gaming SQ/Plane.jpg",
    "thumbnail": "/Gaming SQ/Plane.jpg"
  },
  {
    "name": "Dont Miss",
    "url": "https://htmlgames.play365game.com/dontmiss/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/dontmiss.jpg",
    "square": "/Gaming SQ/dontmiss.jpg",
    "thumbnail": "/Gaming SQ/dontmiss.jpg"
  },
  {
    "name": "Save Life",
    "url": "https://htmlgames.play365game.com/save-life/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/savelife.jpg",
    "square": "/Gaming SQ/savelife.jpg",
    "thumbnail": "/Gaming SQ/savelife.jpg"
  },
  {
    "name": "Duetto",
    "url": "https://htmlgames.play365game.com/Duetto/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/Duetto.jpg",
    "square": "/Gaming SQ/Duetto.jpg",
    "thumbnail": "/Gaming SQ/Duetto.jpg"
  },
  {
    "name": "Color Valley",
    "url": "https://htmlgames.play365game.com/colorvalley/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/colorvalley.jpg",
    "square": "/Gaming SQ/colorvalley.jpg",
    "thumbnail": "/Gaming SQ/colorvalley.jpg"
  },
  {
    "name": "Pancake Pile Up",
    "url": "https://htmlgames.play365game.com/pancakepileup/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/pancakepileup.jpg",
    "square": "/Gaming SQ/pancakepileup.jpg",
    "thumbnail": "/Gaming SQ/pancakepileup.jpg"
  },
  {
    "name": "Crazy Runner",
    "url": "https://htmlgames.play365game.com/crazyrunner/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/crazyrunner.jpg",
    "square": "/Gaming SQ/crazyrunner.jpg",
    "thumbnail": "/Gaming SQ/crazyrunner.jpg"
  },
  {
    "name": "SpongeBob SquarePants - Lost Treasures",
    "url": "https://htmlgames.play365game.com/SpongeBob%20SquarePants%20-%20Lost%20Treasures/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/SpongeBobSquarePantsLostTreasures.jpg",
    "square": "/Gaming SQ/SpongeBobSquarePantsLostTreasures.jpg",
    "thumbnail": "/Gaming SQ/SpongeBobSquarePantsLostTreasures.jpg"
  },
  {
    "name": "Time Ball",
    "url": "https://htmlgames.play365game.com/timeball/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/timeball.jpg",
    "square": "/Gaming SQ/timeball.jpg",
    "thumbnail": "/Gaming SQ/timeball.jpg"
  },
  {
    "name": "Candy Super Lines",
    "url": "https://htmlgames.play365game.com/candysuperlines/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/candysuperlines.jpg",
    "square": "/Gaming SQ/candysuperlines.jpg",
    "thumbnail": "/Gaming SQ/candysuperlines.jpg"
  },
  {
    "name": "Kill Rabbit",
    "url": "https://htmlgames.play365game.com/Kill-Rabbit/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/Kill-Rabbit.jpg",
    "square": "/Gaming SQ/Kill-Rabbit.jpg",
    "thumbnail": "/Gaming SQ/Kill-Rabbit.jpg"
  },
  {
    "name": "Fishing Frenzy",
    "url": "https://htmlgames.play365game.com/fishingfrenzy/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/fishingfrenzy.jpg",
    "square": "/Gaming SQ/fishingfrenzy.jpg",
    "thumbnail": "/Gaming SQ/fishingfrenzy.jpg"
  },
  {
    "name": "Reasoning",
    "url": "https://htmlgames.play365game.com/Reasoning/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/Reasoning.jpg",
    "square": "/Gaming SQ/Reasoning.jpg",
    "thumbnail": "/Gaming SQ/Reasoning.jpg"
  },
  {
    "name": "Hanuman",
    "url": "https://htmlgames.play365game.com/Hanuman/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/Hanuman.jpg",
    "square": "/Gaming SQ/Hanuman.jpg",
    "thumbnail": "/Gaming SQ/Hanuman.jpg"
  },
  {
    "name": "5 Fruit",
    "url": "https://htmlgames.play365game.com/5fruit/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/5Fruit.jpg",
    "square": "/Gaming SQ/5Fruit.jpg",
    "thumbnail": "/Gaming SQ/5Fruit.jpg"
  },
  {
    "name": "Burger Maker",
    "url": "https://htmlgames.play365game.com/burgermaker/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/burgermaker.jpg",
    "square": "/Gaming SQ/burgermaker.jpg",
    "thumbnail": "/Gaming SQ/burgermaker.jpg"
  },
  {
    "name": "Freaky Math",
    "url": "https://htmlgames.play365game.com/freakymath/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/freakymath.jpg",
    "square": "/Gaming SQ/freakymath.jpg",
    "thumbnail": "/Gaming SQ/freakymath.jpg"
  },
  {
    "name": "Indiara And The Skull Gold",
    "url": "https://htmlgames.play365game.com/indiaraandtheskullgold/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/indiaraandtheskullgold.jpg",
    "square": "/Gaming SQ/indiaraandtheskullgold.jpg",
    "thumbnail": "/Gaming SQ/indiaraandtheskullgold.jpg"
  },
  {
    "name": "Chimney Port",
    "url": "https://htmlgames.play365game.com/Chimney-Port/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/ChimneyPort.jpg",
    "square": "/Gaming SQ/ChimneyPort.jpg",
    "thumbnail": "/Gaming SQ/ChimneyPort.jpg"
  },
  {
    "name": "Swing",
    "url": "https://htmlgames.play365game.com/swing/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/swing.jpg",
    "square": "/Gaming SQ/swing.jpg",
    "thumbnail": "/Gaming SQ/swing.jpg"
  },
  {
    "name": "Block It",
    "url": "https://htmlgames.play365game.com/blockit/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/blockit.jpg",
    "square": "/Gaming SQ/blockit.jpg",
    "thumbnail": "/Gaming SQ/blockit.jpg"
  },
  {
    "name": "Blue Story",
    "url": "https://htmlgames.play365game.com/bluestory/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/bluestory.jpg",
    "square": "/Gaming SQ/bluestory.jpg",
    "thumbnail": "/Gaming SQ/bluestory.jpg"
  },
  {
    "name": "Ninja Jumper",
    "url": "https://htmlgames.play365game.com/ninja-jumper/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/ninjajumper.jpg",
    "square": "/Gaming SQ/ninjajumper.jpg",
    "thumbnail": "/Gaming SQ/ninjajumper.jpg"
  },
  {
    "name": "Bike Speed",
    "url": "https://htmlgames.play365game.com/bikespeed/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/bikespeed.jpg",
    "square": "/Gaming SQ/bikespeed.jpg",
    "thumbnail": "/Gaming SQ/bikespeed.jpg"
  },
  {
    "name": "Circle Traffic",
    "url": "https://htmlgames.play365game.com/circletraffic/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/circletraffic.jpg",
    "square": "/Gaming SQ/circletraffic.jpg",
    "thumbnail": "/Gaming SQ/circletraffic.jpg"
  },
  {
    "name": "Balloon Paradise",
    "url": "https://htmlgames.play365game.com/balloonparadise/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/balloonparadise.jpg",
    "square": "/Gaming SQ/balloonparadise.jpg",
    "thumbnail": "/Gaming SQ/balloonparadise.jpg"
  },
  {
    "name": "Flying Bird",
    "url": "https://htmlgames.play365game.com/flyingbird/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/flyingbird.jpg",
    "square": "/Gaming SQ/flyingbird.jpg",
    "thumbnail": "/Gaming SQ/flyingbird.jpg"
  },
  {
    "name": "Tank Defender",
    "url": "https://htmlgames.play365game.com/tankdefender/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/tankdefender.jpg",
    "square": "/Gaming SQ/tankdefender.jpg",
    "thumbnail": "/Gaming SQ/tankdefender.jpg"
  },
  {
    "name": "Birds Jump",
    "url": "https://htmlgames.play365game.com/Birds-Jump/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/BirdsJump.jpg",
    "square": "/Gaming SQ/BirdsJump.jpg",
    "thumbnail": "/Gaming SQ/BirdsJump.jpg"
  },
  {
    "name": "Sky War",
    "url": "https://htmlgames.play365game.com/sky-war/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/skywar.jpg",
    "square": "/Gaming SQ/skywar.jpg",
    "thumbnail": "/Gaming SQ/skywar.jpg"
  },
  {
    "name": "Bingo",
    "url": "https://htmlgames.play365game.com/bingo/",
    "source": "premium",
    "categories": [
      "Premium"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/bingo.jpg",
    "square": "/Gaming SQ/bingo.jpg",
    "thumbnail": "/Gaming SQ/bingo.jpg"
  },
  {
    "name": "Mine Rusher",
    "url": "https://cdn.timepass.games/games/05cb773c-9b54-4773-aedc-24a42b568584/aee3cd6b-808d-432b-be3d-e0efe6b2f2ee/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/b74fdc93-2184-4ece-805b-069e21ba4845.webp"
  },
  {
    "name": "Sling Tomb",
    "url": "https://cdn.timepass.games/games/66550db6-b343-4464-b34c-8bbd70119da7/50a48faa-d9af-4264-80d1-b85981c4ccc7/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/16883c16-6aa3-48af-8254-3ec167bf1810.webp"
  },
  {
    "name": "Mahjong Solitaire",
    "url": "https://cdn.timepass.games/games/bc929069-0670-49fd-821f-c3085604e9d8/e94f1719-5136-4dd5-b8ea-8a1b72874a96/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/adf199f1-858e-46ac-bcc8-98e689f90cae.webp"
  },
  {
    "name": "Draw The Rest",
    "url": "https://cdn.timepass.games/games/f67c362d-1b8e-43f9-a664-5fdacd00566f/deb2af43-72f7-4ff2-bda6-c90541553fc3/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/bb13f01c-c64f-4d73-a94e-216dd5c70d2f.webp"
  },
  {
    "name": "Plane Shooter",
    "url": "https://cdn.timepass.games/games/3a629624-e93b-4254-a3b7-2a6dd672603e/f87a5424-8e8d-43c9-b637-67bd0815dfec/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/778f333c-e577-4c42-b173-0f727f2d69d4.webp"
  },
  {
    "name": "Pinball",
    "url": "https://cdn.timepass.games/games/638590c1-dffd-4472-aab5-e487876cf40b/b9e29477-30f5-40be-a068-3cd6c74b2d22/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Arcade"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/86effeca-2f9b-471e-8222-81b418154c30.webp"
  },
  {
    "name": "Draw Parking",
    "url": "https://cdn.timepass.games/games/76edfca4-d152-41f3-9b85-121afd48114d/9b8afc52-8ae7-43dd-b708-a3b85d30ec99/",
    "source": "timepass",
    "categories": [
      "Top 10 Games",
      "All Games",
      "Easy to Play"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/0e0b6ae2-1089-44ad-923a-1fc66f372aa5.webp"
  },
  {
    "name": "Disk Throw",
    "url": "https://cdn.timepass.games/games/3e9874b7-6ae2-4b1d-a03f-e4e7afb8b21d/3fc4f7ef-6e82-4f5d-b76b-0a5cf6a62c12/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/rdkmdgzgne.webp"
  },
  {
    "name": "Golf Field",
    "url": "https://cdn.timepass.games/games/ad679fcd-8d23-4fae-958e-e5458d85c3cb/590501a3-5b54-4ea2-9f26-8051ce278504/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Arcade"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/b5a85350-4415-4ad8-902d-5ad3993de95e.webp"
  },
  {
    "name": "Jumping Ball",
    "url": "https://cdn.timepass.games/games/365c0a8d-fe76-479e-ab21-01e42eeaa13d/d2677155-073e-4a87-b4b7-a0bb60deb534/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Arcade"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/256b8f7d-d967-42c3-a19f-0592eab7696c.webp"
  },
  {
    "name": "Word Search 2",
    "url": "https://cdn.timepass.games/games/cd325bd8-f518-4a47-b5b5-8260d49b7a64/b6355aec-ef96-4008-a695-eb2663869d5b/",
    "source": "timepass",
    "categories": [
      "Top 10 Games",
      "All Games",
      "Easy to Play",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/96fcf343-0f18-47e9-8e97-db78351bd40c.webp"
  },
  {
    "name": "Path Control",
    "url": "https://cdn.timepass.games/games/7cf88aaf-ff21-4ddf-8151-8cefe72374a4/da389ea3-a94a-473b-85b6-ff65d2595ace/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/dibafecjwc.webp"
  },
  {
    "name": "Rope Bawling",
    "url": "https://cdn.timepass.games/games/c87d3aef-358a-4db1-9543-f31f40144236/22519678-ead9-423c-84c6-e40bdb7d01d6/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Arcade"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/chafyrtssj.webp"
  },
  {
    "name": "Water Sort 2",
    "url": "https://cdn.timepass.games/games/d4f51a91-ac7d-4e51-8743-aeb04aa785cc/77699e88-698d-4be3-ac00-cfff056485c9/",
    "source": "timepass",
    "categories": [
      "Top 10 Games",
      "All Games",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/8bcbaffc-36b7-49a9-8a6e-4ee911a9290d.webp"
  },
  {
    "name": "Happy Filled Glass 3",
    "url": "https://cdn.timepass.games/games/8e40178e-2457-4dc1-ae60-add884f03f54/7f463157-8984-48fe-86e7-467047a4746b/",
    "source": "timepass",
    "categories": [
      "Top 10 Games",
      "All Games",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/f804e254-5946-4ee3-b400-a4d4cd4eafa3.webp"
  },
  {
    "name": "Filled Glass",
    "url": "https://cdn.timepass.games/games/39b82257-d32b-4635-ab73-e338e7092e3b/d0cf5ca1-f0f5-44a9-8a12-aa0f9985e320/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/tpbgwvlcek.webp"
  },
  {
    "name": "Zombie Crusher",
    "url": "https://cdn.timepass.games/games/9cac2c11-67b6-4303-891a-f3c5fe9d4b03/a15f234b-2818-4ea1-91d9-1f8e30e5a396/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Action"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/ebf2dbe2-7ecc-463a-a844-946bb4b275b4.webp"
  },
  {
    "name": "Soccer Free Kick",
    "url": "https://cdn.timepass.games/games/7fef838f-cb11-4296-b289-d1b44236a66c/d85f3049-c241-4204-a045-9df040dd7137/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Action"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/lcxgyvpymf.webp"
  },
  {
    "name": "Coloured Water And Pin",
    "url": "https://cdn.timepass.games/games/1cf52380-4aa2-40a1-b255-d76e8f99c920/48a669cb-d918-4672-ad3b-be0ea0eb7bc1/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://media.simpleviralgames.com/images/swtnvgdxne.webp"
  },
  {
    "name": "Flappy UFO",
    "url": "https://cdn.timepass.games/games/bc249551-0bce-46d0-9760-3d249d2db2c9/e7c52d5c-d943-4662-9fe8-8607751dcaac/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Action"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/f9d2fe90-da86-4c3f-8da0-179e6a8fefeb.webp"
  },
  {
    "name": "Racoon Rescue",
    "url": "https://cdn.timepass.games/games/8a31626c-daea-47ef-8112-ec3388960b10/cee72dd3-bc59-4305-8876-51abc46360c5/",
    "source": "timepass",
    "categories": [
      "Top 10 Games",
      "All Games",
      "Action"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/qawbgrinzp.webp"
  },
  {
    "name": "Fantasy Forest",
    "url": "https://cdn.timepass.games/games/a640e65e-f8cf-45ed-904b-6f95e125c358/699be819-8b88-4e6d-a042-c3c0f5bcfc62/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/xvmhylbhxe.webp"
  },
  {
    "name": "Dig The Way Up",
    "url": "https://cdn.timepass.games/games/2bb41d75-521a-4905-bfde-819db24e353f/87afae6f-005d-4366-8a17-d96ab07673e6/",
    "source": "timepass",
    "categories": [
      "Top 10 Games",
      "All Games",
      "Easy to Play",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/bfjgemfozs.webp"
  },
  {
    "name": "Word Game",
    "url": "https://cdn.timepass.games/games/538ff814-69c1-4bea-a072-a2ca6504ff95/26254883-f4c0-4fdc-bc15-6f58e15c9c06/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/d6757053-2cc4-45cf-89aa-bbe21f215f2c.webp"
  },
  {
    "name": "Stack Builder",
    "url": "https://cdn.timepass.games/games/fe35e910-31a9-4759-abdb-5549ad5feb7f/402bbc3a-3ebf-4e0f-8c0a-1f4367315c98/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Arcade"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/cf9f42e4-d560-4c9a-8b49-ae5ad4a52daf.webp"
  },
  {
    "name": "Little Panda",
    "url": "https://cdn.timepass.games/games/9ba9bef2-8483-4c94-92a3-b3896a3e9c9b/f4311c05-9336-4be6-babe-3febf30a73e0/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/aef9b868-a916-42ff-956a-3ac5ed6f2dcc.webp"
  },
  {
    "name": "Block Puzzle",
    "url": "https://cdn.timepass.games/games/c391c22f-189e-4939-b5ce-84015e81f496/0fbff431-d452-41ae-b86a-58ec082ccc4d/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/415bd359-78a1-4fce-b67f-2f34204b0287.webp"
  },
  {
    "name": "World Cup Glass",
    "url": "https://cdn.timepass.games/games/a5864009-0b38-4888-8706-4f6f3181c8b6/e48d2c3b-d0ea-4dca-a1ca-6e494f95b465/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/fazwujgsya.webp"
  },
  {
    "name": "Whack A Mole",
    "url": "https://cdn.timepass.games/games/c36487ad-db9a-4376-86cc-8d792c4e3196/06fe9a19-ab13-46d2-be11-3fc61daa2f66/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Action"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/1bedc458-bb25-4c9e-ba12-ff48ce262944.webp"
  },
  {
    "name": "Black Hole Square",
    "url": "https://cdn.timepass.games/games/5f09f9c0-ebdc-44f7-a597-ce126f1395b9/f9d4e2d3-46af-4761-a0b0-0660fb7458d0/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/lubivxftjq.webp"
  },
  {
    "name": "Matchimals",
    "url": "https://cdn.timepass.games/games/22d40dbe-484e-42ca-88fc-750cfbc37c47/698e2601-581c-45ff-a35f-68a9670f4968/",
    "source": "timepass",
    "categories": [
      "Top 10 Games",
      "All Games",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/xjvcumrfge.webp"
  },
  {
    "name": "Hexahedral",
    "url": "https://cdn.timepass.games/games/9e9aa8a9-345a-4f0e-b422-b416c240a900/6170624b-323d-45c8-baf5-94155ecbda7c/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/pvvdqjvaat.webp"
  },
  {
    "name": "Dribble King",
    "url": "https://cdn.timepass.games/games/e1af349e-4ff6-4d3d-846f-e4c2d4a8ce6f/e8850a72-9033-47bb-b879-1ebebe318c38/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/f7e465b2-f361-4006-8b36-d962dce2856b.webp"
  },
  {
    "name": "Rubiks Cube",
    "url": "https://cdn.timepass.games/games/88a689b6-3137-4f35-94ed-0d6e318581b0/dbce83c8-9929-4076-a8a1-e583aae15b10/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/lzpoamoefw.webp"
  },
  {
    "name": "Tap Tap Tap",
    "url": "https://cdn.timepass.games/games/5e970330-ede7-41b3-94d3-35501b931ac3/d88286a7-184b-433b-8502-9b399aac2f8f/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Action"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://media.simpleviralgames.com/images/eodwkhywps.webp"
  },
  {
    "name": "Tetris",
    "url": "https://cdn.timepass.games/games/069189e0-90a3-4322-bd77-427a491ad2ca/1bab70f8-b316-47b0-a7dd-5534cc3a523d/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/c6576ae5-de52-4c36-b82f-bd689a24dc73.webp"
  },
  {
    "name": "Stack",
    "url": "https://cdn.timepass.games/games/954a1061-ab71-4cf2-b203-bbfe8be0ee3e/65f8fba3-6fe5-436d-9fad-637c137bdfaf/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Arcade"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/a20aefe1-6346-4087-a511-74266d3cf351.webp"
  },
  {
    "name": "One",
    "url": "https://cdn.timepass.games/games/f6e1211a-8545-4800-b1a3-9692a51ddb0d/c61ff222-7d97-4069-9a8b-316da845e079/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/fonyudyjcq.webp"
  },
  {
    "name": "Water Sort",
    "url": "https://cdn.timepass.games/games/21671d29-ad22-43e7-8458-607cf7559662/bf04d760-ce19-4201-a6df-59bf1decf3c9/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/e1fb83a1-8c3a-4a0c-8af4-c4df369386ae.webp"
  },
  {
    "name": "Bottle Flip",
    "url": "https://cdn.timepass.games/games/94d599d8-6db4-4571-b45b-52f60eeb75b7/bcd1a29f-aa2c-4617-9575-711ee017f1e2/",
    "source": "timepass",
    "categories": [
      "Top 10 Games",
      "All Games",
      "Arcade"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/5dc287cf-c754-4c4e-bb6f-07b2ef88167c.webp"
  },
  {
    "name": "House Painter",
    "url": "https://cdn.timepass.games/games/f5e3374b-8f87-4886-9e04-78986f738f7f/ae4b233c-4503-4d68-8039-798bcdbdb9d5/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/2ea91fe5-9b54-4d27-af0f-6586cb71dc75.webp"
  },
  {
    "name": "Wordplay",
    "url": "https://cdn.timepass.games/games/c219bbd2-f21b-43aa-a873-3e619091296b/5cd0efc6-bfb6-4520-a6c8-e833a0b1139c/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/pcsyxfdvpy.webp"
  },
  {
    "name": "Archery",
    "url": "https://cdn.timepass.games/games/18afb0ff-5ea9-40fe-8c27-83a010d011fd/00c78c6f-8563-4b18-ad43-e39fb1e9e76a/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/2f9ea5d0-a8ea-4a37-81fc-9c90986759c6.webp"
  },
  {
    "name": "Monster Destroyer",
    "url": "https://cdn.timepass.games/games/c285d0da-08e0-48a8-a212-fb86d39af22a/ab83604a-544e-46cd-b4a1-17dd6498bf03/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/d9f27984-22be-494f-aec4-99f95acf09b6.webp"
  },
  {
    "name": "Small Archer",
    "url": "https://cdn.timepass.games/games/6650a506-2f5e-4040-b4c6-bd8658489564/34887794-3580-45bd-a938-8353d0edd889/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/87d1db02-194e-49f8-a773-fc49ad2d7b7f.webp"
  },
  {
    "name": "Piggy Night",
    "url": "https://cdn.timepass.games/games/366755e9-05d7-48e2-a926-5d6577772d3f/2a61e7a4-a516-4a60-ac81-44ae877767cf/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/459d5e9e-1385-449b-bf8a-3601e027c7ed.webp"
  },
  {
    "name": "Milk For Cat",
    "url": "https://cdn.timepass.games/games/6ebe7cf6-cfec-4853-af8e-f2dabfb485e4/ef2d4959-a3e0-462a-a560-9317703d77b7/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/9d29f79f-027f-46db-a7a4-f0712dbe6268.webp"
  },
  {
    "name": "Pick it",
    "url": "https://cdn.timepass.games/games/69f239ad-74ac-4518-b1df-6e4eb37a57a9/1d7ea5a8-8ff6-4d62-a3d6-a00a10ede072/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/843d66a7-0a97-49cf-8392-ac817ab88b92.webp"
  },
  {
    "name": "Car Out",
    "url": "https://cdn.timepass.games/games/1daf8d2c-f867-40ee-b72f-5c878a69bc7b/9ad8d834-cbce-479e-8e48-826c2db9b265/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/aee481ae-9494-4097-b8e5-6c0b67724113.webp"
  },
  {
    "name": "2048",
    "url": "https://cdn.timepass.games/games/5a273870-0424-49a5-b485-68e7e73a7504/6229f31e-d835-4856-ab33-4cef07f3be5b/",
    "source": "timepass",
    "categories": [
      "Top 10 Games",
      "All Games",
      "Puzzle"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/d5914139-6ddb-4b6a-b198-ae4c49028530.webp"
  },
  {
    "name": "Color Cannon",
    "url": "https://cdn.timepass.games/games/4dcfd91b-3ff6-461b-b655-aab5013d05ef/1dd76b9f-1b48-4c2c-a948-c6d5156a32d7/",
    "source": "timepass",
    "categories": [
      "All Games",
      "Easy to Play"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/jktkaqinoy.webp"
  },
  {
    "name": "Space Shooter",
    "url": "https://cdn.timepass.games/games/cfc03ecd-e59d-4b96-851c-984b2afc9cdd/b5530b1d-8811-49e8-8c62-a6e94408272b/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/00b6cfcd-e5ce-4c17-a489-4e4e86851b98.webp"
  },
  {
    "name": "Hero Rescue",
    "url": "https://cdn.timepass.games/games/b2586f6b-3e72-4e8d-ba03-90ba510ef2fa/52c75446-c4b3-473b-9a04-c9c760c4e2cb/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/5ba6a5c4-e09e-4732-879f-ef0259c71b8b.webp"
  },
  {
    "name": "Make7",
    "url": "https://cdn.timepass.games/games/4004da42-84ca-4fa6-8db9-e24a1a248031/6b75e397-26d1-4cac-8e71-174632c807de/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/932faa9d-df03-427d-ab87-29e38437f188.webp"
  },
  {
    "name": "Pixel Brick Breaker",
    "url": "https://cdn.timepass.games/games/197b2d64-9d1c-475f-8b7f-b06c55a54ed7/2d564def-b895-478d-aebc-ef89724bd260/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/b35ed56d-72bd-46fb-86b1-2b7cbfd05572.webp"
  },
  {
    "name": "Blocky",
    "url": "https://cdn.timepass.games/games/4477ab03-2d5c-48e0-a629-4e1ec0966493/166e3664-52c2-4879-b386-9df154803599/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/95d88209-f3ad-43d2-aa1c-9421b419058c.webp"
  },
  {
    "name": "Image Quiz",
    "url": "https://cdn.timepass.games/games/320437db-59f5-4f7a-ba61-714d2712dfb0/29ad9a7a-7fa3-4493-89ff-323329ed4f4b/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/c3b1807a-18a6-4d35-8999-1c47f7083012.webp"
  },
  {
    "name": "Polygami",
    "url": "https://cdn.timepass.games/games/aafe7145-7061-48ff-813b-a8bc5a6370b1/f4ef272e-8e8d-43ba-aabc-1b8dbeeabb7b/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/6a8af6d6-9e99-4fab-b647-d5ee0a927171.webp"
  },
  {
    "name": "Pop Us 3D",
    "url": "https://cdn.timepass.games/games/ef6644b1-f9ba-4fe5-ae33-05b26b8b7671/e3adf6e5-09fb-4068-ada3-3d65f3cd0e1f/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/d4a21b20-7b5a-4e2e-b342-cbedede6a63b.webp"
  },
  {
    "name": "Stack It",
    "url": "https://cdn.timepass.games/games/553d8d1c-2679-4903-9923-90eb0593f195/6493c988-fc99-4204-9c5b-39c3308fc07b/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/bf3ab094-42e4-459a-b6df-632450a24967.webp"
  },
  {
    "name": "Santa Chase",
    "url": "https://cdn.timepass.games/games/b69648bb-3433-403d-8ef7-0486b77cbab3/eaf0988d-ff31-4a4f-a823-da6190ef044c/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/ea4395b2-a95b-4833-beec-342944c707ae.webp"
  },
  {
    "name": "Word Swipe",
    "url": "https://cdn.timepass.games/games/22ba6a71-ab9b-422d-92d5-d3b072f65a02/c687dc73-6b29-4b55-8814-d385e442de49/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/03c0db20-09b3-4afb-b04b-f4f7dfd7a56f.webp"
  },
  {
    "name": "Equalz",
    "url": "https://cdn.timepass.games/games/61ad6692-d27f-4523-af01-a7096d3700ca/2b006d9b-468e-4e95-ae32-5fe060bf560a/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/47eb20ce-ec3c-44e1-ae2e-e0ab5a45b122.webp"
  },
  {
    "name": "Dunk Line",
    "url": "https://cdn.timepass.games/games/7307a063-9d51-498c-a474-3a7bd64aa283/c1849f41-a1ae-4163-867b-0e67339b7906/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/6e2559e0-f754-461b-8afb-4f3e642f52a4.webp"
  },
  {
    "name": "Number Snakes",
    "url": "https://cdn.timepass.games/games/ea366b72-9ad8-4a21-b3d2-5ed1f661dc2b/fcad3676-4e8a-45e8-a34e-a8659e2202c3/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/7c8ecb78-2f57-413d-b503-d5a6e8f4b05f.webp"
  },
  {
    "name": "Disk Rush",
    "url": "https://cdn.timepass.games/games/7dd6c79c-b79a-4aa4-a82c-6e75b4ec384c/ec8d5b88-6330-413e-9ca3-d520f56f42b5/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/35e019ac-1adc-4c51-a4b4-32f771ece7fb.webp"
  },
  {
    "name": "Colored-Bricks",
    "url": "https://cdn.timepass.games/games/804839f6-f1cd-425b-b756-93250d632f92/1368cb84-e0d3-47a7-aa93-f55ea0f21396/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/bad0a369-9426-485d-81ab-b17932594bba.webp"
  },
  {
    "name": "Rope Bawling 2",
    "url": "https://cdn.timepass.games/games/1284e66e-969a-4785-8c1b-e2a97a48cc69/d2addc98-a5d5-4396-b396-349eeb7fedbe/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/c2b4babf-fd73-4a50-8765-32a222d790d7.webp"
  },
  {
    "name": "Secret Agent",
    "url": "https://cdn.timepass.games/games/90706087-641a-4a0c-81a3-929abfaa29e8/e515f325-0a29-4d7f-a0e7-abdfa52a180f/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/e82ce859-214b-4465-9545-f8649e880dcc.webp"
  },
  {
    "name": "Fruitmas",
    "url": "https://cdn.timepass.games/games/ad31a560-5645-414e-9a5b-d64c47e13d51/5ef334ad-8ad4-4e60-887e-ea7435eb0a23/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/fe7a2d45-6e30-45a1-9987-3c6b6d6784f8.webp"
  },
  {
    "name": "Blastify",
    "url": "https://cdn.timepass.games/games/278ce9c0-2caf-42ab-b4cb-92701ebe2e51/32c230bf-dd7b-40b8-92b2-69ee3e1b7925/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/1434aa1c-0568-49dc-847f-5987df36b397.webp"
  },
  {
    "name": "Xmas Tiles",
    "url": "https://cdn.timepass.games/games/e0706fd9-06f4-4a29-96b7-e8fba0574cd5/0bc7b5de-fe58-4a4f-8a6a-3029bf27efe4/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/ad59751d-51cd-48df-83b6-d0beb4135b5a.webp"
  },
  {
    "name": "Pixel Match",
    "url": "https://cdn.timepass.games/games/8ba2dbb3-d984-4cfb-b3ab-c539222eb51b/bb835f37-fc8a-461c-9e92-fb7b66811bac/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/3b3d6c57-ffbe-4b60-ad5c-84aff9c5273a.webp"
  },
  {
    "name": "Route Digger 2",
    "url": "https://cdn.timepass.games/games/cb789313-4654-4e5f-9b78-4f3e057d8d70/c31794be-a088-4609-8d3e-16547e730763/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/11420901-972e-412b-8fd2-2763851b5e11.webp"
  },
  {
    "name": "Route Digger",
    "url": "https://cdn.timepass.games/games/4c5dd099-70a3-48ca-a51a-6d23c3b8f932/fc25e5ea-222b-4d06-bfb1-57116848e2f8/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/796bbe1c-50ca-474d-993a-9a375763866a.webp"
  },
  {
    "name": "Kick Color",
    "url": "https://cdn.timepass.games/games/2275a9f7-b20a-4c3e-98c7-ac8ac9c68e22/b9c6b488-6aa3-4193-af80-096b5cccf607/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/cbd0685d-af3f-4066-8e54-710798bc4e9d.webp"
  },
  {
    "name": "Kids Alphabet",
    "url": "https://cdn.timepass.games/games/51b11c11-cb32-4959-9364-2d65dad22ab5/3da3c9c3-208c-4cbc-92fa-6141136500cf/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/96f67d45-4b44-4e50-80f3-1412330a7265.webp"
  },
  {
    "name": "Stacky Clown",
    "url": "https://cdn.timepass.games/games/9377c675-85e2-4b2c-982f-3da8cef589eb/28640e84-9d03-40bd-80de-e95c179f4413/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/746b866e-7924-42a6-b5b9-99cd516774b4.webp"
  },
  {
    "name": "Free Birds",
    "url": "https://cdn.timepass.games/games/789f8d0e-98fb-4696-8edc-7827d36fbc01/e0267002-e0da-45ba-8882-dfa8c5783d98/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/87bf71bf-9ad1-40a9-85ed-96c65891798e.webp"
  },
  {
    "name": "Bottle Flip Raphael",
    "url": "https://cdn.timepass.games/games/f3a81e14-48fb-4118-b71a-dc751c55459b/0b9d110f-f9b6-4042-a423-0661294e9bb3/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/c68f7900-a27f-45a4-9f66-43204d3b2bb8.webp"
  },
  {
    "name": "Shri Mandir",
    "url": "https://cdn.timepass.games/games/d5631888-2337-4c48-aeec-8115f0dd606b/db04d83d-a2d3-4212-997b-e772e5f751d8/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/5b0269f7-90fb-4739-8d5f-3a1c48fd3f70.webp"
  },
  {
    "name": "Happy Filled Glass 4",
    "url": "https://cdn.timepass.games/games/444c8786-0fd1-43f0-b0d4-def2d494c4d1/37bbee6c-fd13-4cd4-98c6-05126249b65d/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/750b925c-2dbc-4c63-8173-e999c0800327.webp"
  },
  {
    "name": "Basketball Challenge",
    "url": "https://cdn.timepass.games/games/3bbda3a6-a052-4c1f-b9f2-e7c0275366b3/aab5ad54-c2e2-482b-b18c-ae32a5afd00c/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/4898c13a-9d77-49d2-9b9f-59dfacb6615a.webp"
  },
  {
    "name": "Targets Attack",
    "url": "https://cdn.timepass.games/games/4bef8f3e-f9a8-46d6-877b-fbeaaa9f61fc/abb8dbd4-d39b-4f54-b8b9-732468a40f1d/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/14447468-7287-40d4-af05-55cc86975399.webp"
  },
  {
    "name": "Circle Platform",
    "url": "https://cdn.timepass.games/games/22f98a72-0654-455c-8c5d-7614d0e53bdd/56148b6b-bbef-4639-a682-f930c27ae150/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/94f4651c-e8a4-415e-bf0c-f1b0bda5b7d8.webp"
  },
  {
    "name": "Word Clues",
    "url": "https://cdn.timepass.games/games/25ddd110-8c7b-452e-a13f-9359585c8cc4/47dc9e35-3c8b-4cc4-8402-d40b918f3f7a/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/5a6235dc-2b54-4deb-aa47-2e9412b271cb.webp"
  },
  {
    "name": "Popcorn Eater",
    "url": "https://cdn.timepass.games/games/e05e6983-3254-4457-a900-240e795fa8dd/7e2c126b-d377-42b0-b79a-e78379919657/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/c3614255-0ae6-4b9f-8be7-b18c4d6ccf00.webp"
  },
  {
    "name": "Colour Strings",
    "url": "https://cdn.timepass.games/games/1559e623-d0e4-441d-a8f1-7e89e9175528/c244a21e-8966-451c-8e48-f0d9e56b1e2a/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/c9bc39db-da65-4895-9683-eea90121f203.webp"
  },
  {
    "name": "Maze Control",
    "url": "https://cdn.timepass.games/games/1094a975-1b24-4b24-ab4f-19a0e0f57688/9d7bca7b-4c1c-4faf-8ca3-786ca5832de6/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/2f66a800-0583-4839-b9f6-adf9c26ab71a.webp"
  },
  {
    "name": "Bridge Down",
    "url": "https://cdn.timepass.games/games/24027352-3930-4676-b828-8c21a785a833/7ebb8caf-6591-48f9-8196-1095e04ec8f0/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/8f68fc18-e20b-4022-9983-90a08113cccf.webp"
  },
  {
    "name": "Cut for cat",
    "url": "https://cdn.timepass.games/games/ac3fb617-8642-4d9a-857e-a02a50cc1e35/e25dbdcf-3325-4cd6-9b8c-f88567d8bf8b/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/0339fbd1-3116-45fd-b244-b445c7b70c6d.webp"
  },
  {
    "name": "Liquid Orange",
    "url": "https://cdn.timepass.games/games/e7e02173-2246-47c3-9361-c6ca26fec38b/2acf4558-e767-4eeb-b64e-0bb5018c85e4/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/de05b860-6805-4fe6-b9e8-c24221b1f527.webp"
  },
  {
    "name": "Fruit King",
    "url": "https://cdn.timepass.games/games/d53b092d-5b8f-4bc4-a667-7795e1046bae/4f068a30-f734-4926-b70f-2987a7b80352/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/2f94aa39-d150-4b5b-aea4-feb8cc6b96c0.webp"
  },
  {
    "name": "Out Of Lava",
    "url": "https://cdn.timepass.games/games/6767959c-14d0-41a6-8afb-47b652ab29df/a49103ba-b394-4a41-beda-dc1db0ff2e63/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/fcb96949-041f-4089-b3ca-06751d6838f0.webp"
  },
  {
    "name": "Plus Puzzle",
    "url": "https://cdn.timepass.games/games/1a8f690e-9da8-48dc-a58d-e611416ad41e/39df00bf-f18d-4726-b7a7-21fe01b571ff/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/6ee0a27f-3273-4857-a702-35fc65dbcdeb.webp"
  },
  {
    "name": "Air Hockey Neon",
    "url": "https://cdn.timepass.games/games/3f29ae7d-076f-4c3b-92cd-344a51580c6f/a542a75e-acf2-4679-ab51-d3d94440d970/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/1bdfabbd-e6f5-4166-b68c-1b321a81569f.webp"
  },
  {
    "name": "Cards 2048",
    "url": "https://cdn.timepass.games/games/5cff33ec-df09-4ceb-ac5f-3dec8d116fec/0ea31412-41c2-4b62-8ed8-11920738dec3/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/324d625e-435d-4d9a-bb9d-4874eb453f64.webp"
  },
  {
    "name": "Hexa Dice",
    "url": "https://cdn.timepass.games/games/8031da35-b9a3-4d06-af94-1bc91c600831/95b0fa20-f3bc-455d-b8e5-6b25687d977a/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/02f54d30-b87e-43c5-86d7-0a65cebf0abb.webp"
  },
  {
    "name": "Dotted Fill",
    "url": "https://cdn.timepass.games/games/9e50a356-f4a1-443b-acdd-1c9bcf55fc0b/f0337d62-7158-49c9-98b2-d4cc48ac9749/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/8f561ad8-6568-4227-abe4-ca2d14b5e2b4.webp"
  },
  {
    "name": "Wooden Slide",
    "url": "https://cdn.timepass.games/games/75bb24b5-e450-46a1-a9f6-df298ec7e176/5e769441-3fb9-4f01-bbb5-369c4fd32916/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/1a7f5b0a-3781-4ad1-9ad0-fb92759fdde1.webp"
  },
  {
    "name": "Fools Match",
    "url": "https://cdn.timepass.games/games/4e8e784d-38b4-45ce-93f3-7b3d32048a0e/8f098f7c-b58b-4e2e-98b9-04602731dc1e/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/135ee1f1-5a52-4c9a-9133-a7e46a7a09bc.webp"
  },
  {
    "name": "Connect Merge",
    "url": "https://cdn.timepass.games/games/1379deb1-0192-4237-9f33-f0274ac42a72/f8f87336-c8de-451c-b6ba-b9d4635b341f/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/71026ddb-b5ec-47f1-b851-7389f172def0.webp"
  },
  {
    "name": "Sum of N",
    "url": "https://cdn.timepass.games/games/24cbddf4-8fff-4172-b030-f039789a7392/05e1085c-b794-4923-9efd-486dd016d350/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/8e584eb9-cde7-4a3d-99ca-b53da1ca4e87.webp"
  },
  {
    "name": "Type Shift",
    "url": "https://cdn.timepass.games/games/1540cf05-8387-4a2e-b79f-fc2a89e8d610/d0b1381c-59a6-460b-9fe6-03d7ea411d15/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/e540e3b2-2791-4db9-816b-6d4076958cd2.webp"
  },
  {
    "name": "Slide",
    "url": "https://cdn.timepass.games/games/b9d0989a-86ff-45b4-89c9-4898dc8ec8b6/909637c1-9713-435c-a085-73bf6e70ba56/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/ebd7bf83-5251-4d15-be59-733294f2ee73.webp"
  },
  {
    "name": "Watermelon Fruit 2048",
    "url": "https://cdn.timepass.games/games/8816fd93-69cf-4128-b665-8c558f35a71f/b22e39bc-a71c-4ebf-83ef-f9819cb6bc24/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/b7348861-a14f-45eb-8c05-869c82d42871.webp"
  },
  {
    "name": "Two Tiles",
    "url": "https://cdn.timepass.games/games/a2572d2a-7da7-4086-9338-5b843afbc98d/14d249e5-9bc3-47d6-88e3-d6ef51f37743/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/53a1b6eb-b13e-4898-b788-3f095e2dd5eb.webp"
  },
  {
    "name": "Fire Up",
    "url": "https://cdn.timepass.games/games/a837b4d5-6cff-43d7-b56b-f5472b95e9bd/d68e2101-06a5-44b9-9c14-c2aa87fe8758/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/904eb1fd-f7a4-4bc9-8720-db5c845e537a.webp"
  },
  {
    "name": "Take Off",
    "url": "https://cdn.timepass.games/games/05b1a817-deb7-42e3-95f7-7d2a388a9580/2b8e34d6-4987-459d-b051-be191145c554/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/cecffec9-ae3f-45fe-b6ab-09209b4670d8.webp"
  },
  {
    "name": "Red Rope",
    "url": "https://cdn.timepass.games/games/7e7f2f7d-0beb-459b-946f-139b461a4cba/cf769f7b-3571-4f3b-8c23-237466f44054/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/4ef5d4ef-e446-43da-94c2-2678ee46a48d.webp"
  },
  {
    "name": "Square Game",
    "url": "https://cdn.timepass.games/games/9a875167-9c7c-4802-8c82-9fa0d8632ea5/5566f807-8ea3-4dcf-868e-64e9bfcd38c0/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/43f5c1d6-78b8-4959-a50f-701137a80625.webp"
  },
  {
    "name": "Bubble Up",
    "url": "https://cdn.timepass.games/games/50f9d5d8-67b7-4f8f-8651-e3af66558447/ecd62645-cd67-4be9-8235-3f2defd105d0/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/a04011e6-6cd8-47d5-9bd2-8f325846ee13.webp"
  },
  {
    "name": "Rolly Vortex",
    "url": "https://cdn.timepass.games/games/0c121cc0-7dd6-4b32-a8de-6de66044be56/5edf8ec4-acbf-4795-81f4-e864eaf62e26/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/games/0c121cc0-7dd6-4b32-a8de-6de66044be56/5edf8ec4-acbf-4795-81f4-e864eaf62e26/icons/icon-256.png"
  },
  {
    "name": "Geometry Rash",
    "url": "https://cdn.timepass.games/games/994589f9-8ecd-4170-aade-cfb0737cdfdc/b14b648a-bf36-40e1-bfb2-4d1f4515c26a/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/52bce072-6120-40c3-807a-42f9103979e8.webp"
  },
  {
    "name": "Paper Quiz",
    "url": "https://cdn.timepass.games/games/99385111-81af-4055-b3f4-091e1f59a569/a37c1af6-68ad-4cbd-b1db-7cc97b9df208/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/1e38a146-5791-42a2-9098-dd3dde8a4def.webp"
  },
  {
    "name": "Classic Sudoku",
    "url": "https://cdn.timepass.games/games/0010beb5-efbc-41ee-aac6-285ade0c6c6b/56ffbe6d-9878-456d-a4dd-c5a1120ef04c/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/0b3ae083-579d-4952-8c33-78a7e2b5ac42.webp"
  },
  {
    "name": "Traffic Tap Puzzle",
    "url": "https://cdn.timepass.games/games/264ba7f8-68cb-4a07-abcb-798f4dc2d9eb/ff11e715-2af4-4295-9783-8254fee0acab/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/da5dab2e-53fe-4d00-9afb-095cafcb5584.webp"
  },
  {
    "name": "Summer Maze",
    "url": "https://cdn.timepass.games/games/0e4c5637-8935-4487-8160-1c312f7f7d3e/f7178de5-7bab-4d02-bd64-4cf9c14c48a6/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/602128ea-3303-4438-b7d9-0290f6616ace.webp"
  },
  {
    "name": "Ninja Fruit Slice",
    "url": "https://cdn.timepass.games/games/ab5a48dd-d8f4-43ee-9d2e-0e8d907cc136/67f85484-2f6f-4c7f-92a8-ff8136687e4d/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/2e85e65f-9751-4d4d-a3e9-c93082a36451.webp"
  },
  {
    "name": "Jet Rush",
    "url": "https://cdn.timepass.games/games/634e628e-8c43-4548-92aa-1a0faef1775c/6b823d47-113d-4260-a614-cc1d091653b9/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/d9600692-54da-40c3-825b-e22c57d7a8ab.webp"
  },
  {
    "name": "Tetris Hint",
    "url": "https://cdn.timepass.games/games/abec1cbb-ba28-463e-bdbd-673b81784030/3d5d40c9-743d-481b-914e-0481b1e542a4/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/232c8ce1-242d-4bd5-abac-671a58d6dcd1.webp"
  },
  {
    "name": "Color Panic",
    "url": "https://cdn.timepass.games/games/ffe9a108-28e1-4f4d-9445-545ff1df28f8/678ed91f-88c4-4931-a195-1dd63a961679/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/d761e3fe-3037-405f-a7f5-32bee34c4b31.webp"
  },
  {
    "name": "Bubbo Bubbo",
    "url": "https://cdn.timepass.games/games/27991f74-47fa-421c-be1c-7a9902d6bbf9/7783c354-c818-4038-9073-8750e523c2b9/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/6e7e9cac-70e4-4a14-8e60-40504649f2b9.webp"
  },
  {
    "name": "Puzzling Portion",
    "url": "https://cdn.timepass.games/games/beb63810-d8b8-4bd8-94a1-939d23615e13/b332d558-e427-4e13-86e9-ec77e0fcc4c6/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/f78381c9-90e4-4607-bd76-1c53c66d5262.webp"
  },
  {
    "name": "Cut Grass",
    "url": "https://cdn.timepass.games/games/b13b5b99-bb86-45a7-90dd-d1f295ea5ce3/a0d29cca-f17b-419d-8af1-68e3d7847231/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/faf02da7-c08d-4786-adcf-79ebbc11e31c.webp"
  },
  {
    "name": "Collect Em All",
    "url": "https://cdn.timepass.games/games/a1eb5582-dc55-4664-8d14-75a18d42b8bb/9e5d3fca-0fac-4f52-9779-d495aeb6ec8a/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/cf676b01-fea9-4471-9de6-975944a22181.webp"
  },
  {
    "name": "Pinball Master",
    "url": "https://cdn.timepass.games/games/909bfd28-979a-4903-b96b-454ddaf1c6fd/c62b91ef-c71a-4490-8bdd-ddf73c26552a/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/328c4a81-83c6-416e-9869-e96028ec3bb7.webp"
  },
  {
    "name": "Monster Rush",
    "url": "https://cdn.timepass.games/games/d2ea6b6b-54bf-45c8-8937-be7d8e467f8c/a60d6cc7-6bbd-4dc3-89ca-e437deabcc1e/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/075d35b0-d70c-487a-b340-94b66bf02838.webp"
  },
  {
    "name": "Box Size",
    "url": "https://cdn.timepass.games/games/a17c7ac2-86e7-4fc3-9644-e843ed7234be/e03a26a1-feb0-4d3e-b510-ce32a4b9a5ce/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/adcdd088-07cc-4b54-8c29-8e7ad8864de0.webp"
  },
  {
    "name": "Balloons Creator",
    "url": "https://cdn.timepass.games/games/126b9a73-b691-4979-a44d-5ee43549840c/82226247-3213-401f-8be5-c15a47b5e819/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/d73e9595-6a55-4c77-bde4-ab898973ba6d.webp"
  },
  {
    "name": "Bubble Pet Saga",
    "url": "https://cdn.timepass.games/games/5f8c03e6-24e9-4ef7-adb9-4f1997561873/86f779ef-b589-4618-9550-0c4b4c139ce1/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/c901a06d-0e85-4640-b7f2-896439514e99.webp"
  },
  {
    "name": "Boat Rush",
    "url": "https://cdn.timepass.games/games/ea662b93-f359-45bb-b31d-ef7ea8e68ae6/2de2e318-c3df-440b-bd40-ddaa6330b138/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/5e3c21f7-171e-4606-9f2b-8aec2b84827d.webp"
  },
  {
    "name": "Helix Jump",
    "url": "https://cdn.timepass.games/games/48749ba2-e270-4aa7-833f-29f485919176/02ec686a-849b-4a04-9615-3d70eaceda4d/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/4e2ba028-d75f-4f90-bb7a-09aaa9ec738e.webp"
  },
  {
    "name": "2048 Balls",
    "url": "https://cdn.timepass.games/games/d92fd9d6-c77d-49f9-aa8d-1c10be9ebd22/970ea8d8-7d63-42c1-a1d9-67e8e4042355/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/5aa946e8-fea7-4663-9e55-3084506bbb57.webp"
  },
  {
    "name": "Cannon Blast",
    "url": "https://cdn.timepass.games/games/beb78314-9be2-4b83-9756-cd81d22786dc/9f3bbce3-501c-42d7-bcac-18a9364dd659/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/2c9c0995-08c2-4500-ba50-a5ef47f6cd77.webp"
  },
  {
    "name": "Rise Up",
    "url": "https://cdn.timepass.games/games/4efb66dd-e707-4296-90ee-e458f627b91c/c4297830-34e9-43d0-9c0f-718bbdc7d85d/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/e9fa3997-8035-4166-a952-ae695ad073fd.webp"
  },
  {
    "name": "Colour Switch",
    "url": "https://cdn.timepass.games/games/d26947c5-84be-44f3-9fcc-427e0c591162/2655f5e0-3220-485d-bdf2-e957ff93d622/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/7e090c5c-732a-42a5-a0d2-c6d501dd3d89.webp"
  },
  {
    "name": "Colour Road",
    "url": "https://cdn.timepass.games/games/aea31b26-5ea8-469e-ba97-0b0ad7e0cd77/b54faac1-cb2d-4a93-afc2-37f48c972228/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/f62dd468-9468-4990-b8d7-adc5b5a18ed0.webp"
  },
  {
    "name": "Dunk Hit",
    "url": "https://cdn.timepass.games/games/492fb1e0-c5cb-4388-b1c9-29ae175f6cc8/4d5a1049-65fb-4bd2-9e02-50193b0b9817/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/c032302b-3038-4c36-838b-1f0329bc5a66.webp"
  },
  {
    "name": "Stack Bounce",
    "url": "https://cdn.timepass.games/games/3dcad130-68d8-463d-a3a9-17820ebbe5b8/3964f81e-5963-4909-807b-b2b694a33285/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/38d12c9c-1e21-475b-a042-a123b1171c74.webp"
  },
  {
    "name": "Nuts and Bolts",
    "url": "https://cdn.timepass.games/games/6c48e70c-d53a-4dd0-8d72-301a5f36bf08/a7c48c6d-dc39-47f2-81bc-06a9686ff318/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/bd27f657-48d9-46d5-8067-4b08077f18ed.webp"
  },
  {
    "name": "Carrot Run",
    "url": "https://cdn.timepass.games/games/36d600ff-3a6b-4dfa-b5d7-58e9caef49f7/e71772b9-61f1-47c0-8a48-fe4aad587419/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/c5df243e-f1b2-449c-bd2c-4c93e2aefe0a.webp"
  },
  {
    "name": "Ultimate Sudoku",
    "url": "https://cdn.timepass.games/games/cca24660-7202-44fe-b28a-e69afed29d7d/536387f2-ba6a-4dee-88b9-b689c3207454/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/c1dea4f8-3ab3-48e2-bde3-1e0f0143e702.webp"
  },
  {
    "name": "Knots",
    "url": "https://cdn.timepass.games/games/d61ced73-4631-43fa-9ba6-6971e4240e8b/685ff032-84ad-4c79-8d79-c720f27b85dd/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/eb14a538-5a4d-4be9-83a2-26732e1d4d2b.webp"
  },
  {
    "name": "Slices",
    "url": "https://cdn.timepass.games/games/b6842665-89a3-45b3-9648-a3c0e237efba/ff60f474-02c1-463b-9885-0a9e68120a64/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/be347f0f-19bd-42d1-bfda-2c7e9387266c.webp"
  },
  {
    "name": "Zero 21",
    "url": "https://cdn.timepass.games/games/255bc58e-96e9-4169-9a00-ecdf1b8782bb/047ec303-971d-43d5-bad8-3b81955926f8/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.simpleviralgames.com/images/c5392808-4720-459f-a39c-eafd98e88825.webp"
  },
  {
    "name": "Swipe Cubes",
    "url": "https://cdn.timepass.games/games/54059053-48bb-472b-9ab1-0f34d79bdb8f/a6926bb8-0450-4a3f-9cda-67403d2c7be6/",
    "source": "timepass",
    "categories": [
      "All Games"
    ],
    "landscape": null,
    "portrait": null,
    "square": null,
    "thumbnail": "https://cdn.timepass.games/images/e0a90418-37ff-415d-b148-4e910ed2ec62.webp"
  }
];

/** Extra local square/portrait assets not yet wired to a play URL */
export const LOCAL_THUMB_GAMES: Game[] = [
  {
    "name": "Popsbilliards",
    "url": "",
    "source": "local",
    "categories": [
      "Local"
    ],
    "landscape": null,
    "portrait": "/Gaming Portrait/popsbilliards.jpg",
    "square": "/Gaming SQ/popsbilliards.jpg",
    "thumbnail": "/Gaming SQ/popsbilliards.jpg"
  }
];

export const SQUARE_GAMES = GAMES.filter((g) => g.square);
export const PORTRAIT_GAMES = [
  ...GAMES.filter((g) => g.portrait),
  ...LOCAL_THUMB_GAMES.filter((g) => g.portrait),
];
export const LANDSCAPE_GAMES = GAMES.filter((g) => g.landscape);
export const GALLERY_SQUARE = [
  ...SQUARE_GAMES,
  ...LOCAL_THUMB_GAMES.filter((g) => g.square),
];

export function thumbFor(game: Game, aspect: GameAspect = "square"): string {
  if (aspect === "square") {
    if (game.square) return game.square;
    return game.thumbnail;
  }
  if (aspect === "portrait") {
    if (game.portrait) return game.portrait;
    return game.square || game.thumbnail;
  }
  if (game.landscape) return game.landscape;
  return game.square || game.thumbnail;
}

/**
 * All Games sections — exclusive (no repeats):
 * - Local-thumb games split across landscape / portrait / square
 * - Remaining API games (gamedata CDN) go to square only
 */
function partitionAllGames() {
  const playable = GAMES.filter((g) => Boolean(g.url));

  const hasLocalLand = (g: Game) =>
    Boolean(g.landscape && g.landscape.includes("/Gaming Landscape/"));
  const hasLocalPort = (g: Game) =>
    Boolean(g.portrait && g.portrait.includes("/Gaming Portrait/"));
  const hasLocalSq = (g: Game) =>
    Boolean(g.square && g.square.includes("/Gaming SQ/"));

  const localPool = playable.filter(
    (g) => hasLocalLand(g) || hasLocalPort(g) || hasLocalSq(g)
  );

  const landscape: Game[] = [];
  const portrait: Game[] = [];
  const squareLocal: Game[] = [];

  localPool.forEach((g, i) => {
    const slot = i % 3;
    if (slot === 0 && hasLocalLand(g)) landscape.push(g);
    else if (slot === 1 && hasLocalPort(g)) portrait.push(g);
    else if (hasLocalSq(g)) squareLocal.push(g);
    else if (hasLocalLand(g)) landscape.push(g);
    else if (hasLocalPort(g)) portrait.push(g);
    else squareLocal.push(g);
  });

  const used = new Set(
    [...landscape, ...portrait, ...squareLocal].map((g) => g.name)
  );
  const square = [
    ...squareLocal,
    ...playable.filter((g) => !used.has(g.name)),
  ];

  return { square, portrait, landscape };
}

export const ALL_GAMES_BY_ASPECT = partitionAllGames();

/** Premium catalog (playable only) */
export const PREMIUM_GAMES: Game[] = GAMES.filter(
  (g) => g.source === "premium" && Boolean(g.url)
);
