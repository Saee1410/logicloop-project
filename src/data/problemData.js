// Old hardcoded problems ko hata do
// Ab API se fetch karenge

export const fetchProblems = async () => {
    const res = await fetch("http://localhost:5000/api/problems");
    const data = await res.json();
    return data;
};
