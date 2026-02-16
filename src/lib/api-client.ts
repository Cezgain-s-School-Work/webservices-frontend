import type { AuthResponse, Build, CreateBuildRequest, Match, Summoner } from '@/types';
import axios, { AxiosError, AxiosInstance } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

class ApiClient {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('auth_token');

    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          this.clearAuth();
          window.location.href = '/auth/login';
        }
        return Promise.reject(error);
      },
    );
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('auth_token', token);
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  clearAuth() {
    this.token = null;
    localStorage.removeItem('auth_token');
    delete this.client.defaults.headers.common['Authorization'];
  }

  // Auth endpoints
  async register(name: string, email: string, password: string): Promise<AuthResponse> {
    const { data } = await this.client.post('/auth/register', {
      name,
      email,
      password,
      password_confirmation: password,
    });
    return data;
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const { data } = await this.client.post('/auth/login', { email, password });
    return data;
  }

  async logout(): Promise<void> {
    await this.client.post('/auth/logout');
    this.clearAuth();
  }

  async getProfile(): Promise<{ data: any }> {
    const { data } = await this.client.get('/auth/me');
    return { data };
  }

  // Summoner endpoints
  async getSummoner(gameName: string, tagLine: string): Promise<{ data: Summoner }> {
    const { data } = await this.client.get(`/summoners/${gameName}/${tagLine}`);
    return { data };
  }

  // Match endpoints
  async getMatchHistory(puuid: string): Promise<{ data: Match[] }> {
    const { data } = await this.client.get(`/matches/${puuid}`);
    return data;
  }

  // Build endpoints
  async getBuilds(): Promise<{ data: Build[] }> {
    const { data } = await this.client.get('/builds');
    return data;
  }

  async createBuild(build: CreateBuildRequest): Promise<{ data: Build }> {
    const { data } = await this.client.post('/builds', build);
    return data;
  }

  async getBuild(id: number): Promise<{ data: Build }> {
    const { data } = await this.client.get(`/builds/${id}`);
    return data;
  }

  async updateBuild(id: number, build: Partial<CreateBuildRequest>): Promise<{ data: Build }> {
    const { data } = await this.client.put(`/builds/${id}`, build);
    return data;
  }

  async deleteBuild(id: number): Promise<void> {
    await this.client.delete(`/builds/${id}`);
  }
}

export const apiClient = new ApiClient();
