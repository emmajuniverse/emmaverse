// The list of projects shown on the home page, newest first.
// For each one, save the TurboWarp Packager file as projects/<id>/index.html
// and add an entry like this (emoji and description are optional):
//
//   { id: "cat-chase", title: "Cat Chase", emoji: "🐘", description: "Catch the mouse!" },
//
// If the file is over 100 MB, skip it and add the number from the game's
// Scratch link as scratchId (the game must be shared on Scratch):
//
//   { id: "big-game", title: "Big Game", scratchId: "1083921048" },
//
const PROJECTS = [
  { id: "summer", title: "Mrs. Shneebledorf's Summer School", titleImage: "titles/summer.png", background: "game-backgrounds/summer.png", emoji: "☀️", thumbnail: "thumbnails/summer.png", imageOnly: true, description: "You failed her class, so it's time to return... to SUMMER SCHOOL. Survive wacky lessons about totally random things while hanging out with friends and trying new things to maintain your sanity..", scratchId: "1196884964" },
  { id: "shneebledorf", title: "Mrs. Shneebledorf's Class", titleImage: "titles/shneebledorf.png", background: "game-backgrounds/shneebledorf.png", emoji: "✏️", thumbnail: "thumbnails/shneebledorf.png", imageOnly: true, description: "Endure hilarious lessons about the most random things ever.", scratchId: "874932129" },
  { id: "middle-of-nowhere", title: "Middle of Nowhere", titleImage: "titles/middle-of-nowhere.png", background: "game-backgrounds/middle-of-nowhere.png", emoji: "🌲", thumbnail: "thumbnails/middle-of-nowhere.png", imageOnly: true, description: "You're the mayor of a town in the middle of nowhere. Create stores and houses, design the landscape, make money, and get to know the town's strange residents.", scratchId: "1130481553" },
  { id: "potion-shop", title: "Potion Shop", titleImage: "titles/potion-shop.png", background: "game-backgrounds/potion-shop.png", emoji: "🧪", thumbnail: "thumbnails/potion-shop.png", imageOnly: true, description: "Run your own potion shop tycoon! Make potions with strange ingredients, meet odd customers, hire gnomes to work for you, decorate the store, and collect more gold than anyone else.", scratchId: "1083921048" },
  { id: "medium-fries", title: "Medium Fries", titleImage: "titles/medium-fries.png", background: "game-backgrounds/medium-fries.png", emoji: "🍟", thumbnail: "thumbnails/medium-fries.png", imageOnly: true, description: "Order from an unpredictable restaurant and experience random, unexpected events. Play the game over and over to try new endings!", scratchId: "1024635861" },
  { id: "wild-zoo", title: "Wild Zoo", titleImage: "titles/wild-zoo.png", background: "game-backgrounds/wild-zoo.png", emoji: "🐘", thumbnail: "thumbnails/wild-zoo.png", imageOnly: true, description: "Meet animals, learn from exhibits, and talk to employees and visitors!", scratchId: "409452532" }
];