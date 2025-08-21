class VirtualPet {
    constructor() {
        this.happiness = 100;
        this.hunger = 100;
        this.energy = 100;
        this.level = 1;
        this.experience = 0;
        this.money = 100;
        this.inventory = {
            food: 5,
            toy: 3,
            medicine: 2
        };
        this.isSleeping = false;
        this.isSick = false;
        this.lastUpdate = Date.now();
        
        this.initializeElements();
        this.bindEvents();
        this.startGameLoop();
        this.updateDisplay();
    }

    initializeElements() {
        this.elements = {
            happiness: document.getElementById('happiness'),
            hunger: document.getElementById('hunger'),
            energy: document.getElementById('energy'),
            level: document.getElementById('level'),
            money: document.getElementById('money'),
            pet: document.getElementById('pet'),
            petMessage: document.getElementById('petMessage'),
            foodCount: document.getElementById('foodCount'),
            toyCount: document.getElementById('toyCount'),
            medicineCount: document.getElementById('medicineCount'),
            feedBtn: document.getElementById('feedBtn'),
            playBtn: document.getElementById('playBtn'),
            sleepBtn: document.getElementById('sleepBtn'),
            cleanBtn: document.getElementById('cleanBtn'),
            notifications: document.getElementById('notifications')
        };
    }

    bindEvents() {
        this.elements.feedBtn.addEventListener('click', () => this.feed());
        this.elements.playBtn.addEventListener('click', () => this.play());
        this.elements.sleepBtn.addEventListener('click', () => this.sleep());
        this.elements.cleanBtn.addEventListener('click', () => this.clean());

        // Shop buttons
        document.querySelectorAll('.shop-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const item = e.target.dataset.item;
                const cost = parseInt(e.target.dataset.cost);
                this.buyItem(item, cost);
            });
        });
    }

    startGameLoop() {
        setInterval(() => {
            this.updatePet();
        }, 5000); // Update every 5 seconds
    }

    updatePet() {
        const now = Date.now();
        const timeDiff = (now - this.lastUpdate) / 1000; // Convert to seconds
        
        if (!this.isSleeping) {
            // Decrease stats over time
            this.hunger = Math.max(0, this.hunger - 2);
            this.energy = Math.max(0, this.energy - 1);
            this.happiness = Math.max(0, this.happiness - 1);
        } else {
            // When sleeping, energy increases but hunger still decreases
            this.energy = Math.min(100, this.energy + 3);
            this.hunger = Math.max(0, this.hunger - 1);
        }

        // Check for sickness
        if (this.hunger < 20 || this.energy < 20) {
            this.isSick = true;
        } else if (this.hunger > 50 && this.energy > 50) {
            this.isSick = false;
        }

        // Auto wake up if energy is full
        if (this.isSleeping && this.energy >= 100) {
            this.wakeUp();
        }

        this.lastUpdate = now;
        this.updateDisplay();
        this.checkPetState();
    }

    updateDisplay() {
        this.elements.happiness.textContent = Math.round(this.happiness);
        this.elements.hunger.textContent = Math.round(this.hunger);
        this.elements.energy.textContent = Math.round(this.energy);
        this.elements.level.textContent = this.level;
        this.elements.money.textContent = this.money;
        this.elements.foodCount.textContent = this.inventory.food;
        this.elements.toyCount.textContent = this.inventory.toy;
        this.elements.medicineCount.textContent = this.inventory.medicine;

        // Update button states
        this.elements.feedBtn.disabled = this.inventory.food <= 0;
        this.elements.playBtn.disabled = this.inventory.toy <= 0 || this.energy < 20;
        this.elements.sleepBtn.disabled = this.isSleeping;
        this.elements.cleanBtn.disabled = !this.isSick;

        // Update shop button states
        document.querySelectorAll('.shop-btn').forEach(btn => {
            const cost = parseInt(btn.dataset.cost);
            btn.disabled = this.money < cost;
        });
    }

    checkPetState() {
        const pet = this.elements.pet;
        pet.className = 'pet';

        if (this.isSick) {
            pet.classList.add('sick');
            this.showMessage("I don't feel so good... 😷");
        } else if (this.hunger < 30) {
            pet.classList.add('hungry');
            this.showMessage("I'm so hungry! 🍽️");
        } else if (this.energy < 30) {
            pet.classList.add('tired');
            this.showMessage("I'm tired... 😴");
        } else if (this.happiness > 80 && this.hunger > 70 && this.energy > 70) {
            pet.classList.add('happy');
            this.showMessage("I'm so happy! 🎉");
        } else if (this.isSleeping) {
            this.showMessage("Zzz... 😴");
        } else {
            this.showMessage("I'm doing great! 😊");
        }
    }

    showMessage(message) {
        this.elements.petMessage.textContent = message;
    }

    addExperience(amount) {
        this.experience += amount;
        const expNeeded = this.level * 100;
        
        if (this.experience >= expNeeded) {
            this.levelUp();
        }
    }

    levelUp() {
        this.level++;
        this.experience = 0;
        this.money += this.level * 50;
        this.showNotification(`🎉 Level Up! Your pet is now level ${this.level}!`);
        this.showMessage(`I leveled up! I'm now level ${this.level}! 🎉`);
    }

    feed() {
        if (this.inventory.food <= 0) {
            this.showNotification("❌ No food left! Buy some from the shop.");
            return;
        }

        this.inventory.food--;
        this.hunger = Math.min(100, this.hunger + 30);
        this.happiness = Math.min(100, this.happiness + 10);
        this.addExperience(10);
        
        this.showNotification("🍽️ Your pet ate and is feeling better!");
        this.showMessage("Yummy! That was delicious! 🍽️");
        this.updateDisplay();
    }

    play() {
        if (this.inventory.toy <= 0) {
            this.showNotification("❌ No toys left! Buy some from the shop.");
            return;
        }

        if (this.energy < 20) {
            this.showNotification("❌ Your pet is too tired to play!");
            return;
        }

        this.inventory.toy--;
        this.energy = Math.max(0, this.energy - 20);
        this.happiness = Math.min(100, this.happiness + 25);
        this.addExperience(15);
        
        this.showNotification("🎮 Your pet had fun playing!");
        this.showMessage("That was so much fun! Let's play again! 🎮");
        this.updateDisplay();
    }

    sleep() {
        if (this.isSleeping) {
            this.showNotification("❌ Your pet is already sleeping!");
            return;
        }

        this.isSleeping = true;
        this.showNotification("😴 Your pet is now sleeping...");
        this.showMessage("Good night! 😴");
        this.updateDisplay();
    }

    wakeUp() {
        this.isSleeping = false;
        this.showNotification("🌅 Your pet woke up feeling refreshed!");
        this.showMessage("Good morning! I feel great! 🌅");
        this.updateDisplay();
    }

    clean() {
        if (!this.isSick) {
            this.showNotification("❌ Your pet doesn't need cleaning!");
            return;
        }

        if (this.inventory.medicine <= 0) {
            this.showNotification("❌ No medicine left! Buy some from the shop.");
            return;
        }

        this.inventory.medicine--;
        this.isSick = false;
        this.happiness = Math.min(100, this.happiness + 20);
        this.addExperience(20);
        
        this.showNotification("💊 Your pet is feeling better after the medicine!");
        this.showMessage("Thank you! I feel much better now! 💊");
        this.updateDisplay();
    }

    buyItem(item, cost) {
        if (this.money < cost) {
            this.showNotification("❌ Not enough money!");
            return;
        }

        this.money -= cost;
        this.inventory[item]++;
        
        const itemNames = {
            food: "Food",
            toy: "Toy",
            medicine: "Medicine"
        };
        
        this.showNotification(`🛒 Bought ${itemNames[item]} for $${cost}!`);
        this.updateDisplay();
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        this.elements.notifications.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Save game state to localStorage
    saveGame() {
        const gameState = {
            happiness: this.happiness,
            hunger: this.hunger,
            energy: this.energy,
            level: this.level,
            experience: this.experience,
            money: this.money,
            inventory: this.inventory,
            isSleeping: this.isSleeping,
            isSick: this.isSick,
            lastUpdate: this.lastUpdate
        };
        localStorage.setItem('virtualPetGame', JSON.stringify(gameState));
    }

    // Load game state from localStorage
    loadGame() {
        const savedGame = localStorage.getItem('virtualPetGame');
        if (savedGame) {
            const gameState = JSON.parse(savedGame);
            this.happiness = gameState.happiness || 100;
            this.hunger = gameState.hunger || 100;
            this.energy = gameState.energy || 100;
            this.level = gameState.level || 1;
            this.experience = gameState.experience || 0;
            this.money = gameState.money || 100;
            this.inventory = gameState.inventory || { food: 5, toy: 3, medicine: 2 };
            this.isSleeping = gameState.isSleeping || false;
            this.isSick = gameState.isSick || false;
            this.lastUpdate = gameState.lastUpdate || Date.now();
            
            this.updateDisplay();
            this.checkPetState();
        }
    }
}

// Add slideOut animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const pet = new VirtualPet();
    pet.loadGame();
    
    // Save game every 30 seconds
    setInterval(() => {
        pet.saveGame();
    }, 30000);
    
    // Save game when page is unloaded
    window.addEventListener('beforeunload', () => {
        pet.saveGame();
    });
});
