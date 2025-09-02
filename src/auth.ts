import { BASE_URI } from "./config";

const tokenKey = "authToken";
const savedToken = localStorage.getItem(tokenKey);

export const authProvider = {
  isAuthenticated: savedToken !== null,
  token: savedToken,

  async login(email: string, password: string) {
    const url = `${BASE_URI}/login`;
    const options: RequestInit = {
      method: "POST",
      body: JSON.stringify({ email, password }),
      headers: {
        "Content-Type": "application/json",
      },
    };

    const response = await fetch(url, options);

    if (response.ok) {
      const body = await response.json();
      authProvider.isAuthenticated = true;
      authProvider.token = body.token;
      localStorage.setItem(tokenKey, body.token);
    } else {
      const error = await response.json();
      throw new Error(error.errors || "Error en la autenticación");
    }
  },

  async signup(
    email: string,
    password: string,
    firstName: string,
    lastName: string
  ) {
    const url = `${BASE_URI}/signup`;
    const options: RequestInit = {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
        first_name: firstName,
        last_name: lastName,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    };

    const response = await fetch(url, options);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.errors || "Error en el registro");
    }
  },
  
  async show(){
     const url = `${BASE_URI}/profile`;
    const options: RequestInit = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${authProvider.token}`,
      },
    };
    
    const response = await fetch(url, options);
    
    if(response.status==401){
      this.logout()
      // window.location.reload()
    }
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.errors || "Error al obtener el perfil");
    }
    return await response.json();
  },

    async update(data:{ first_name:string, last_name:string}){
     const url = `${BASE_URI}/profile`;
    const options: RequestInit = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${authProvider.token}`,
      },
      body: JSON.stringify(data),
    };
    const response = await fetch(url, options);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.errors || "Error al actualizar el perfil");
    }
    return await response.json();
  },

  logout() {
    localStorage.removeItem(tokenKey);
    authProvider.isAuthenticated = false;
    authProvider.token = null;
  },
};
