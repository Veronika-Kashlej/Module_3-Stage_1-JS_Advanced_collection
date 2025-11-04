async function sayJoke(apiUrl, jokeId) {
  const response = await fetch(apiUrl);
  const jokesObj = await response.json();
  const jokesArr = jokesObj.jokes;

  if (!jokesArr) {
    throw new Error(`No jokes at url: ${apiUrl}`);
  }

  const joke = jokesArr.find((joke) => joke.id === jokeId);

  if (!joke) {
    throw new Error(`No jokes found id: ${jokeId}`);
  }

  joke.saySetup = () => joke.setup;
  joke.sayPunchLine = () => joke.punchLine;

  return joke;
}
