// Simulate network latency with a random delay between min and max ms.
export function randomDelay(min = 300, max = 3000): Promise<void> {
  const ms = Math.floor(Math.random() * (max - min)) + min;
  return new Promise((resolve) => setTimeout(resolve, ms));
}
