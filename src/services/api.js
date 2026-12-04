import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'https://vue-project-backend-eta.vercel.app',
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 10000
});

export async function getNouveauMot() {
    const response = await apiClient.get('/api/new-game');
    return response.data.word.toLowerCase();
}

export async function verifWord(mot) {
    const response = await apiClient.post('/api/check-word', {
        word: mot.toLowerCase()
    });
    return Boolean(response.data.isWord);
}