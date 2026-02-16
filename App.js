import CapteurGPS from './Capteur.js';
import { CapteurTemperature } from './Capteur.js';

// ==========================
// SERVICE WORKER
// ==========================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('./sw.js');
      console.log('Service Worker enregistré:', registration.scope);
    } catch (error) {
      console.error('Erreur SW:', error);
    }
  });
}

// ==========================
// GPS
// ==========================
const latEl = document.getElementById('latitude');
const longEl = document.getElementById('longitude');
const precisionEl = document.getElementById('precision');
const gpsError = document.getElementById('gps-error');

if ('geolocation' in navigator) {
  navigator.geolocation.watchPosition(
    (position) => {
      latEl.textContent = position.coords.latitude.toFixed(5);
      longEl.textContent = position.coords.longitude.toFixed(5);
      precisionEl.textContent = position.coords.accuracy + " m";
    },
    (err) => {
      gpsError.textContent = "Erreur GPS : " + err.message;
    },
    { enableHighAccuracy: true }
  );
} else {
  gpsError.textContent = "Géolocalisation non supportée";
}

// ==========================
// BOUSSOLE
// ==========================
const alphaEl = document.getElementById('alpha');
const arrow = document.getElementById('arrow');
const compassError = document.getElementById('compass-error');

if (window.DeviceOrientationEvent) {
  window.addEventListener('deviceorientation', (event) => {
    if (event.alpha !== null) {
      alphaEl.textContent = event.alpha.toFixed(1);
      arrow.style.transform =
        `translateX(-50%) rotate(${event.alpha}deg)`;
    }
  });
} else {
  compassError.textContent = "Boussole non supportée";
}

// ==========================
// ACCELEROMETRE
// ==========================
const accX = document.getElementById('acc-x');
const accY = document.getElementById('acc-y');
const accZ = document.getElementById('acc-z');
const motionError = document.getElementById('motion-error');

if (window.DeviceMotionEvent) {
  window.addEventListener('devicemotion', (event) => {
    if (event.acceleration) {
      accX.textContent = event.acceleration.x?.toFixed(2);
      accY.textContent = event.acceleration.y?.toFixed(2);
      accZ.textContent = event.acceleration.z?.toFixed(2);
    }
  });
} else {
  motionError.textContent = "Accéléromètre non supporté";
}

// ==========================
// CAMERA
// ==========================
const btn = document.getElementById('camera-btn');
const video = document.getElementById('video');
const camError = document.getElementById('camera-error');

btn.addEventListener('click', async () => {
  if (!navigator.mediaDevices) {
    camError.textContent = "Caméra non supportée";
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;
  } catch (err) {
    camError.textContent = "Erreur caméra : " + err.message;
  }
});


