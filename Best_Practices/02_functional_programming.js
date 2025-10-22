const DRIVERS = [
  { id: "D001", name: "Arjun", available: true },
  { id: "D002", name: "Meera", available: true },
  { id: "D003", name: "Rahul", available: false }
];

const RIDERS = [
  { id: "R001", name: "Sundeeep", walletBalance: 1000 },
  { id: "R002", name: "Keerthi", walletBalance: 200 }
];

let RIDES = [];
let rideCounter = 1;

function matchDriver() {
  for (const i = 0; i < DRIVERS.length; i++) {
    if (DRIVERS[i].available === true) {
      return DRIVERS[i];
    }
  }
  return null;
}

function calculateFare(distance) {
  return distance * 20;
}

function processPayment(rider, fare) {
  if (rider.walletBalance >= fare) {
    rider.walletBalance -= fare; 
    return true;                
  }
  return false; 
}

function createRide(rider, driver, distance, fare) {
  let rideId = "00" + rideCounter;
  rideCounter++;

  return {
    rideId: rideId.slice(-3),
    riderId: rider.id,
    driverId: driver.id,
    distance: distance,
    fare: fare,
    status: "CONFIRMED"
  };
}

function saveRide(ride, driver) {
  RIDES.push(ride);       
  driver.available = false; 
}

function requestRide(riderId, distance) {
  let rider = null;
  for (let i = 0; i < RIDERS.length; i++) {
    if (RIDERS[i].id === riderId) {
      rider = RIDERS[i];
      break;
    }
  }
  if (!rider) {
    console.log("Rider not found");
    return;
  }

  let driver = matchDriver();
  if (!driver) {
    console.log("No drivers available");
    return;
  }

  let fare = calculateFare(distance);

  if (!processPayment(rider, fare)) {
    console.log("Insufficient funds");
    return;
  }

  let ride = createRide(rider, driver, distance, fare);

  saveRide(ride, driver);

  console.log("Ride Confirmed:", ride);
  console.log("Rider Wallet Balance:", rider.walletBalance);
  console.log("Driver Availability:", driver.available);
}

requestRide("R001", 10);
