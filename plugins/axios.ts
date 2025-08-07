// import axios from "axios";
// import { useAuthStore } from '~/stores/auth'

// export default defineNuxtPlugin((nuxtApp) => {
//     const config = useRuntimeConfig();
//     const BASE_URL = config.public.apiBaseUrl;

//     const api = axios.create({
//         baseURL: BASE_URL,
//     });

//     // Attach access token to every request
//     api.interceptors.request.use((request) => {
//         const auth = useAuthStore();
//         if (auth.accessToken) {
//             request.headers.Authorization = `Bearer ${auth.accessToken}`;
//         }
//         return request;
//     });

//     // Handle 401 errors and try to refresh token once
//     api.interceptors.response.use(
//         response => response,
//         async error => {
//             const auth = useAuthStore();
//             const originalRequest = error.config;

//             if (
//                 error.response &&
//                 error.response.status === 401 &&
//                 auth.refreshToken &&
//                 !originalRequest._retry
//             ) {
//                 originalRequest._retry = true;
//                 try {
//                     const res = await api.post('/auth/get-access-token', {
//                         refresh_token: auth.refreshToken
//                     });
//                     const { accessToken, refreshToken } = res.data;
//                     auth.setTokens(accessToken, refreshToken);
//                     originalRequest.headers['Authorization'] = 'Bearer ' + accessToken;
//                     return api(originalRequest);
//                 } catch (refreshError) {
//                     auth.clearAuth();
//                     if (process.client) window.location.href = '/login';
//                     return Promise.reject(refreshError);
//                 }
//             }
//             return Promise.reject(error);
//         }
//     );

//     nuxtApp.provide('api', api);
// });





import axios from "axios";
import { useAuthStore } from '~/stores/auth'

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();
  const BASE_URL = config.public.apiBaseUrl;

  const api = axios.create({
    baseURL: BASE_URL,
  });

  // Attach access token to every request
  api.interceptors.request.use((request) => {
    const auth = useAuthStore();
    if (auth.accessToken) {
      request.headers.Authorization = `Bearer ${auth.accessToken}`;
    }
    return request;
  });

  // Handle 401s by redirecting to login (no refresh attempt)
  api.interceptors.response.use(
    response => response,
    async error => {
      const auth = useAuthStore();

      // If unauthorized, clear auth and redirect
      if (error.response && error.response.status === 401) {
        auth.clearAuth();

        if (process.client) {
          const router = useRouter();
          router.push('/login');
        }
      }

      return Promise.reject(error);
    }
  );

  nuxtApp.provide('api', api);
});