import axios from 'axios';
import { toast } from 'sonner';
import API_BASE_URL  from './baseUrl';

// Match the exact types from AuthContext
interface User {
  id: string;
  email: string;
  role: 'car_owner' | 'business_owner' | 'worker' | 'business_admin' | '';
  account_type: 'car_owner' | 'car_wash' | '';
}

const AuthService = {
  async login(email: string, password: string): Promise<{ user: User }> {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/auth/login`,
      { email, password },
      { 
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    // Extract user data from the response
    const userData = response.data.data.user;
    
    // Ensure required fields exist
    if (!userData || !userData.id || !userData.email) {
      throw new Error('Invalid user data received');
    }

    // Map the response to match your User type
    return {
      user: {
        id: userData.id,
        email: userData.email,
        role: userData.role || '',
        account_type: userData.accountType || userData.account_type || ''
      }
    };
  } catch (error: any) {
    console.error('Login error:', error);
    const errorMessage = error.response?.data?.message || 'Login failed';
    toast.error(errorMessage);
    throw error;
  }
},
  
 async register(
  name: string,
  email: string,
  phone: string,
  password: string,
  role: string,
  account_type: string
): Promise<{ user: User }> {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/auth/register`,
      { name, email, phone, password, role, account_type },
      { 
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    // Extract user data from the response
    const userData = response.data.data.user;
    
    // Ensure required fields exist
    if (!userData || !userData.id || !userData.email) {
      throw new Error('Invalid user data received');
    }

    // Map the response to match your User type
    return {
      user: {
        id: userData.id,
        email: userData.email,
        role: userData.role || '',
        account_type: userData.accountType || userData.account_type || ''
      }
    };
  } catch (error: any) {
    console.error('Registration error:', error);
    const errorMessage = error.response?.data?.message || 'Registration failed';
    toast.error(errorMessage);
    throw error;
  }
  
},
};

export default AuthService;