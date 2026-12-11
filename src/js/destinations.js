export async function getDestinations() {
    const response = await fetch("/json/destinations.json");
    
    if (!response.ok) {
        throw new Error(`Failed to load destinations.json`);
    }

    return await response.json();
}

export function getRandomDestinations(destinations, number =3){
    const shuffled = [...destinations];
    shuffled.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, number);
} 


