export const kits = [
  { id: 1, name: 'Arduino Starter Kit', platform: 'Arduino', level: 'Початковий', price: 2450 },
  { id: 2, name: 'Smart Car 4WD Chassis', platform: 'Arduino', level: 'Середній', price: 1890 },
  { id: 3, name: 'ESP32 Wi-Fi Telemetry Pack', platform: 'ESP32', level: 'Середній', price: 1650 },
  { id: 4, name: 'ESP32-CAM Vision Rover', platform: 'ESP32', level: 'Просунутий', price: 2790 },
  { id: 5, name: 'STM32 Nucleo Motor Lab', platform: 'STM32', level: 'Просунутий', price: 3200 },
  { id: 6, name: 'Raspberry Pi Pico Bot', platform: 'Raspberry Pi', level: 'Початковий', price: 2150 }
];

export function getPlatforms(items) {
  return [...new Set(items.map((item) => item.platform))];
}

export function filterKits(items, query = '', platform = 'all') {
  const q = query.trim().toLowerCase();
  const selected = platform.trim().toLowerCase();

  return items.filter((item) => {
    const matchesQuery = !q || item.name.toLowerCase().includes(q);
    const matchesPlatform =
      !selected || selected === 'all' || item.platform.toLowerCase() === selected;
    return matchesQuery && matchesPlatform;
  });
}
