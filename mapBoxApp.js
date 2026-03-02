import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getDatabase, ref, onValue, query, limitToLast } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDyiCrzqPVIu0MESEbHETZqK7aCqF1JHBE",
  authDomain: "testmapbox-86375.firebaseapp.com",
  databaseURL: "https://testmapbox-86375-default-rtdb.firebaseio.com",
  projectId: "testmapbox-86375",
  storageBucket: "testmapbox-86375.firebasestorage.app",
  messagingSenderId: "955384191626",
  appId: "1:955384191626:web:33badb37a969e67fd96b73"
};
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const ubicacionesQuery = query(ref(db, "ubicaciones"), limitToLast(1));

let map;
let marcadorUsuario;

mapboxgl.accessToken = "pk.eyJ1IjoicGVyZXppdDAiLCJhIjoiY21tODRkMTc1MGRzYjMxb3BuZGR6cmJycSJ9.XHFiYz34sJ7suLr6bD80EQ";

map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v11",
    center: [-68.1500, -16.5000], // La Paz inicial
    zoom: 14
});

map.addControl(new mapboxgl.NavigationControl());

onValue(ubicacionesQuery, (snapshot) => {
    snapshot.forEach(child => {
        const data = child.val();

        if (!data) return;

        const lat = parseFloat(data.latitud);
        const lng = parseFloat(data.longitud);

        // Mostrar texto en pantalla
        document.getElementById("datos").innerHTML = `
            <b>Lat:</b> ${lat.toFixed(6)} <br>
            <b>Lng:</b> ${lng.toFixed(6)} <br>
            <b>Hora:</b> ${new Date(data.hora).toLocaleTimeString()}
        `;

        // Mover mapa suavemente
        map.flyTo({
            center: [lng, lat],
            zoom: 18,
            essential: true
        });

        // Crear o mover marcador
        if (marcadorUsuario) {
            marcadorUsuario.setLngLat([lng, lat]);
        } else {
            marcadorUsuario = new mapboxgl.Marker({ color: "blue" })
                .setLngLat([lng, lat])
                .addTo(map);
        }
    });
});