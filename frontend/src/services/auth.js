cat > src/services/auth.js << 'EOF'
import API from './api';

export const login = (userData) => API.post('/auth/login', userData);
export const register = (userData) => API.post('/auth/register', userData);
EOF