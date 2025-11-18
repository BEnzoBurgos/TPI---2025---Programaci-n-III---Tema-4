// urls de mockapi
const API_CONFIG = {
    USERS_URL: 'https://69125fec52a60f10c8217622.mockapi.io/x/users',
    CARS_URL: 'https://69125fec52a60f10c8217622.mockapi.io/x/cars',
    RENTALS_URL: 'https://69127bed52a60f10c821cb70.mockapi.io/rentals/rentals'
};

// para guardar en localstorage
const STORAGE_KEYS = {
    CURRENT_USER: 'currentUser',
    AUTH_TOKEN: 'authToken'
};

// estados de alquileres
const RENTAL_STATUS = {
    PENDING: 'pendiente',
    ACTIVE: 'activo',
    COMPLETED: 'completado',
    CANCELLED: 'cancelado'
};

// estados de autos
const CAR_STATUS = {
    AVAILABLE: 'disponible',
    RENTED: 'alquilado',
    MAINTENANCE: 'reparacion'
};
