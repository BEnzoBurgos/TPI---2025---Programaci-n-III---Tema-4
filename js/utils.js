// funciones varias

// formatear fecha
const formatDate = (date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
};

// formatear precio
const formatPrice = (price) => {
    return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS'
    }).format(price);
};

// calcular dias entre fechas
const calculateDays = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
};

// validar fechas alquiler
const validateRentalDates = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (start < today) {
        return { valid: false, message: 'La fecha de inicio no puede ser anterior a hoy' };
    }
    
    if (end <= start) {
        return { valid: false, message: 'La fecha de fin debe ser posterior a la fecha de inicio' };
    }
    
    return { valid: true };
};

// chequear si el auto esta disponible
const checkCarAvailability = async (carId, startDate, endDate, excludeRentalId = null) => {
    try {
        const rentals = await apiGetRentals();
        const car = await apiGetCarById(carId);
        
        // ver si esta en reparacion
        if (car.disponible === CAR_STATUS.MAINTENANCE) {
            return { available: false, message: 'El auto está en reparación' };
        }
        
        // verificar conflictos de fechas
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        const conflictingRentals = rentals.filter(rental => {
            if (rental.carId !== carId) return false;
            if (excludeRentalId && rental.id === excludeRentalId) return false;
            if (rental.estado === RENTAL_STATUS.CANCELLED) return false;
            
            const rentalStart = new Date(rental.fechaInicio);
            const rentalEnd = new Date(rental.fechaFin);
            
            // ver si hay solapamiento
            return (start <= rentalEnd && end >= rentalStart);
        });
        
        if (conflictingRentals.length > 0) {
            return { available: false, message: 'El auto no está disponible en esas fechas' };
        }
        
        return { available: true };
    } catch (error) {
        console.error('Error al verificar disponibilidad:', error);
        return { available: false, message: 'Error al verificar disponibilidad' };
    }
};

// mostrar mensaje de exito
const showSuccess = (message) => {
    showToast(message, 'success');
};

// mostrar mensaje de error
const showError = (message) => {
    showToast(message, 'error');
};

// sistema de notificaciones toast
const showToast = (message, type = 'info') => {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // remover despues de 3 seg
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
};

// confirmar accion
const confirmAction = (message) => {
    return confirm(message);
};

// mostrar nombre en menu
const displayUserName = (elementId) => {
    const user = getCurrentUser();
    if (user) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = user.nombre;
        }
    }
};

// validar email
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

// generar badge de estado
const getStatusBadge = (status) => {
    const badges = {
        'pendiente': '<span class="badge badge-warning">Pendiente</span>',
        'activo': '<span class="badge badge-success">Activo</span>',
        'completado': '<span class="badge badge-info">Completado</span>',
        'cancelado': '<span class="badge badge-danger">Cancelado</span>',
        'disponible': '<span class="badge badge-success">Disponible</span>',
        'alquilado': '<span class="badge badge-warning">Alquilado</span>',
        'reparacion': '<span class="badge badge-danger">En Reparación</span>'
    };
    return badges[status] || status;
};
