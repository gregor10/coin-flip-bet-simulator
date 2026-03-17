**Fortunejack Frontend Developer Assessment**

**Overview**

Your task is to build a simple cryptocurrency bet simulator for our online casino platform. This exercise is designed to evaluate your React expertise, architectural thinking, and performance optimization skills.

**Requirements**

**Core Features**

- **Coin Flip Bet Simulator**
  - Create a simple coin flip betting game (50/50 chance to win)
  - Users start with 1000 credits in each currency and can bet any amount they have
  - Users select a cryptocurrency (BTC, ETH, SOL) from their balance
  - Implement a "Bet" buSon that triggers the coin flip simulation (Using mock API)
  - Show the result (win/loss) and update the user's balance accordingly (win doubles the bet amount)
  - Extra Features (Auto Bet):
    - Add "Martingale" auto-betting strategy toggle (automatically doubles bet after loss)
    - Allow users to set a "Stop Win" and "Stop Loss" amount
- **User Statistics and History**
  - Display a list of the user's recent bets (last 20)
  - Include amount, cryptocurrency selected, outcome, and timestamp
  - Implement search/filtering functionality for the bet history (filter by win/loss, amount)
  - Show a simple statistics section with:
    - Win/loss ratio
    - Biggest win/loss
    - Current profit/loss
    - Total bets placed

**Technical Requirements**

- State Management
  - Use any state management library
  - Implement proper state organization for user balance, bet history, and game settings
- API Integra9on
  - Use TanStack Query (React Query) for data fetching and caching
  - Implement proper error handling and loading states
  - Create a mock service for:
    - The coin flip functionality
    - Bet history
    - User data (selected currency, balances) use localStorage for persistence.
- Custom Hooks
  - Create a useBetHistory hook for managing bet history and statistics
  - Create a useBetSimulation hook that handles bet logic including Martingale strategy
  - Create a useDebounce hook for search/filter optimization in bet history

**Technical Constraints**

- Use React with hooks (functional components only)
- Use TanStack Query for API calls
- CSS/SCSS/styled-components/Tailwind are all acceptable for styling
- Include a simple README with setup instructions

<br/><br/>

**Mock API Endpoints**

**Coin Flip Simula9on example:**

- Create a Mock API that simulates response, of bet history.
- Create a mock API functiaon that simulates a coin flip
- Create a mock API that returns user data (settings, preferred currency, balances), use localStorage for
- persistence
- Mock any other API which will be needed

// Example implementation
const flipCoin = (betAmount, selectedCrypto) => {
return new Promise((resolve) => {
// Simulate variable API response time (300ms to 3000ms)
const responseTime = Math.floor(Math.random() \* 2700) + 300;

    setTimeout(() => {
      const isWin = Math.random() >= 0.5;
      resolve({
        success: true,
        result: {
          isWin,
          payout: isWin ? betAmount * 2 : 0,
          selectedCrypto,
          timestamp: new Date().toISOString(),
        }
      })
    }, responseTime);

})
}

**Submission**

Please provide your solution as a GitHub repository with source code

and setup instructions. Focus on demonstrating your technical skills and visually polished well-structured solution with clean code which is our primary interest.

Good luck!
