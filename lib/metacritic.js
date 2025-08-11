// api.js

const API_KEY = "4e35833e9b9744aebd4d8ea4cb63b5df";

/**
 * Obtiene una lista de juegos recientes
 */
export async function getLatestGames() {
  const url = `https://api.rawg.io/api/games?key=${API_KEY}&ordering=-released&page_size=100`;

  try {
    const rawData = await fetch(url);
    if (!rawData.ok) {
      throw new Error(`Error en la llamada: ${rawData.status}`);
    }

    const json = await rawData.json();
    const items = json.results;

    return items.map((item) => ({
      slug: item.slug,
      name: item.name,
      released: item.released,
      rating: item.rating,
      image: item.background_image, // URL directa de la imagen
    }));
  } catch (error) {
    console.error("Error al obtener juegos:", error);
    return [];
  }
}

/**
 * Obtiene los detalles de un juego a partir de su slug
 */
export async function getGameDetails(slug) {
  const url = `https://api.rawg.io/api/games/${slug}?key=${API_KEY}`;

  try {
    const rawData = await fetch(url);
    if (!rawData.ok) {
      throw new Error(`Error en la llamada: ${rawData.status}`);
    }

    const game = await rawData.json();

    return {
      slug: game.slug,
      title: game.name,
      description: game.description_raw,
      released: game.released,
      rating: game.rating,
      image: game.background_image,
      platforms: game.platforms?.map((p) => p.platform.name) || [],
      genres: game.genres?.map((g) => g.name) || [],
    };
  } catch (error) {
    console.error(`Error al obtener detalles del juego ${slug}:`, error);
    return null;
  }
}

// Ejemplo de uso
(async () => {
  const latestGames = await getLatestGames();
  // console.log("Últimos juegos:", latestGames);

  if (latestGames.length > 0) {
    const firstSlug = latestGames[0].slug;
    const details = await getGameDetails(firstSlug);
    // console.log("Detalles del primer juego:", details);
  }
})();
