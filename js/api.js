// funciones para llamar a la api

// usuarios
const apiGetUsers = async () => {
    try {
        const response = await fetch(API_CONFIG.USERS_URL);
        return await response.json();
    } catch (error) {
        console.error('Error al obtener usuarios:', error);
        throw error;
    }
};

const apiGetUserById = async (id) => {
    try {
        const response = await fetch(`${API_CONFIG.USERS_URL}/${id}`);
        return await response.json();
    } catch (error) {
        console.error('Error al obtener usuario:', error);
        throw error;
    }
};

const apiCreateUser = async (userData) => {
    try {
        const response = await fetch(API_CONFIG.USERS_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        return await response.json();
    } catch (error) {
        console.error('Error al crear usuario:', error);
        throw error;
    }
};

const apiUpdateUser = async (id, userData) => {
    try {
        const response = await fetch(`${API_CONFIG.USERS_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        return await response.json();
    } catch (error) {
        console.error('Error al actualizar usuario:', error);
        throw error;
    }
};

const apiDeleteUser = async (id) => {
    try {
        const response = await fetch(`${API_CONFIG.USERS_URL}/${id}`, {
            method: 'DELETE'
        });
        return await response.json();
    } catch (error) {
        console.error('Error al eliminar usuario:', error);
        throw error;
    }
};

// autos
const apiGetCars = async () => {
    try {
        const response = await fetch(API_CONFIG.CARS_URL);
        return await response.json();
    } catch (error) {
        console.error('Error al obtener autos:', error);
        throw error;
    }
};

const apiGetCarById = async (id) => {
    try {
        const response = await fetch(`${API_CONFIG.CARS_URL}/${id}`);
        return await response.json();
    } catch (error) {
        console.error('Error al obtener auto:', error);
        throw error;
    }
};

const apiCreateCar = async (carData) => {
    try {
        const response = await fetch(API_CONFIG.CARS_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(carData)
        });
        return await response.json();
    } catch (error) {
        console.error('Error al crear auto:', error);
        throw error;
    }
};

const apiUpdateCar = async (id, carData) => {
    try {
        const response = await fetch(`${API_CONFIG.CARS_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(carData)
        });
        return await response.json();
    } catch (error) {
        console.error('Error al actualizar auto:', error);
        throw error;
    }
};

const apiDeleteCar = async (id) => {
    try {
        const response = await fetch(`${API_CONFIG.CARS_URL}/${id}`, {
            method: 'DELETE'
        });
        return await response.json();
    } catch (error) {
        console.error('Error al eliminar auto:', error);
        throw error;
    }
};

// alquileres
const apiGetRentals = async () => {
    try {
        const response = await fetch(API_CONFIG.RENTALS_URL);
        return await response.json();
    } catch (error) {
        console.error('Error al obtener alquileres:', error);
        throw error;
    }
};

const apiGetRentalById = async (id) => {
    try {
        const response = await fetch(`${API_CONFIG.RENTALS_URL}/${id}`);
        return await response.json();
    } catch (error) {
        console.error('Error al obtener alquiler:', error);
        throw error;
    }
};

const apiCreateRental = async (rentalData) => {
    try {
        const response = await fetch(API_CONFIG.RENTALS_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(rentalData)
        });
        return await response.json();
    } catch (error) {
        console.error('Error al crear alquiler:', error);
        throw error;
    }
};

const apiUpdateRental = async (id, rentalData) => {
    try {
        const response = await fetch(`${API_CONFIG.RENTALS_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(rentalData)
        });
        return await response.json();
    } catch (error) {
        console.error('Error al actualizar alquiler:', error);
        throw error;
    }
};

const apiDeleteRental = async (id) => {
    try {
        const response = await fetch(`${API_CONFIG.RENTALS_URL}/${id}`, {
            method: 'DELETE'
        });
        return await response.json();
    } catch (error) {
        console.error('Error al eliminar alquiler:', error);
        throw error;
    }
};
