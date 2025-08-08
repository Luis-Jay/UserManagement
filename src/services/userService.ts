import axios from 'axios';
import type { User } from '@/types/User';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export class UserService {
  static async fetchUser(id: number): Promise<User> {
    try {
      const response = await axios.get<User>(`${API_BASE_URL}/users/${id}`);
      // Add createdAt field with current date
      response.data.createdAt = new Date().toISOString();
      return response.data;
    } catch (error) {
      console.error('Error fetching user:', error);
      throw new Error('Failed to fetch user data');
    }
  }

  static async fetchAllUsers(): Promise<User[]> {
    try {
      const response = await axios.get<User[]>(`${API_BASE_URL}/users`);
      // Add createdAt field to all users
      return response.data.map(user => ({
        ...user,
        createdAt: new Date().toISOString()
      }));
    } catch (error) {
      console.error('Error fetching users:', error);
      throw new Error('Failed to fetch users data');
    }
  }

  // Mock methods for CRUD operations
  static async createUser(user: Partial<User>): Promise<User> {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser: User = {
          id: Math.floor(Math.random() * 1000),
          name: user.name || '',
          username: user.username || '',
          email: user.email || '',
          address: user.address || {
            street: '',
            suite: '',
            city: '',
            zipcode: '',
            geo: { lat: '', lng: '' }
          },
          phone: user.phone || '',
          website: user.website || '',
          company: user.company || { name: '', catchPhrase: '', bs: '' },
          createdAt: new Date().toISOString()
        };
        resolve(newUser);
      }, 1000);
    });
  }

  static async updateUser(id: number, user: Partial<User>): Promise<User> {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ ...user, id, createdAt: new Date().toISOString() } as User);
      }, 1000);
    });
  }

  static async deleteUser(id: number): Promise<void> {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 500);
    });
  }
}