
export function saveDrill(drill) {
    const saved = JSON.parse(localStorage.getItem("savedDrills")) || [];

    if (!saved.some(item => item.id === drill.id)) {
        saved.push(drill);
        localStorage.setItem("savedDrills", JSON.stringify(saved));
    }
}
