const VEHICLES = [
    { name: 'Maruti Suzuki Alto', speed: 140, efficiency: 22.05, tank: 35 },
    { name: 'Hyundai i20', speed: 180, efficiency: 20.35, tank: 37 },
    { name: 'Tata Nexon', speed: 180, efficiency: 17.57, tank: 44 },
    { name: 'Honda City', speed: 180, efficiency: 17.8, tank: 40 },
    { name: 'Mahindra Thar', speed: 155, efficiency: 15.2, tank: 57 },
    { name: 'Toyota Innova Crysta', speed: 179, efficiency: 11.25, tank: 55 },
    { name: 'Kia Seltos', speed: 170, efficiency: 16.8, tank: 50 },
    { name: 'Renault Kwid', speed: 150, efficiency: 22.3, tank: 28 },
    { name: 'Ford EcoSport', speed: 182, efficiency: 15.9, tank: 52 },
    { name: 'Tata Tiago', speed: 150, efficiency: 23.84, tank: 35 }
  ];
  
  function formatTime(hours) {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h}h ${m}m`;
  }
  


  export function convertDistance(req, res) {
    const { distance, vehicle } = req.query;
    if (!distance || isNaN(distance)) return res.status(400).json({ error: 'Invalid distance' });
  
    const v = VEHICLES.find(v => v.name === vehicle);
    if (!v) return res.status(400).json({ error: 'Invalid vehicle' });
  
    const maxRange = v.efficiency * v.tank;
    if (distance > maxRange) return res.json({ vehicle: v.name, status: 'Out of Range' });
  
    const hours = distance / v.speed;
    const fuelUsed = distance / v.efficiency;
  
    res.json({
      vehicle: v.name,
      time: formatTime(hours),
      fuelUsed: fuelUsed.toFixed(2),
      maxRange: maxRange.toFixed(2)
    });
  }
  
  export function compareAll(req, res) {
    const { distance } = req.query;
    if (!distance || isNaN(distance)) return res.status(400).json({ error: 'Invalid distance' });
  
    const results = VEHICLES.map(v => {
      const maxRange = v.efficiency * v.tank;
      if (distance > maxRange) return { vehicle: v.name, status: 'Out of Range' };
      const hours = distance / v.speed;
      const fuelUsed = distance / v.efficiency;
      return {
        vehicle: v.name,
        time: formatTime(hours),
        fuelUsed: fuelUsed.toFixed(2),
        maxRange: maxRange.toFixed(2)
      };
    });
  
    res.json({ distance, results });
  }
