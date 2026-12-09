const USE = 'render';
const LOCAL = 'http://192.168.65.225:4000/api';
const RENDER = 'https://fleet-kzrx.onrender.com/api';
export const API = USE === 'render' ? RENDER : LOCAL;
