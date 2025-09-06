export function getCarToken(): string{
    const key = 'cart_token';
    let t = localStorage.getItem(key);
    if(!t) { t = crypto.randomUUID(); localStorage.setItem(key, t); }
    return t;
}