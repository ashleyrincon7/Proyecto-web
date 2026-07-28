import { initializeApp }  from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js';

const firebaseConfig = {
  apiKey: "AIzaSyCgBbg8vK0rjsOJD8oWsCkqJ8hnd4bmC5Y",
  authDomain: "web-b453f.firebaseapp.com",
  projectId: "web-b453f",
  storageBucket: "web-b453f.firebasestorage.app",
  messagingSenderId: "494058458167",
  appId: "1:494058458167:web:5f247dc80551ba9373c3b2"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export{app,auth}

console.log("Proyecto inicializado");
console.log("Proyecto", app.options.projectId);
console.log("App name: ", app.name);