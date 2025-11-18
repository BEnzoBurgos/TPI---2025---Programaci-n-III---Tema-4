// guardar usuario en session
const saveUserSession = (user) => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, 'authenticated');
};

// traer usuario logueado
const getCurrentUser = () => {
    const userStr = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return userStr ? JSON.parse(userStr) : null;
};

// chequear si esta logueado
const isAuthenticated = () => {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN) === 'authenticated';
};

// cerrar sesion
const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    window.location.href = 'index.html';
};

// verificar rol de usuario
const checkRole = (requiredRole) => {
    const user = getCurrentUser();
    if (!user || user.role !== requiredRole) {
        alert('No tenés permisos para acceder a esta página');
        window.location.href = 'index.html';
        return false;
    }
    return true;
};

// proteger paginas
const protectPage = (requiredRole = null) => {
    if (!isAuthenticated()) {
        alert('Debés iniciar sesión');
        window.location.href = 'index.html';
        return;
    }
    
    if (requiredRole && !checkRole(requiredRole)) {
        return;
    }
};

// funcion login
const login = async (email, password) => {
    try {
        const users = await apiGetUsers();
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            saveUserSession(user);
            return { success: true, user };
        } else {
            return { success: false, message: 'Email o contraseña incorrectos' };
        }
    } catch (error) {
        console.error('Error en login:', error);
        return { success: false, message: 'Error al iniciar sesión' };
    }
};

// registrar usuario nuevo
const register = async (nombre, email, password) => {
    try {
        // ver si el email ya existe
        const users = await apiGetUsers();
        const existingUser = users.find(u => u.email === email);
        
        if (existingUser) {
            return { success: false, message: 'El email ya está registrado' };
        }
        
        // crear usuario
        const newUser = {
            nombre,
            email,
            password,
            role: 'USUARIO'
        };
        
        const createdUser = await apiCreateUser(newUser);
        return { success: true, user: createdUser };
    } catch (error) {
        console.error('Error en registro:', error);
        return { success: false, message: 'Error al registrar usuario' };
    }
};
