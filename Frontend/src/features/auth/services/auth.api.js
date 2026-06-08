import axios from 'axios';

const api = axios.create({
    baseURL: "http://localhost:3000/api"
})
export async function register({username, email, password}) {
    try {
        const response = await api.post('/auth/register', {
            username, email, password
        }, {
            withCredentials: true
        });
        return response.data;

    }
    catch(err) {
        console.error('Registration error:', err);
    }
}

export async function login({email, password}) {
    try {
        const response = await api.post('/auth/login',{
            email, password
        }, {withCredentials: true});

        return response.data;
    
    }
    catch(err) {
        console.error('Login error:', err);
    }
}

export async function logout() {
    try {
        const response = await api.post('/auth/logout'); 
        return response.data;
    }
    catch(err) {
        console.log(err);
        throw err;
    }
}

export async function getMe() {
    try {
        const response = await axios.get("http://localhost:3000/api/auth/get-me", {
            withCredentials: true
        });
        return response.data;
    }
    catch(err) {
        console.log(err);
        throw err;
    }
}