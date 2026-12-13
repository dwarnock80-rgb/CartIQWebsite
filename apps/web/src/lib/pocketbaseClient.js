import Pocketbase from 'pocketbase';

// Hostinger Headless PocketBase is mounted on the website's own origin at /api.
// The optional build-time override keeps local and preview deployments flexible.
const POCKETBASE_API_URL = import.meta.env.VITE_POCKETBASE_URL || window.location.origin;

const pocketbaseClient = new Pocketbase(POCKETBASE_API_URL);

export default pocketbaseClient;

export { pocketbaseClient };
