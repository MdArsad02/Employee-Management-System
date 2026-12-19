
import axios from 'axios'

const employeeApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Automatically attach JWT token to every request
employeeApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export const getEmployees = () =>
    employeeApi.get('/employees')

export const getEmployeeById = (id) =>
    employeeApi.get(`/employees/${id}`)

export const createEmployee = (employee) =>
    employeeApi.post('/employees', employee)

export const updateEmployee = (id, employee) =>
    employeeApi.put(`/employees/${id}`, employee)

export const deleteEmployee = (id) =>
    employeeApi.delete(`/employees/${id}`)

export default employeeApi
