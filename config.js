// Karena frontend & backend (Vercel Serverless Functions) berada di domain
// yang sama satu project, API_BASE cukup relatif — otomatis benar baik saat
// diakses di domain Vercel (https://zo-nime.vercel.app/api) maupun saat
// dijalankan lokal lewat `vercel dev` (http://localhost:3000/api).
const API_BASE = '/api';
