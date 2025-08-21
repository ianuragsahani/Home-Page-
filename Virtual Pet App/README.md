# Virtual Pet App 🐾

A fun and interactive virtual pet game built with HTML, CSS, and JavaScript where you can feed, play with, and take care of your digital pet!

## Features ✨

### 🐕 Pet Care System
- **Feed your pet** - Keep your pet's hunger levels up
- **Play with your pet** - Increase happiness and gain experience
- **Put your pet to sleep** - Restore energy levels
- **Clean your pet** - Heal your pet when it gets sick

### 📊 Stats Tracking
- **Happiness** - How happy your pet is
- **Hunger** - How hungry your pet is
- **Energy** - How much energy your pet has
- **Level** - Your pet's current level

### 🛒 Shop System
- **Buy Food** - $10 per food item
- **Buy Toys** - $15 per toy
- **Buy Medicine** - $25 per medicine
- **Money Management** - Earn money by leveling up

### 🎮 Game Mechanics
- **Real-time Updates** - Pet stats change every 5 seconds
- **Experience System** - Gain experience from activities
- **Level Up** - Unlock rewards and more money
- **Pet States** - Visual feedback based on pet's condition
- **Auto-save** - Game progress is saved automatically

### 🎨 Visual Features
- **Animated Pet** - Cute animated pet with different states
- **Responsive Design** - Works on desktop and mobile
- **Modern UI** - Beautiful gradient backgrounds and glassmorphism effects
- **Notifications** - Real-time feedback for all actions
- **Pet Messages** - Your pet communicates its feelings

## How to Play 🎯

### Getting Started
1. Open `index.html` in your web browser
2. Your pet starts with full stats and some basic items
3. Monitor your pet's stats in the header

### Basic Actions
- **Feed** - Use food from your inventory to feed your pet
- **Play** - Use toys to play with your pet (requires energy)
- **Sleep** - Put your pet to sleep to restore energy
- **Clean** - Use medicine to heal your pet when sick

### Shop Management
- **Buy Items** - Purchase food, toys, and medicine from the shop
- **Manage Money** - Spend wisely and earn more by leveling up
- **Inventory** - Keep track of your items

### Pet States
- **Happy** - When all stats are high
- **Hungry** - When hunger is low
- **Tired** - When energy is low
- **Sick** - When stats are critically low

## File Structure 📁

```
Virtual Pet App/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript game logic
└── README.md           # This file
```

## How to Run 🚀

### Option 1: Direct File Opening
1. Download all files to a folder
2. Double-click `index.html` to open in your browser

### Option 2: Local Server (Recommended)
1. Open terminal/command prompt
2. Navigate to the project folder
3. Start a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Python 2
   python -m SimpleHTTPServer 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   ```
4. Open `http://localhost:8000` in your browser

## Game Tips 💡

### Strategy
- **Balance Activities** - Don't let any stat get too low
- **Save Money** - Keep some money for emergencies
- **Regular Check-ins** - Check on your pet every few minutes
- **Use Sleep Wisely** - Put your pet to sleep when energy is low

### Leveling Up
- **Feed** = 10 experience points
- **Play** = 15 experience points
- **Clean** = 20 experience points
- **Level Up** = Earn money and reset experience

### Pet Health
- **Hunger < 20** = Pet gets sick
- **Energy < 20** = Pet gets sick
- **Sick pets** need medicine to recover
- **Sleeping** restores energy but doesn't stop hunger

## Technical Details 🔧

### Technologies Used
- **HTML5** - Structure and semantic markup
- **CSS3** - Styling, animations, and responsive design
- **JavaScript (ES6+)** - Game logic and interactivity
- **LocalStorage** - Save game progress
- **Font Awesome** - Icons
- **Google Fonts** - Typography

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge

### Performance
- **Auto-save** every 30 seconds
- **Real-time updates** every 5 seconds
- **Smooth animations** with CSS transitions
- **Responsive design** for all screen sizes

## Customization 🎨

### Modifying Pet Appearance
Edit the CSS in `styles.css` to change:
- Pet colors and gradients
- Animation speeds
- Pet size and proportions
- Background colors

### Adjusting Game Balance
Modify values in `script.js`:
- Stat decrease rates
- Experience gains
- Item costs
- Update intervals

### Adding New Features
The modular JavaScript structure makes it easy to add:
- New pet types
- Additional items
- Mini-games
- Achievements system

## Contributing 🤝

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Improving the UI/UX
- Adding new pet types or items

## License 📄

This project is open source and available under the MIT License.

---

**Enjoy taking care of your virtual pet! 🐾✨**
