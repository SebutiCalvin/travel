// /api/weather-proxy.js
export default async function handler(req, res) {
    const lat = -29.3, lon = 27.5;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.WEATHER_API_KEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json({
        temp: data.main.temp,
        condition: data.weather[0].main
    });
}