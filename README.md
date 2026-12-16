# CoffeeShop
A React coffee shop ordering app, with plans to expand into a complete coffee shop system.
A coffee shop ordering app designed for customers to order when they arrive. This is just the start — in the future, I plan to expand it into a more complete system for customers, employees, and the business.

**Live site:** https://coffeeshopf.netlify.app/

## Local Setup

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (required by Vite 8)
- npm (comes with Node.js)

### Run it

```bash
# 1. Clone the repository and move into the app folder
git clone <repository-url>
cd CoffeShop/coffee-shop

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

### Other scripts

Run these from the `coffee-shop/` folder:

| Command           | What it does                                     |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Starts the dev server with hot reload            |
| `npm run build`   | Builds the production site into `dist/`          |
| `npm run preview` | Serves the production build locally for checking |
| `npm run lint`    | Checks the code with ESLint                      |

## Project Structure

    coffee-shop/src/
    ├── App.jsx                    # Holds the order, search, filter and popup state
    ├── App.css / index.css        # Styles and theme colors
    ├── data/
    │   └── menuItems.js           # Menu data (drinks, prices, categories)
    └── components/
        ├── Header.jsx             # Shop title and tagline
        ├── MenuFilters.jsx        # Search bar and category tabs
        ├── Menu.jsx               # Filtered list of drinks
        ├── MenuItem.jsx           # A single drink card
        ├── Modal.jsx              # Popup shell (closes on outside click or Escape)
        ├── DrinkCustomizer.jsx    # Popup for size, milk, sweetness, extras
        ├── OrderCart.jsx          # Cart panel with total and buttons
        ├── OrderItem.jsx          # A single line in the cart
        └── OrderConfirmation.jsx  # Order summary shown after checkout
