const apiKey = import.meta.env.VITE_OPENWEATHER_KEY;

export async function getWeather (city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city},CO&units=metric&appid=${apiKey}`
        );

        if (!response.ok) {
            throw new Error("Weather data not found");
        }

        return await response.json();
    }   catch (error) {
        console.error(error);
    }
}
