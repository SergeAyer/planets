// return the all planets responses
const allPlanets = (req, res) => {
  const planets = [
    { name: 'Mercury', position: 1 },
    { name: 'Venus', position: 2 },
    { name: 'Earth', position: 3 },
    { name: 'Mars', position: 4 },
    { name: 'Jupiter', position: 5 },
    { name: 'Saturn', position: 6 },
    { name: 'Uranus', position: 7 },
    { name: 'Neptune', position: 8 }
  ];

  res.send(planets);
};

// return response for a specific planet
const onePlanet = (req, res) => {
  const detailedPlanetList = [
    { name: 'Mercury', position: 1, confirmed_moons: 0, provisional_moons: 0 },
    { name: 'Venus', position: 2, confirmed_moons: 0, provisional_moons: 0 },
    { name: 'Earth', position: 3, confirmed_moons: 1, provisional_moons: 0 },
    { name: 'Mars', position: 4, confirmed_moons: 2, provisional_moons: 0 },
    { name: 'Jupiter', position: 5, confirmed_moons: 53, provisional_moons: 26 },
    { name: 'Saturn', position: 6, confirmed_moons: 53, provisional_moons: 29 },
    { name: 'Uranus', position: 7, confirmed_moons: 27, provisional_moons: 0 },
    { name: 'Neptune', position: 8, confirmed_moons: 14, provisional_moons: 0 }
  ];

  const planetId = Number(req.params.planetId);

  if (!Number.isInteger(planetId) || planetId < 1 || planetId > detailedPlanetList.length) {
    const error = new Error('Invalid planet id');
    error.status = 404;
    throw error;
  }

  res.send(detailedPlanetList[planetId - 1]);
};

export default {
  allPlanets,
  onePlanet
};