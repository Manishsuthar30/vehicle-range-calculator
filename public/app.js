const vehicles = [
    { name: "Maruti Suzuki Alto", topSpeed: 140, fuelEfficiency: 22.05, fuelTank: 35, maxRange: 771.75, icon: "🚗" },
    { name: "Hyundai i20", topSpeed: 180, fuelEfficiency: 20.35, fuelTank: 37, maxRange: 753.05, icon: "🚙" },
    { name: "Tata Nexon", topSpeed: 180, fuelEfficiency: 17.57, fuelTank: 44, maxRange: 772.68, icon: "🚘" },
    { name: "Honda City", topSpeed: 180, fuelEfficiency: 17.8, fuelTank: 40, maxRange: 712, icon: "🚖" },
    { name: "Mahindra Thar", topSpeed: 155, fuelEfficiency: 15.2, fuelTank: 57, maxRange: 866.4, icon: "🛻" },
    { name: "Toyota Innova Crysta", topSpeed: 179, fuelEfficiency: 11.25, fuelTank: 55, maxRange: 618.75, icon: "🚐" },
    { name: "Kia Seltos", topSpeed: 170, fuelEfficiency: 16.8, fuelTank: 50, maxRange: 840, icon: "🚙" },
    { name: "Renault Kwid", topSpeed: 150, fuelEfficiency: 22.3, fuelTank: 28, maxRange: 624.4, icon: "🚗" },
    { name: "Ford EcoSport", topSpeed: 182, fuelEfficiency: 15.9, fuelTank: 52, maxRange: 826.8, icon: "🚙" },
    { name: "Tata Tiago", topSpeed: 150, fuelEfficiency: 23.84, fuelTank: 35, maxRange: 834.4, icon: "🚗" }
  ];
  

const vehicleOptionsDiv = document.getElementById("vehicle-options");

  vehicles.forEach((v, index) => {
    const label = document.createElement("label");
    label.innerHTML = `
      <input type="radio" name="vehicle" value="${index}">
      ${v.icon} ${v.name}
    `;
    vehicleOptionsDiv.appendChild(label);
  });
  
  // Calculate button
  document.getElementById("calculate-btn").addEventListener("click", () => {
    const distance = parseFloat(document.getElementById("distance").value);
    const selectedVehicleIndex = document.querySelector('input[name="vehicle"]:checked');
  
    if (!distance || distance <= 0) {
      alert("Please enter a valid distance!");
      return;
    }
  
    if (!selectedVehicleIndex) {
      alert("Please select a vehicle!");
      return;
    }
  
    const vehicle = vehicles[selectedVehicleIndex.value];
    let resultText = "";
  
    // Check range limitation
    if (distance > vehicle.maxRange) {
      resultText = `❌ ${vehicle.name} is out of range! (Max: ${vehicle.maxRange} km)`;
    } else {
      const time = distance / vehicle.topSpeed;
      const fuelUsed = distance / vehicle.fuelEfficiency;
      resultText = `
        ✅ ${vehicle.name}<br>
        Time: ${time.toFixed(2)} hours<br>
        Fuel Used: ${fuelUsed.toFixed(2)} L
      `;
    }
  
    document.getElementById("single-result").innerHTML = resultText;
  
    // Compare all vehicles
    const allResultsDiv = document.getElementById("all-results");
    allResultsDiv.innerHTML = "";
  
    vehicles.forEach(v => {
      const div = document.createElement("div");
      div.classList.add("vehicle-card");
  
      if (distance > v.maxRange) {
        div.classList.add("out-of-range");
        div.innerHTML = `
          <strong>${v.icon} ${v.name}</strong><br>
          ❌ Out of range (max ${v.maxRange} km)
        `;
      } else {
        const time = distance / v.topSpeed;
        const fuel = distance / v.fuelEfficiency;
        div.innerHTML = `
          <strong>${v.icon} ${v.name}</strong><br>
          ⏱️ ${time.toFixed(2)} hrs | ⛽ ${fuel.toFixed(2)} L
        `;
      }
  
      allResultsDiv.appendChild(div);
    });
  });
  