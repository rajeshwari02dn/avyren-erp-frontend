import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use(config => {
  const token = localStorage.getItem('erp_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const login = (data) => API.post('/auth/login', data);
export const register = (data) => API.post('/auth/register', data);
export const getVisitorsToday = () => API.get('/visitors/today');
export const preRegisterVisitor = (data) => API.post('/visitors/pre-register', data);
export const approveVisitor = (id) => API.put(`/visitors/approve/${id}`);
export const rejectVisitor = (id) => API.put(`/visitors/reject/${id}`);
export const gateCheckin = (data) => API.post('/visitors/gate/checkin', data);
export const gateCheckout = (data) => API.post('/visitors/gate/checkout', data);
export const getEmployees = () => API.get('/employees');
export const getAttendance = () => API.get('/attendance');
export const checkin = () => API.post('/attendance/checkin');
export const checkout = () => API.post('/attendance/checkout');
