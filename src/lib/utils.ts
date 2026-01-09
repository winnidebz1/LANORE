// Format currency
export const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(price);
};

// Format date
export const formatDate = (date: string): string => {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

// Generate slug from string
export const slugify = (text: string): string => {
    return text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/--+/g, '-')
        .trim();
};

// Truncate text
export const truncate = (text: string, length: number): string => {
    if (text.length <= length) return text;
    return text.slice(0, length) + '...';
};

// Check if item is in stock
export const isInStock = (stock: number): boolean => {
    return stock > 0;
};

// Get stock status message
export const getStockStatus = (stock: number): string => {
    if (stock === 0) return 'Out of Stock';
    if (stock <= 5) return 'Low Stock';
    return 'In Stock';
};

// Calculate discount percentage
export const calculateDiscount = (
    originalPrice: number,
    salePrice: number
): number => {
    return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
};

// Validate email
export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Validate phone number (basic)
export const isValidPhone = (phone: string): boolean => {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

// Generate order ID
export const generateOrderId = (): string => {
    const timestamp = Date.now().toString(36);
    const randomStr = Math.random().toString(36).substring(2, 7);
    return `LAN-${timestamp}${randomStr}`.toUpperCase();
};

// Get initials from name
export const getInitials = (name: string): string => {
    return name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
};

// Delay function for animations
export const delay = (ms: number): Promise<void> => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};

// Check if running in browser
export const isBrowser = (): boolean => {
    return typeof window !== 'undefined';
};

// Get session ID for guest users
export const getSessionId = (): string => {
    if (!isBrowser()) return '';

    let sessionId = localStorage.getItem('lanore_session_id');

    if (!sessionId) {
        sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2)}`;
        localStorage.setItem('lanore_session_id', sessionId);
    }

    return sessionId;
};

// Debounce function
export const debounce = <T extends (...args: any[]) => any>(
    func: T,
    wait: number
): ((...args: Parameters<T>) => void) => {
    let timeout: NodeJS.Timeout;

    return (...args: Parameters<T>) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
};

// Image placeholder for missing images
export const getImagePlaceholder = (width: number, height: number): string => {
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'%3E%3Crect width='${width}' height='${height}' fill='%23F5F1E8'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Inter, sans-serif' font-size='14' fill='%236B7068'%3ELANORE%3C/text%3E%3C/svg%3E`;
};

// Share product (Web Share API)
export const shareProduct = async (
    title: string,
    url: string
): Promise<boolean> => {
    if (!isBrowser() || !navigator.share) {
        return false;
    }

    try {
        await navigator.share({ title, url });
        return true;
    } catch (error) {
        return false;
    }
};

// Copy to clipboard
export const copyToClipboard = async (text: string): Promise<boolean> => {
    if (!isBrowser()) return false;

    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (error) {
        return false;
    }
};
