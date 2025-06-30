export const jokes = [
  { joke: "Why do programmers prefer dark mode? Because light attracts bugs!", category: "programming" },
  { joke: "How many programmers does it take to change a light bulb? None, that's a hardware problem.", category: "programming" },
  { joke: "Why do Java developers wear glasses? Because they can't C#!", category: "programming" },
  { joke: "What's a programmer's favorite hangout place? Foo Bar.", category: "programming" },
  { joke: "Why did the programmer quit his job? He didn't get arrays.", category: "programming" },
  { joke: "How do you comfort a JavaScript bug? You console it.", category: "programming" },
  { joke: "Why do programmers hate nature? It has too many bugs.", category: "programming" },
  { joke: "What do you call a programmer from Finland? Nerdic.", category: "programming" },
  { joke: "Why did the developer go broke? Because he used up all his cache.", category: "programming" },
  { joke: "What's the object-oriented way to become wealthy? Inheritance.", category: "programming" },
];

export const getJokes = () => {
  return jokes;
};

export const getValidCategories = () => {
  return [...new Set(jokes.map(joke => joke.category))];
};