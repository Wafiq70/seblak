let cart=[];let userLat,userLng;
function addToCart(n,h){cart.push({n,h});}
function login(){alert('Login');}
function initMap(){map=new google.maps.Map(document.getElementById('map'),{zoom:13,center:toko});
navigator.geolocation.getCurrentPosition(p=>{userLat=p.coords.latitude;userLng=p.coords.longitude;});}
async function checkout(){alert('Order masuk');}
function startDriver(){navigator.geolocation.watchPosition(p=>{console.log(p.coords);});}