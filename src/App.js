import { useState, useEffect, useCallback, useRef } from "react";
import React, { useState, useEffect, useCallback, useRef } from "react";
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');`;

const STYLES = `
* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: #F7F6F3; color: #1a1a1a; font-family: 'DM Sans', sans-serif; -webkit-font-smoothing: antialiased; }
:root {
  --bg: #F7F6F3;
  --surface: #FFFFFF;
  --surface2: #F0EEE8;
  --border: rgba(0,0,0,0.08);
  --border2: rgba(0,0,0,0.14);
  --text: #1a1a1a;
  --text2: #6b6b6b;
  --text3: #aaaaaa;
  --accent: #2D6A4F;
  --accent-light: #E8F4EE;
  --accent2: #FF6B35;
  --accent2-light: #FFF0EB;
  --yellow: #F4A100;
  --yellow-light: #FFF8E6;
  --red: #E24B4A;
  --red-light: #FCEBEB;
  --blue: #378ADD;
  --blue-light: #E6F1FB;
  --purple: #7F77DD;
  --purple-light: #EEEDFE;
  --radius: 16px;
  --radius-sm: 10px;
  --shadow: 0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06);
}
.mono { font-family: 'DM Mono', monospace; }
.card {
  background: var(--surface);
  border-radius: var(--radius);
  border: 0.5px solid var(--border);
  padding: 16px;
  box-shadow: var(--shadow);
}
.pill {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.02em;
}
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 11px 20px;
  border-radius: 12px;
  border: none;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.15s, opacity 0.15s;
  -webkit-tap-highlight-color: transparent;
}
.btn:active { transform: scale(0.97); }
.btn-primary { background: var(--accent); color: #fff; }
.btn-secondary { background: var(--surface2); color: var(--text); }
.btn-danger { background: var(--red-light); color: var(--red); }
.btn-success { background: var(--accent-light); color: var(--accent); }
.btn-orange { background: var(--accent2-light); color: var(--accent2); }
.btn-full { width: 100%; }
.input {
  width: 100%;
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border2);
  background: var(--surface);
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  color: var(--text);
  outline: none;
  transition: border-color 0.15s;
}
.input:focus { border-color: var(--accent); }
select.input option { background: #fff; }
.label { font-size: 12px; font-weight: 500; color: var(--text2); letter-spacing: 0.04em; margin-bottom: 6px; text-transform: uppercase; }
.section-title { font-size: 18px; font-weight: 600; color: var(--text); }
.divider { height: 0.5px; background: var(--border); margin: 12px 0; }
.progress-track { height: 8px; background: var(--surface2); border-radius: 999px; overflow: hidden; }
.progress-fill { height: 100%; border-radius: 999px; transition: width 0.5s ease; }
.tab-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(12px);
  border-top: 0.5px solid var(--border);
  display: flex;
  z-index: 100;
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.tab-btn {
  flex: 1; display: flex; flex-direction: column; align-items: center;
  padding: 10px 4px 6px;
  background: none; border: none; cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  font-size: 10px; font-weight: 500;
  color: var(--text3);
  transition: color 0.15s;
  -webkit-tap-highlight-color: transparent;
  gap: 3px;
}
.tab-btn.active { color: var(--accent); }
.tab-icon { font-size: 20px; line-height: 1; }
.toast {
  position: fixed; top: 16px; left: 50%; transform: translateX(-50%);
  background: #1a1a1a; color: #fff;
  padding: 10px 18px; border-radius: 999px;
  font-size: 13px; font-weight: 500;
  z-index: 9999; white-space: nowrap;
  animation: toastAnim 2.8s forwards;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}
@keyframes toastAnim {
  0% { opacity:0; transform:translateX(-50%) translateY(-8px); }
  12% { opacity:1; transform:translateX(-50%) translateY(0); }
  75% { opacity:1; }
  100% { opacity:0; transform:translateX(-50%) translateY(-4px); }
}
.ring-wrap { position: relative; display: inline-flex; align-items: center; justify-content: center; }
.ring-wrap svg { transform: rotate(-90deg); }
.streak-fire { font-size: 28px; line-height: 1; }
.diff-badge { border-radius: 6px; padding: 2px 8px; font-size: 10px; font-weight: 600; letter-spacing: 0.04em; }
.diff-easy { background: #EAF3DE; color: #3B6D11; }
.diff-medium { background: #FAEEDA; color: #854F0B; }
.diff-hard { background: #FCEBEB; color: #A32D2D; }
.diff-legendary { background: #EEEDFE; color: #3C3489; }
.meal-row {
  display: flex; justify-content: space-between; align-items: center;
  padding: 10px 0;
  border-bottom: 0.5px solid var(--border);
}
.meal-row:last-child { border-bottom: none; }
.food-search-item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 10px 14px;
  border-bottom: 0.5px solid var(--border);
  cursor: pointer;
  transition: background 0.1s;
}
.food-search-item:hover { background: var(--surface2); }
.food-search-item:active { background: var(--surface2); }
.nutri-pill { font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 4px; }
.nutri-A { background: #EAF3DE; color: #27500A; }
.nutri-B { background: #E6F1FB; color: #0C447C; }
.nutri-C { background: #FAEEDA; color: #633806; }
.nutri-D { background: #FAECE7; color: #712B13; }
.nutri-E { background: #FCEBEB; color: #791F1F; }
.pai-arc { transition: stroke-dashoffset 0.8s ease; }
.quest-card {
  background: var(--surface);
  border-radius: var(--radius);
  border: 0.5px solid var(--border);
  padding: 16px;
  margin-bottom: 12px;
}
.quest-card.done { background: var(--accent-light); border-color: rgba(45,106,79,0.2); }
.scratch-btn {
  width: 100%; padding: 16px;
  background: var(--surface2);
  border: 1.5px dashed var(--border2);
  border-radius: var(--radius);
  cursor: pointer;
  font-size: 14px; color: var(--text2);
  font-family: 'DM Sans', sans-serif;
  transition: background 0.15s;
  -webkit-tap-highlight-color: transparent;
}
.scratch-btn:active { background: var(--border); }
.stat-mini { text-align: center; }
.stat-mini .val { font-size: 22px; font-weight: 600; color: var(--text); }
.stat-mini .lbl { font-size: 11px; color: var(--text2); margin-top: 2px; }
.shop-item { position: relative; }
.owned-overlay { position: absolute; inset: 0; border-radius: var(--radius); background: rgba(255,255,255,0.6); display: flex; align-items: center; justify-content: center; }
.scroll-content { padding: 16px 16px 90px; }
`;

const FOODS = [
  { id: 1, name: "Chicken Breast (100g)", cal: 165, protein: 31, carbs: 0, fat: 3.6, nutri: "A" },
  { id: 2, name: "Brown Rice (100g)", cal: 112, protein: 2.6, carbs: 23.5, fat: 0.9, nutri: "B" },
  { id: 3, name: "Broccoli (100g)", cal: 34, protein: 2.8, carbs: 6.6, fat: 0.4, nutri: "A" },
  { id: 4, name: "Egg (1 whole)", cal: 68, protein: 5.5, carbs: 0.6, fat: 4.8, nutri: "B" },
  { id: 5, name: "Banana (1 medium)", cal: 89, protein: 1.1, carbs: 23, fat: 0.3, nutri: "A" },
  { id: 6, name: "Oatmeal (100g dry)", cal: 379, protein: 13, carbs: 68, fat: 7, nutri: "A" },
  { id: 7, name: "Salmon (100g)", cal: 208, protein: 20, carbs: 0, fat: 13, nutri: "A" },
  { id: 8, name: "Greek Yogurt (100g)", cal: 59, protein: 10, carbs: 3.6, fat: 0.4, nutri: "B" },
  { id: 9, name: "Almonds (30g)", cal: 173, protein: 6.3, carbs: 6, fat: 15, nutri: "B" },
  { id: 10, name: "Sweet Potato (100g)", cal: 86, protein: 1.6, carbs: 20, fat: 0.1, nutri: "A" },
  { id: 11, name: "Cottage Cheese (100g)", cal: 98, protein: 11, carbs: 3.4, fat: 4.3, nutri: "B" },
  { id: 12, name: "Apple (1 medium)", cal: 95, protein: 0.5, carbs: 25, fat: 0.3, nutri: "A" },
  { id: 13, name: "Tuna in Water (100g)", cal: 86, protein: 19, carbs: 0, fat: 0.6, nutri: "A" },
  { id: 14, name: "White Rice (100g)", cal: 130, protein: 2.7, carbs: 28, fat: 0.3, nutri: "C" },
  { id: 15, name: "Pasta (100g dry)", cal: 371, protein: 13, carbs: 74, fat: 1.5, nutri: "C" },
  { id: 16, name: "Beef Steak (100g)", cal: 271, protein: 26, carbs: 0, fat: 17, nutri: "B" },
  { id: 17, name: "Avocado (100g)", cal: 160, protein: 2, carbs: 9, fat: 15, nutri: "A" },
  { id: 18, name: "Whole Milk (250ml)", cal: 149, protein: 8, carbs: 12, fat: 8, nutri: "B" },
  { id: 19, name: "Peanut Butter (30g)", cal: 190, protein: 8, carbs: 6, fat: 16, nutri: "C" },
  { id: 20, name: "Bread Whole Grain (1 slice)", cal: 80, protein: 4, carbs: 15, fat: 1, nutri: "B" },
  { id: 21, name: "Orange (1 medium)", cal: 62, protein: 1.2, carbs: 15, fat: 0.2, nutri: "A" },
  { id: 22, name: "Spinach (100g)", cal: 23, protein: 2.9, carbs: 3.6, fat: 0.4, nutri: "A" },
  { id: 23, name: "Walnuts (30g)", cal: 196, protein: 4.6, carbs: 4.1, fat: 19, nutri: "B" },
  { id: 24, name: "Quinoa (100g dry)", cal: 368, protein: 14, carbs: 64, fat: 6, nutri: "A" },
  { id: 25, name: "Lentils (100g cooked)", cal: 116, protein: 9, carbs: 20, fat: 0.4, nutri: "A" },
  { id: 26, name: "Dark Chocolate 70% (30g)", cal: 166, protein: 2, carbs: 13, fat: 12, nutri: "C" },
  { id: 27, name: "Pizza Slice", cal: 285, protein: 12, carbs: 36, fat: 10, nutri: "D" },
  { id: 28, name: "Burger (classic)", cal: 540, protein: 25, carbs: 40, fat: 28, nutri: "E" },
  { id: 29, name: "French Fries (100g)", cal: 312, protein: 3.4, carbs: 41, fat: 15, nutri: "E" },
  { id: 30, name: "Blueberries (100g)", cal: 57, protein: 0.7, carbs: 14, fat: 0.3, nutri: "A" },
  { id: 31, name: "Tofu (100g)", cal: 76, protein: 8, carbs: 1.9, fat: 4.8, nutri: "A" },
  { id: 32, name: "Beef Mince 20% (100g)", cal: 254, protein: 17, carbs: 0, fat: 20, nutri: "C" },
  { id: 33, name: "Chickpeas (100g cooked)", cal: 164, protein: 8.9, carbs: 27, fat: 2.6, nutri: "A" },
  { id: 34, name: "Corn (100g)", cal: 86, protein: 3.2, carbs: 19, fat: 1.2, nutri: "B" },
  { id: 35, name: "Protein Shake (1 scoop)", cal: 120, protein: 25, carbs: 3, fat: 1, nutri: "B" },
  { id: 36, name: "Coffee (black)", cal: 2, protein: 0.3, carbs: 0, fat: 0, nutri: "A" },
  { id: 37, name: "Hummus (100g)", cal: 166, protein: 7.9, carbs: 14.3, fat: 9.6, nutri: "B" },
  { id: 38, name: "Mozzarella (100g)", cal: 280, protein: 18, carbs: 2.2, fat: 22, nutri: "B" },
];

const MEALS = ["Breakfast", "2nd Breakfast", "Lunch", "Afternoon Snack", "Dinner", "Night Snack"];

const MEAL_ICONS = {
  "Breakfast": "🌅",
  "2nd Breakfast": "🥐",
  "Lunch": "☀️",
  "Afternoon Snack": "🍎",
  "Dinner": "🌙",
  "Night Snack": "🌙"
};

const DAILY_QUESTS = [
  { text: "Complete 100 push-ups", pts: 80, diff: "hard" },
  { text: "Run 5km", pts: 70, diff: "hard" },
  { text: "Do 100 squats", pts: 60, diff: "medium" },
  { text: "Cycle 20km", pts: 90, diff: "hard" },
  { text: "Plank for 5 minutes total", pts: 50, diff: "medium" },
  { text: "Walk 10,000 steps", pts: 40, diff: "medium" },
  { text: "Do 50 pull-ups", pts: 100, diff: "legendary" },
  { text: "Swim 1km", pts: 60, diff: "medium" },
  { text: "Do 200 jumping jacks", pts: 30, diff: "easy" },
  { text: "Hold a plank for 3 minutes", pts: 35, diff: "easy" },
  { text: "Do 30 burpees", pts: 55, diff: "medium" },
  { text: "Run 10km", pts: 120, diff: "legendary" },
  { text: "Do 50 dips", pts: 45, diff: "medium" },
  { text: "Complete a 20-min HIIT session", pts: 65, diff: "hard" },
  { text: "Do 100 sit-ups", pts: 45, diff: "easy" },
  { text: "Lift weights for 1 hour", pts: 55, diff: "medium" },
  { text: "Do yoga for 45 minutes", pts: 40, diff: "medium" },
  { text: "Run 3km in under 15 minutes", pts: 75, diff: "hard" },
  { text: "Do 200 calf raises", pts: 30, diff: "easy" },
  { text: "Complete a full-body stretch routine", pts: 25, diff: "easy" },
];

const SIDE_QUESTS = [
  { text: "Ask a girl for her Instagram", diff: "hard", pts: 100 },
  { text: "Pretend to be mute in a public place for 30 minutes", diff: "legendary", pts: 150 },
  { text: "Take a cold shower for 3 minutes", diff: "medium", pts: 60 },
  { text: "Talk to 3 strangers today", diff: "hard", pts: 90 },
  { text: "Wake up at 5 AM and exercise", diff: "hard", pts: 85 },
  { text: "Do your workout in the rain", diff: "medium", pts: 65 },
  { text: "Fast for 16 hours", diff: "medium", pts: 70 },
  { text: "Meditate for 20 minutes", diff: "easy", pts: 30 },
  { text: "Read 30 pages of a book", diff: "easy", pts: 25 },
  { text: "Cook a completely healthy meal from scratch", diff: "easy", pts: 40 },
  { text: "Do 50 push-ups in a public place", diff: "legendary", pts: 140 },
  { text: "Go to the gym twice in one day", diff: "legendary", pts: 160 },
  { text: "Sprint 400m as fast as possible", diff: "hard", pts: 80 },
  { text: "Hold an ice bath for 2 minutes", diff: "legendary", pts: 130 },
  { text: "Climb the highest point near you", diff: "hard", pts: 95 },
  { text: "Do 1000 steps before 7 AM", diff: "medium", pts: 55 },
  { text: "Do a 24-hour digital detox", diff: "medium", pts: 70 },
  { text: "Learn 5 new exercises and perform them", diff: "easy", pts: 35 },
  { text: "Drink only water for 24 hours", diff: "medium", pts: 50 },
  { text: "Sign up for a local 5k race", diff: "medium", pts: 60 },
  { text: "Compliment 5 random strangers", diff: "medium", pts: 45 },
  { text: "Go hiking for 3+ hours", diff: "hard", pts: 90 },
  { text: "Skip the elevator all day — take stairs", diff: "easy", pts: 20 },
  { text: "Ask someone you admire for life advice", diff: "hard", pts: 80 },
  { text: "Do a workout at 11 PM", diff: "medium", pts: 55 },
  { text: "Beat your personal record in any exercise", diff: "hard", pts: 100 },
  { text: "Walk to work/school instead of driving", diff: "easy", pts: 30 },
  { text: "Cook a healthy meal for someone else", diff: "easy", pts: 35 },
  { text: "Do 10 minutes of stretching before bed", diff: "easy", pts: 15 },
  { text: "Try a sport you've never done before", diff: "medium", pts: 60 },
  { text: "Do 50 push-ups every hour for 8 hours", diff: "legendary", pts: 200 },
  { text: "Run a mile under 8 minutes", diff: "hard", pts: 90 },
  { text: "Go to sleep before 10 PM", diff: "medium", pts: 40 },
  { text: "Do 100 jump rope skips without stopping", diff: "easy", pts: 30 },
  { text: "Find a gym buddy", diff: "medium", pts: 50 },
  { text: "Introduce yourself to 3 people at the gym", diff: "medium", pts: 50 },
  { text: "Beat someone at arm wrestling", diff: "medium", pts: 65 },
  { text: "Walk 15,000 steps in one day", diff: "hard", pts: 75 },
  { text: "Run barefoot on grass for 10 minutes", diff: "easy", pts: 25 },
  { text: "Eat 5 servings of vegetables in one day", diff: "easy", pts: 30 },
  { text: "Race someone and win", diff: "hard", pts: 95 },
  { text: "Bike to a place 10km away", diff: "medium", pts: 65 },
  { text: "Convince a friend to work out with you", diff: "medium", pts: 50 },
  { text: "Eat breakfast before 7 AM", diff: "easy", pts: 20 },
  { text: "Make eye contact and smile at 10 people", diff: "easy", pts: 20 },
  { text: "Take before/after progress photos", diff: "easy", pts: 25 },
  { text: "Do a 10-minute wall sit", diff: "hard", pts: 75 },
  { text: "Introduce yourself to the most fit person at your gym", diff: "hard", pts: 70 },
  { text: "Jump rope for 10 minutes straight", diff: "medium", pts: 60 },
  { text: "Do a sunrise workout", diff: "hard", pts: 70 },
  { text: "Play a team sport with your friends", diff: "easy", pts: 35 },
  { text: "Shadowbox for 15 minutes", diff: "easy", pts: 30 },
  { text: "Run up 10 flights of stairs", diff: "medium", pts: 55 },
  { text: "Avoid your phone for 4 hours", diff: "medium", pts: 45 },
  { text: "Swim 500 meters without stopping", diff: "medium", pts: 60 },
  { text: "Do 100 lunges", diff: "medium", pts: 50 },
  { text: "Hit the gym before 6 AM", diff: "hard", pts: 80 },
  { text: "Complete a full 5x5 strength routine", diff: "medium", pts: 65 },
  { text: "Finish a workout completely soaked in sweat", diff: "hard", pts: 75 },
  { text: "Track every single calorie today", diff: "easy", pts: 30 },
  { text: "Go to bed at the same time as yesterday", diff: "easy", pts: 15 },
  { text: "Write down your fitness goals for next month", diff: "easy", pts: 20 },
  { text: "Do a handstand for 30 seconds", diff: "hard", pts: 85 },
  { text: "Recruit 2 friends to join a fitness challenge", diff: "medium", pts: 60 },
  { text: "Meal prep for the entire week in one day", diff: "medium", pts: 65 },
  { text: "Go out dancing for 2+ hours", diff: "medium", pts: 55 },
  { text: "Eat under 2000 calories and feel satisfied", diff: "medium", pts: 50 },
  { text: "Run to a point 5km away and back", diff: "hard", pts: 95 },
  { text: "Do 100 kettlebell swings", diff: "hard", pts: 80 },
  { text: "Try rock climbing for the first time", diff: "medium", pts: 70 },
  { text: "Jump into cold water (lake, sea, cold pool)", diff: "legendary", pts: 120 },
  { text: "Start a conversation with a stranger in a cafe", diff: "medium", pts: 45 },
  { text: "Ask for a discount in a shop — out loud", diff: "medium", pts: 40 },
  { text: "Sing (or hum) in public, loud enough to be heard", diff: "hard", pts: 80 },
  { text: "Wear something bold/unusual you've never worn before", diff: "medium", pts: 50 },
  { text: "Laugh loudly in public without embarrassment", diff: "easy", pts: 25 },
  { text: "Start a conversation with the person next to you in a queue", diff: "medium", pts: 40 },
  { text: "Take a different route home than usual", diff: "easy", pts: 15 },
  { text: "Pay for a stranger's coffee", diff: "medium", pts: 45 },
  { text: "Do 20 push-ups in a cafe or restaurant", diff: "hard", pts: 90 },
  { text: "Go somewhere alone you've never been alone before", diff: "medium", pts: 50 },
  { text: "Compliment a stranger's style out loud", diff: "medium", pts: 40 },
  { text: "Eat lunch alone at a busy restaurant without your phone", diff: "medium", pts: 55 },
  { text: "Walk into a store, browse, and walk out without buying anything", diff: "easy", pts: 15 },
  { text: "Ask someone on the street for directions (even if you know the way)", diff: "easy", pts: 20 },
  { text: "Call instead of texting someone today", diff: "easy", pts: 20 },
  { text: "Spend 1 hour in complete silence and reflection", diff: "medium", pts: 45 },
  { text: "Eat a meal with no distractions — no phone, no TV", diff: "easy", pts: 25 },
  { text: "Do something spontaneous today with no planning", diff: "medium", pts: 50 },
  { text: "Watch the sunset or sunrise intentionally", diff: "easy", pts: 20 },
  { text: "Write a handwritten note to someone", diff: "easy", pts: 25 },
  { text: "Go for a walk with no destination in mind", diff: "easy", pts: 20 },
  { text: "Don't complain about anything for an entire day", diff: "hard", pts: 70 },
  { text: "Complete a task you've been avoiding for a week", diff: "medium", pts: 60 },
  { text: "Introduce yourself to your neighbor if you haven't already", diff: "medium", pts: 55 },
  { text: "Order something you've never tried before at a restaurant", diff: "easy", pts: 20 },
  { text: "Do 20 dragon flags", diff: "legendary", pts: 160 },
  { text: "Complete a Murph workout", diff: "legendary", pts: 220 },
  { text: "Do 5 muscle-ups", diff: "legendary", pts: 150 },
  { text: "Go on a 2-hour hike before noon", diff: "hard", pts: 85 },
  { text: "Swim in open water", diff: "hard", pts: 90 },
];

const SHOP_ITEMS = [
  { id: "avatar1", name: "Warrior", desc: "Classic warrior frame", cost: 500, cat: "avatar", icon: "⚔️" },
  { id: "avatar2", name: "Scholar", desc: "Wise scholar frame", cost: 500, cat: "avatar", icon: "📚" },
  { id: "avatar3", name: "Hunter", desc: "Stealthy hunter frame", cost: 500, cat: "avatar", icon: "🏹" },
  { id: "avatar4", name: "Titan", desc: "Unstoppable titan frame", cost: 800, cat: "avatar", icon: "🏋️" },
  { id: "badge1", name: "Iron Will", desc: "Complete 7 daily quests", cost: 300, cat: "badge", icon: "🛡️" },
  { id: "badge2", name: "Streak Master", desc: "Badge of dedication", cost: 400, cat: "badge", icon: "🔥" },
  { id: "badge3", name: "Nutrition Pro", desc: "Perfect nutrition tracking", cost: 350, cat: "badge", icon: "👑" },
  { id: "badge4", name: "Legendary", desc: "For the strongest", cost: 600, cat: "badge", icon: "💪" },
  { id: "perk1", name: "Double XP Boost", desc: "Double points for 24h", cost: 400, cat: "perk", icon: "⚡" },
  { id: "perk2", name: "Quest Reroll", desc: "Reroll your daily quest", cost: 250, cat: "perk", icon: "🎲" },
  { id: "perk3", name: "Cheat Meal Pass", desc: "One free cheat meal", cost: 200, cat: "perk", icon: "🍕" },
  { id: "title1", name: "Iron Body", desc: "Display title", cost: 300, cat: "title", icon: "📜" },
  { id: "title2", name: "Apex Predator", desc: "Display title", cost: 700, cat: "title", icon: "🦁" },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const todayStr = () => new Date().toISOString().split("T")[0];
const seededRng = (seed) => { let s = seed; return () => { s = (s * 1664525 + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff; }; };
const dayInt = () => parseInt(todayStr().replace(/-/g, ""));
const getDailyQuest = () => { const r = seededRng(dayInt()); return DAILY_QUESTS[Math.floor(r() * DAILY_QUESTS.length)]; };
const getDailySideQuests = () => {
  const r = seededRng(dayInt() * 17 + 3);
  const i1 = Math.floor(r() * SIDE_QUESTS.length);
  let i2 = Math.floor(r() * SIDE_QUESTS.length);
  if (i2 === i1) i2 = (i2 + 1) % SIDE_QUESTS.length;
  let i3 = Math.floor(r() * SIDE_QUESTS.length);
  while (i3 === i1 || i3 === i2) i3 = (i3 + 1) % SIDE_QUESTS.length;
  return [SIDE_QUESTS[i1], SIDE_QUESTS[i2], SIDE_QUESTS[i3]];
};
const getShopItems = () => {
  const r = seededRng(dayInt());
  return [...SHOP_ITEMS].sort(() => r() - 0.5).slice(0, 6);
};
const calcBMR = (w, h, a, g) => g === "male" ? 88.36 + 13.4*w + 4.8*h - 5.7*a : 447.6 + 9.2*w + 3.1*h - 4.3*a;
const calcTDEE = (bmr, act) => Math.round(bmr * ({sedentary:1.2,light:1.375,moderate:1.55,active:1.725,very_active:1.9}[act]||1.2));
const calcTarget = (tdee, goal) => goal==="lose" ? tdee-500 : goal==="gain" ? tdee+300 : tdee;

// Storage helpers
const STORAGE_KEY = "fitquest_v2";
const load = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; } };
const save = (data) => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {} };

const getUsers = () => load().users || {};
const saveUsers = (users) => { const d = load(); d.users = users; save(d); };
const getSession = () => load().session || null;
const saveSession = (username) => { const d = load(); d.session = username; save(d); };
const clearSession = () => { const d = load(); delete d.session; save(d); };

const initUser = (username, password) => ({
  username, password,
  points: 0,
  inventory: [],
  equippedAvatar: null,
  equippedBadge: null,
  equippedTitle: null,
  profile: null,
  calorieLog: {},
  dailyQuestLog: {},
  sideQuestLog: {},
  streakData: { current: 0, best: 0, lastActive: null },
  createdAt: Date.now(),
});

const updateStreak = (user) => {
  const t = todayStr();
  const yesterday = new Date(); yesterday.setDate(yesterday.getDate()-1);
  const yStr = yesterday.toISOString().split("T")[0];
  const sd = user.streakData || { current: 0, best: 0, lastActive: null };
  if (sd.lastActive === t) return user;
  const newCurrent = sd.lastActive === yStr ? sd.current + 1 : 1;
  return { ...user, streakData: { current: newCurrent, best: Math.max(newCurrent, sd.best), lastActive: t } };
};

const calcPAI = (user) => {
  const last7 = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate()-i);
    const ds = d.toISOString().split("T")[0];
    let pts = 0;
    if (user.dailyQuestLog?.[ds]?.completed) pts += 40;
    const sq = user.sideQuestLog?.[ds] || {};
    pts += Object.values(sq).filter(Boolean).length * 25;
    const cl = user.calorieLog?.[ds];
    if (cl && Object.values(cl).filter(Array.isArray).flat().length > 0) pts += 15;
    last7.push(Math.min(pts, 100));
  }
  return Math.min(Math.round(last7.reduce((a,b)=>a+b,0)/7), 100);
};

const calcHealthScore = (user) => {
  const t = todayStr();
  let score = 0;
  const dq = user.dailyQuestLog?.[t];
  if (dq?.completed) score += 30;
  const sq = user.sideQuestLog?.[t] || {};
  score += Math.min(Object.values(sq).filter(Boolean).length * 15, 30);
  const cl = user.calorieLog?.[t] || {};
  const items = Object.values(cl).filter(Array.isArray).flat();
  if (items.length > 0) score += 20;
  const target = user.profile ? calcTarget(calcTDEE(calcBMR(user.profile.weight, user.profile.height, user.profile.age, user.profile.gender), user.profile.activity), user.profile.goal) : 2000;
  const totalCal = items.reduce((s,i)=>s+i.cal,0);
  if (totalCal > 0 && Math.abs(totalCal-target) <= 150) score += 20;
  const { current=0 } = user.streakData || {};
  if (current >= 3) score += 10;
  if (current >= 7) score += 10;
  return Math.min(score, 100);
};

// ─── TOAST ────────────────────────────────────────────────────────────────────
const Toast = ({ msg, onDone }) => {
  useEffect(() => { const t = setTimeout(onDone, 2900); return () => clearTimeout(t); }, []);
  return <div className="toast">{msg}</div>;
};

// ─── PAI RING ─────────────────────────────────────────────────────────────────
const PaiRing = ({ value, size=80, color="#2D6A4F", label="PAI", sublabel="" }) => {
  const r = (size-12)/2; const circ = 2*Math.PI*r;
  const pct = Math.max(0,Math.min(value,100));
  const offset = circ - (pct/100)*circ;
  return (
    <div className="ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--surface2)" strokeWidth={8} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset} className="pai-arc" />
      </svg>
      <div style={{ position:"absolute", textAlign:"center" }}>
        <div style={{ fontSize: size*0.22, fontWeight:600, color:"var(--text)", lineHeight:1 }}>{value}</div>
        <div style={{ fontSize: size*0.13, color:"var(--text2)", fontWeight:500 }}>{label}</div>
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("loading");
  const [tab, setTab] = useState("home");
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const session = getSession();
    if (session) {
      const users = getUsers();
      if (users[session]) {
        const updated = updateStreak(users[session]);
        users[session] = updated;
        saveUsers(users);
        setUser(updated);
        setScreen("main");
        return;
      }
    }
    setScreen("auth");
  }, []);

  const showToast = (msg) => { setToast(null); setTimeout(() => setToast(msg), 10); };

  const updateUser = useCallback((updater) => {
    setUser(prev => {
      const next = typeof updater === "function" ? updater(prev) : { ...prev, ...updater };
      const users = getUsers(); users[next.username] = next; saveUsers(users);
      return next;
    });
  }, []);

  const addPoints = (pts, reason) => {
    updateUser(u => ({ ...u, points: u.points + pts }));
    showToast(`+${pts} pts — ${reason}`);
  };

  const login = (username, pass) => {
    const users = getUsers();
    if (!users[username]) {
      const newU = initUser(username, pass);
      users[username] = newU;
      saveUsers(users);
      saveSession(username);
      setUser(newU);
      setScreen("main");
      return { ok: true };
    }
    if (users[username].password !== pass) return { ok: false, err: "Wrong password." };
    const updated = updateStreak(users[username]);
    users[username] = updated;
    saveUsers(users);
    saveSession(username);
    setUser(updated);
    setScreen("main");
    return { ok: true };
  };

  const logout = () => { clearSession(); setUser(null); setScreen("auth"); setTab("home"); };

  if (screen === "loading") return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:"var(--bg)" }}>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:40, marginBottom:8 }}>🏋️</div>
        <div style={{ fontSize:16, fontWeight:600, color:"var(--text)" }}>FitQuest</div>
      </div>
    </div>
  );
  if (screen === "auth") return (
    <>
      <style>{FONTS+STYLES}</style>
      <AuthScreen login={login} />
    </>
  );

  const tabs = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "calories", icon: "🍽️", label: "Meals" },
    { id: "quests", icon: "⚔️", label: "Quests" },
    { id: "score", icon: "🏆", label: "Profile" },
    { id: "shop", icon: "🛒", label: "Shop" },
  ];

  return (
    <>
      <style>{FONTS+STYLES}</style>
      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
      <div style={{ minHeight:"100vh", background:"var(--bg)", maxWidth:480, margin:"0 auto" }}>
        {tab === "home" && <HomeTab user={user} setTab={setTab} addPoints={addPoints} updateUser={updateUser} />}
        {tab === "calories" && <CaloriesTab user={user} updateUser={updateUser} addPoints={addPoints} />}
        {tab === "quests" && <QuestsTab user={user} updateUser={updateUser} addPoints={addPoints} />}
        {tab === "score" && <ScoreTab user={user} logout={logout} />}
        {tab === "shop" && <ShopTab user={user} updateUser={updateUser} showToast={showToast} />}
        <div className="tab-bar">
          {tabs.map(t => (
            <button key={t.id} className={`tab-btn ${tab===t.id?"active":""}`} onClick={() => setTab(t.id)}>
              <span className="tab-icon">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────
function AuthScreen({ login }) {
  const [mode, setMode] = useState("login");
  const [u, setU] = useState(""); const [p, setP] = useState(""); const [p2, setP2] = useState("");
  const [err, setErr] = useState("");
  const submit = () => {
    setErr("");
    if (!u.trim() || !p.trim()) { setErr("All fields are required."); return; }
    if (mode === "register" && p !== p2) { setErr("Passwords don't match."); return; }
    if (mode === "register" && p.length < 4) { setErr("Password must be at least 4 characters."); return; }
    const res = login(u.trim(), p);
    if (!res.ok) setErr(res.err);
  };
  return (
    <div style={{ minHeight:"100vh", background:"var(--bg)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"20px 20px 40px" }}>
      <div style={{ marginBottom:32, textAlign:"center" }}>
        <div style={{ fontSize:56, marginBottom:8 }}>🏋️</div>
        <div style={{ fontSize:28, fontWeight:700, color:"var(--text)", letterSpacing:"-0.5px" }}>FitQuest</div>
        <div style={{ fontSize:14, color:"var(--text2)", marginTop:4 }}>Your daily fitness challenge</div>
      </div>
      <div className="card" style={{ width:"100%", maxWidth:380 }}>
        <div style={{ fontSize:18, fontWeight:600, marginBottom:20 }}>{mode==="login" ? "Welcome back 👋" : "Create account 🚀"}</div>
        <div style={{ marginBottom:14 }}>
          <div className="label">Username</div>
          <input className="input" value={u} onChange={e=>setU(e.target.value)} placeholder="Your username" autoCapitalize="none" />
        </div>
        <div style={{ marginBottom:14 }}>
          <div className="label">Password</div>
          <input className="input" type="password" value={p} onChange={e=>setP(e.target.value)} placeholder="Password" onKeyDown={e=>e.key==="Enter"&&submit()} />
        </div>
        {mode==="register" && (
          <div style={{ marginBottom:14 }}>
            <div className="label">Confirm Password</div>
            <input className="input" type="password" value={p2} onChange={e=>setP2(e.target.value)} placeholder="Repeat password" onKeyDown={e=>e.key==="Enter"&&submit()} />
          </div>
        )}
        {err && <div style={{ fontSize:13, color:"var(--red)", marginBottom:12, padding:"8px 12px", background:"var(--red-light)", borderRadius:8 }}>{err}</div>}
        <button className="btn btn-primary btn-full" onClick={submit} style={{ marginBottom:12 }}>
          {mode==="login" ? "Log in" : "Create account"}
        </button>
        <div className="divider" />
        <div style={{ textAlign:"center", fontSize:14, color:"var(--text2)" }}>
          {mode==="login" ? "New here? " : "Already have an account? "}
          <span style={{ color:"var(--accent)", fontWeight:500, cursor:"pointer" }} onClick={() => { setMode(m=>m==="login"?"register":"login"); setErr(""); }}>
            {mode==="login" ? "Register" : "Sign in"}
          </span>
        </div>
      </div>
      <div style={{ marginTop:16, fontSize:12, color:"var(--text3)", textAlign:"center" }}>Data saved locally in your browser</div>
    </div>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function HomeTab({ user, setTab, addPoints, updateUser }) {
  const pai = calcPAI(user);
  const health = calcHealthScore(user);
  const { current=0, best=0 } = user.streakData || {};
  const quest = getDailyQuest();
  const dqDone = !!(user.dailyQuestLog?.[todayStr()]?.completed);
  const sq = user.sideQuestLog?.[todayStr()] || {};
  const sqDone = Object.values(sq).filter(Boolean).length;
  const level = Math.floor(user.points/500)+1;
  const ptsInLevel = user.points%500;
  const ranks = [{min:0,name:"Beginner"},{min:500,name:"Initiate"},{min:1500,name:"Warrior"},{min:3000,name:"Knight"},{min:6000,name:"Champion"},{min:10000,name:"Legend"}];
  const rank = [...ranks].reverse().find(r=>user.points>=r.min)||ranks[0];

  const healthColor = health>=70?"var(--accent)":health>=40?"var(--yellow)":"var(--red)";
  const paiColor = pai>=70?"var(--accent)":pai>=40?"var(--yellow)":"var(--red)";

  return (
    <div className="scroll-content">
      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20, paddingTop:8 }}>
        <div>
          <div style={{ fontSize:22, fontWeight:700, color:"var(--text)", letterSpacing:"-0.3px" }}>Hey, {user.username} 👋</div>
          <div style={{ fontSize:13, color:"var(--text2)", marginTop:2 }}>{rank.name} · Level {level}</div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:6, background:"var(--yellow-light)", borderRadius:999, padding:"6px 12px" }}>
          <span style={{ fontSize:18 }}>🔥</span>
          <span style={{ fontWeight:700, fontSize:16, color:"var(--yellow)" }}>{current}</span>
          <span style={{ fontSize:12, color:"var(--yellow)", fontWeight:500 }}>streak</span>
        </div>
      </div>

      {/* Scores row */}
      <div className="card" style={{ marginBottom:16 }}>
        <div style={{ display:"flex", justifyContent:"space-around", alignItems:"center" }}>
          <PaiRing value={health} color={healthColor} label="Health" size={84} />
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:13, color:"var(--text2)", fontWeight:500, marginBottom:4 }}>Points</div>
            <div style={{ fontSize:28, fontWeight:700, color:"var(--text)", letterSpacing:"-1px" }}>{user.points}</div>
            <div style={{ fontSize:11, color:"var(--text2)" }}>total XP</div>
          </div>
          <PaiRing value={pai} color={paiColor} label="PAI" size={84} />
        </div>
        <div className="divider" />
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
            <span style={{ fontSize:12, color:"var(--text2)", fontWeight:500 }}>Level {level} progress</span>
            <span style={{ fontSize:12, color:"var(--text2)" }}>{ptsInLevel}/500</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width:`${(ptsInLevel/500)*100}%`, background:"var(--accent)" }} />
          </div>
        </div>
      </div>

      {/* Today's activity */}
      <div style={{ fontSize:15, fontWeight:600, marginBottom:10, color:"var(--text)" }}>Today's Progress</div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
        <div className="card" style={{ cursor:"pointer" }} onClick={()=>setTab("quests")}>
          <div style={{ fontSize:24, marginBottom:6 }}>{dqDone?"✅":"⚔️"}</div>
          <div style={{ fontSize:13, fontWeight:600, color:"var(--text)" }}>Daily Quest</div>
          <div style={{ fontSize:12, color:dqDone?"var(--accent)":"var(--text2)" }}>{dqDone?"Completed!":"Tap to start"}</div>
        </div>
        <div className="card" style={{ cursor:"pointer" }} onClick={()=>setTab("quests")}>
          <div style={{ fontSize:24, marginBottom:6 }}>{sqDone===3?"🌟":sqDone>0?"🗺️":"🗺️"}</div>
          <div style={{ fontSize:13, fontWeight:600, color:"var(--text)" }}>Side Quests</div>
          <div style={{ fontSize:12, color:sqDone>0?"var(--accent)":"var(--text2)" }}>{sqDone}/3 done</div>
        </div>
      </div>

      {/* Streak info */}
      <div className="card" style={{ marginBottom:16 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <div style={{ fontWeight:600, fontSize:15 }}>Daily Streak 🔥</div>
            <div style={{ fontSize:13, color:"var(--text2)", marginTop:2 }}>Keep showing up every day</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:28, fontWeight:700, color:"var(--yellow)" }}>{current}</div>
            <div style={{ fontSize:11, color:"var(--text2)" }}>best: {best}</div>
          </div>
        </div>
        <div className="divider" />
        <div style={{ display:"flex", gap:6 }}>
          {[6,5,4,3,2,1,0].map(daysAgo => {
            const d = new Date(); d.setDate(d.getDate()-daysAgo);
            const ds = d.toISOString().split("T")[0];
            const active = !!(user.dailyQuestLog?.[ds]?.completed || (user.sideQuestLog?.[ds] && Object.values(user.sideQuestLog[ds]).some(Boolean)));
            const isToday = daysAgo === 0;
            const dayName = d.toLocaleDateString("en", {weekday:"short"}).slice(0,1);
            return (
              <div key={daysAgo} style={{ flex:1, textAlign:"center" }}>
                <div style={{ width:32, height:32, borderRadius:8, background:active?"var(--accent)":isToday?"var(--accent-light)":"var(--surface2)", margin:"0 auto 4px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, border:isToday?"2px solid var(--accent)":"none" }}>
                  {active?"🔥":"·"}
                </div>
                <div style={{ fontSize:10, color:"var(--text2)" }}>{dayName}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* PAI explanation */}
      <div className="card" style={{ marginBottom:8, background:"var(--accent-light)", border:"0.5px solid rgba(45,106,79,0.15)" }}>
        <div style={{ fontWeight:600, fontSize:14, color:"var(--accent)", marginBottom:4 }}>What is PAI & Health Score?</div>
        <div style={{ fontSize:13, color:"var(--text)", lineHeight:1.6 }}>
          <b>PAI</b> (Personal Activity Index) measures your 7-day activity level. Stay above 70 to maintain good fitness.<br/>
          <b>Health Score</b> reflects today's performance — quests done, meals tracked, streak active.
        </div>
      </div>
    </div>
  );
}

// ─── CALORIES ────────────────────────────────────────────────────────────────
function CaloriesTab({ user, updateUser, addPoints }) {
  const [phase, setPhase] = useState(user.profile ? "tracker" : "setup");
  const [form, setForm] = useState({ weight:"", height:"", age:"", gender:"male", activity:"moderate", goal:"maintain" });
  const [activeMeal, setActiveMeal] = useState("Breakfast");
  const [search, setSearch] = useState("");
  const [todayLog, setTodayLog] = useState(() => user.calorieLog?.[todayStr()] || {});
  const [ptsGiven, setPtsGiven] = useState(() => !!(user.calorieLog?.[todayStr()]?.pointsGiven));
  const searchRef = useRef(null);

  const profile = user.profile;
  const target = profile ? calcTarget(calcTDEE(calcBMR(profile.weight,profile.height,profile.age,profile.gender),profile.activity),profile.goal) : 2000;
  const allItems = Object.values(todayLog).filter(Array.isArray).flat();
  const totalCal = allItems.reduce((s,i)=>s+i.cal,0);
  const totalProt = allItems.reduce((s,i)=>s+i.protein,0);
  const totalCarbs = allItems.reduce((s,i)=>s+i.carbs,0);
  const totalFat = allItems.reduce((s,i)=>s+i.fat,0);
  const pct = Math.min((totalCal/target)*100,100);

  const saveLog = (log) => {
    setTodayLog(log);
    updateUser(u => ({ ...u, calorieLog: { ...(u.calorieLog||{}), [todayStr()]: log } }));
  };

  const addFood = (food) => {
    const log = { ...todayLog };
    if (!Array.isArray(log[activeMeal])) log[activeMeal] = [];
    log[activeMeal] = [...log[activeMeal], food];
    saveLog(log);
    setSearch("");
    if (!ptsGiven) {
      const cals = Object.values({...log}).filter(Array.isArray).flat().reduce((s,i)=>s+i.cal,0);
      if (Math.abs(cals-target)<=100) {
        addPoints(50,"Calorie goal achieved!");
        setPtsGiven(true);
        saveLog({...log, pointsGiven:true});
      }
    }
  };

  const removeFood = (meal, idx) => {
    const log = { ...todayLog, [meal]: (todayLog[meal]||[]).filter((_,i)=>i!==idx) };
    saveLog(log);
  };

  const filtered = search.length > 1 ? FOODS.filter(f=>f.name.toLowerCase().includes(search.toLowerCase())).slice(0,8) : [];
  const diff = Math.round(totalCal - target);
  const diffColor = diff > 100 ? "var(--red)" : diff < -100 ? "var(--blue)" : "var(--accent)";

  if (phase === "setup") return (
    <div className="scroll-content">
      <div style={{ fontSize:22, fontWeight:700, marginBottom:4, paddingTop:8 }}>Your Stats ⚗️</div>
      <div style={{ fontSize:14, color:"var(--text2)", marginBottom:20 }}>Set parameters to calculate your daily calorie needs</div>
      <div className="card">
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
          {[["Weight (kg)","weight","number"],["Height (cm)","height","number"],["Age","age","number"]].map(([l,k,t])=>(
            <div key={k}>
              <div className="label">{l}</div>
              <input className="input" type={t} value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} inputMode="numeric" />
            </div>
          ))}
          <div>
            <div className="label">Gender</div>
            <select className="input" value={form.gender} onChange={e=>setForm(f=>({...f,gender:e.target.value}))}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div style={{ gridColumn:"1/-1" }}>
            <div className="label">Activity Level</div>
            <select className="input" value={form.activity} onChange={e=>setForm(f=>({...f,activity:e.target.value}))}>
              <option value="sedentary">Sedentary (desk job)</option>
              <option value="light">Light (1-3x/week)</option>
              <option value="moderate">Moderate (3-5x/week)</option>
              <option value="active">Active (6-7x/week)</option>
              <option value="very_active">Very Active (2x/day)</option>
            </select>
          </div>
          <div style={{ gridColumn:"1/-1" }}>
            <div className="label">Goal</div>
            <select className="input" value={form.goal} onChange={e=>setForm(f=>({...f,goal:e.target.value}))}>
              <option value="lose">⬇ Lose weight (−500 kcal/day)</option>
              <option value="maintain">= Maintain weight</option>
              <option value="gain">⬆ Gain weight (+300 kcal/day)</option>
            </select>
          </div>
        </div>
        <button className="btn btn-primary btn-full" onClick={()=>{
          if (!form.weight||!form.height||!form.age) return;
          updateUser(u=>({...u,profile:{...form,weight:+form.weight,height:+form.height,age:+form.age}}));
          setPhase("tracker");
        }}>Calculate & Start Tracking</button>
      </div>
    </div>
  );

  return (
    <div className="scroll-content">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16, paddingTop:8 }}>
        <div style={{ fontSize:22, fontWeight:700 }}>Meals Today 🍽️</div>
        <button className="btn btn-secondary" style={{ padding:"8px 14px", fontSize:13 }} onClick={()=>setPhase("setup")}>Edit stats</button>
      </div>

      {/* Calorie card */}
      <div className="card" style={{ marginBottom:16 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
          <div>
            <div style={{ fontSize:32, fontWeight:700, letterSpacing:"-1px", color:"var(--text)" }}>{Math.round(totalCal)}</div>
            <div style={{ fontSize:13, color:"var(--text2)" }}>of {target} kcal</div>
          </div>
          <div style={{ textAlign:"right" }}>
            {Math.abs(diff) > 10 && <div style={{ fontSize:14, fontWeight:600, color:diffColor }}>{diff>0?"+":""}{diff} kcal</div>}
            {Math.abs(diff) <= 100 && totalCal > 0 && <div style={{ fontSize:12, color:"var(--accent)", fontWeight:600 }}>✓ Goal met!</div>}
          </div>
        </div>
        <div className="progress-track" style={{ marginBottom:12 }}>
          <div className="progress-fill" style={{ width:`${pct}%`, background:pct>105?"var(--red)":"var(--accent)" }} />
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:8 }}>
          {[["Protein",Math.round(totalProt)+"g","var(--blue)"],["Carbs",Math.round(totalCarbs)+"g","var(--accent2)"],["Fat",Math.round(totalFat)+"g","var(--yellow)"],["Left",Math.max(0,target-Math.round(totalCal))+"","var(--accent)"]].map(([l,v,c])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:14, fontWeight:600, color:c }}>{v}</div>
              <div style={{ fontSize:10, color:"var(--text2)" }}>{l}</div>
            </div>
          ))}
        </div>
        {ptsGiven && <div style={{ marginTop:10, padding:"8px 12px", background:"var(--accent-light)", borderRadius:8, fontSize:12, color:"var(--accent)", fontWeight:500 }}>⚡ +50 pts — Calorie goal achieved!</div>}
      </div>

      {/* Meal selector */}
      <div style={{ display:"flex", gap:6, marginBottom:12, overflowX:"auto", paddingBottom:4 }}>
        {MEALS.map(m=>(
          <button key={m} onClick={()=>setActiveMeal(m)} className="btn" style={{
            padding:"6px 12px", fontSize:12, whiteSpace:"nowrap",
            background:activeMeal===m?"var(--accent)":"var(--surface2)",
            color:activeMeal===m?"#fff":"var(--text2)",
            borderRadius:999
          }}>{MEAL_ICONS[m]} {m}</button>
        ))}
      </div>

      {/* Search */}
      <div className="card" style={{ marginBottom:16 }}>
        <div style={{ fontSize:14, fontWeight:600, marginBottom:8, color:"var(--text)" }}>Add to {activeMeal}</div>
        <input className="input" ref={searchRef} value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search food..." style={{ marginBottom: filtered.length > 0 ? 0 : undefined }} />
        {filtered.length > 0 && (
          <div style={{ marginTop:8, border:"0.5px solid var(--border)", borderRadius:10, overflow:"hidden" }}>
            {filtered.map(f=>(
              <div key={f.id} className="food-search-item" onClick={()=>addFood(f)}>
                <div>
                  <div style={{ fontSize:14, fontWeight:500 }}>{f.name}</div>
                  <div style={{ fontSize:11, color:"var(--text2)" }}>P:{f.protein}g · C:{f.carbs}g · F:{f.fat}g</div>
                </div>
                <div style={{ textAlign:"right", display:"flex", flexDirection:"column", alignItems:"flex-end", gap:3 }}>
                  <div style={{ fontSize:14, fontWeight:600, color:"var(--accent)" }}>{f.cal}</div>
                  <span className={`nutri-pill nutri-${f.nutri}`}>{f.nutri}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Meals display - all meals stacked */}
      {MEALS.map(meal=>{
        const items = todayLog[meal]||[];
        if (items.length===0) return null;
        const mealCal = items.reduce((s,i)=>s+i.cal,0);
        return (
          <div key={meal} className="card" style={{ marginBottom:12 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
              <div style={{ fontWeight:600, fontSize:15 }}>{MEAL_ICONS[meal]} {meal}</div>
              <div style={{ fontSize:13, fontWeight:600, color:"var(--accent)" }}>{Math.round(mealCal)} kcal</div>
            </div>
            {items.map((item,i)=>(
              <div key={i} className="meal-row">
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13 }}>{item.name}</div>
                  <div style={{ fontSize:11, color:"var(--text2)" }}>{item.cal} kcal · P:{item.protein}g</div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span className={`nutri-pill nutri-${item.nutri}`}>{item.nutri}</span>
                  <button onClick={()=>removeFood(meal,i)} style={{ background:"none",border:"none",cursor:"pointer",color:"var(--text3)",fontSize:18,padding:"0 4px",lineHeight:1 }}>×</button>
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

// ─── QUESTS ───────────────────────────────────────────────────────────────────
function QuestsTab({ user, updateUser, addPoints }) {
  const [subtab, setSubtab] = useState("daily");
  const quest = getDailyQuest();
  const sideQuests = getDailySideQuests();
  const t = todayStr();
  const dqLog = user.dailyQuestLog?.[t] || {};
  const sqLog = user.sideQuestLog?.[t] || {};
  const [scratched, setScratched] = useState(dqLog.scratched||false);
  const [dqDone, setDqDone] = useState(dqLog.completed||false);
  const [sqDone, setSqDone] = useState(sqLog);

  const scratch = () => {
    setScratched(true);
    updateUser(u=>({...u, dailyQuestLog:{...(u.dailyQuestLog||{}), [t]:{...(u.dailyQuestLog?.[t]||{}),scratched:true}}}));
  };
  const completeDQ = () => {
    if (dqDone) return;
    setDqDone(true);
    addPoints(quest.pts, `Daily Quest: ${quest.text}`);
    updateUser(u=>({...u, dailyQuestLog:{...(u.dailyQuestLog||{}), [t]:{scratched:true,completed:true}}}));
  };
  const completeSQ = (i) => {
    if (sqDone[i]) return;
    const q = sideQuests[i];
    const newDone = {...sqDone,[i]:true};
    setSqDone(newDone);
    addPoints(q.pts, `Side Quest: ${q.text}`);
    updateUser(u=>({...u, sideQuestLog:{...(u.sideQuestLog||{}), [t]:newDone}}));
  };

  const diffColors = {easy:"var(--accent)",medium:"var(--yellow)",hard:"var(--red)",legendary:"var(--purple)"};

  return (
    <div className="scroll-content">
      <div style={{ fontSize:22, fontWeight:700, marginBottom:16, paddingTop:8 }}>Quests ⚔️</div>
      <div style={{ display:"flex", gap:8, marginBottom:20, background:"var(--surface2)", borderRadius:12, padding:4 }}>
        {[["daily","Daily Quest"],["side","Side Quests"]].map(([id,label])=>(
          <button key={id} onClick={()=>setSubtab(id)} style={{
            flex:1, padding:"8px", borderRadius:9, border:"none", fontFamily:"DM Sans",
            fontSize:13, fontWeight:500, cursor:"pointer",
            background:subtab===id?"var(--surface)":"transparent",
            color:subtab===id?"var(--text)":"var(--text2)",
            boxShadow:subtab===id?"var(--shadow)":"none",
          }}>{label}</button>
        ))}
      </div>

      {subtab==="daily" && (
        <>
          {!scratched ? (
            <button className="scratch-btn" onClick={scratch}>
              <div style={{ fontSize:36, marginBottom:8 }}>🎴</div>
              <div style={{ fontWeight:600, fontSize:15, color:"var(--text)", marginBottom:4 }}>Tap to reveal today's quest</div>
              <div style={{ fontSize:13, color:"var(--text2)" }}>A new challenge awaits</div>
            </button>
          ) : (
            <div className={`quest-card ${dqDone?"done":""}`} style={{ marginBottom:0 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                <span className={`diff-badge diff-${quest.diff}`}>{quest.diff.toUpperCase()}</span>
                <span style={{ fontWeight:700, fontSize:16, color:diffColors[quest.diff] }}>+{quest.pts} pts</span>
              </div>
              <div style={{ fontSize:18, fontWeight:600, color:"var(--text)", lineHeight:1.4, marginBottom:16 }}>{quest.text}</div>
              {!dqDone ? (
                <button className="btn btn-success btn-full" onClick={completeDQ}>Mark as complete ✓</button>
              ) : (
                <div style={{ display:"flex", alignItems:"center", gap:8, color:"var(--accent)", fontWeight:600 }}>
                  <span style={{ fontSize:20 }}>✅</span> Quest completed! +{quest.pts} pts
                </div>
              )}
            </div>
          )}

          <div className="card" style={{ marginTop:16 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:12 }}>Quest History</div>
            {Object.entries(user.dailyQuestLog||{}).slice(-7).reverse().map(([d,v])=>(
              <div key={d} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:"0.5px solid var(--border)" }}>
                <span style={{ fontSize:13, color:"var(--text2)" }}>{d}</span>
                <span style={{ fontSize:13, fontWeight:500, color:v.completed?"var(--accent)":"var(--text3)" }}>{v.completed?"✓ Done":"—"}</span>
              </div>
            ))}
            {Object.keys(user.dailyQuestLog||{}).length===0 && <div style={{ fontSize:13, color:"var(--text3)" }}>No history yet</div>}
          </div>
        </>
      )}

      {subtab==="side" && (
        <>
          <div style={{ fontSize:13, color:"var(--text2)", marginBottom:16 }}>3 new challenges every day. Push your limits beyond the gym.</div>
          {sideQuests.map((q,i)=>(
            <div key={i} className={`quest-card ${sqDone[i]?"done":""}`}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                <span className={`diff-badge diff-${q.diff}`}>{q.diff.toUpperCase()}</span>
                <span style={{ fontWeight:700, color:diffColors[q.diff] }}>+{q.pts} pts</span>
              </div>
              <div style={{ fontSize:16, fontWeight:500, color:"var(--text)", lineHeight:1.5, marginBottom:14 }}>{q.text}</div>
              {sqDone[i] ? (
                <div style={{ display:"flex", alignItems:"center", gap:8, color:"var(--accent)", fontWeight:600 }}>
                  <span style={{ fontSize:18 }}>✅</span> Completed!
                </div>
              ) : (
                <button className="btn btn-success" onClick={()=>completeSQ(i)}>Complete</button>
              )}
            </div>
          ))}
          <div className="card" style={{ marginTop:8 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:12 }}>All-time Side Quests</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              {[["Total Completed", Object.values(user.sideQuestLog||{}).reduce((s,v)=>s+Object.values(v).filter(Boolean).length,0),"var(--accent)"],
                ["Active Days", Object.keys(user.sideQuestLog||{}).length,"var(--blue)"]].map(([l,v,c])=>(
                <div key={l} className="stat-mini" style={{ background:"var(--surface2)", padding:"12px 8px", borderRadius:10 }}>
                  <div className="val" style={{ color:c }}>{v}</div>
                  <div className="lbl">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ─── SCORE ────────────────────────────────────────────────────────────────────
function ScoreTab({ user, logout }) {
  const level = Math.floor(user.points/500)+1;
  const ptsInLevel = user.points%500;
  const ranks = [{min:0,name:"Beginner",color:"#888"},{min:500,name:"Initiate",color:"var(--accent)"},{min:1500,name:"Warrior",color:"var(--blue)"},{min:3000,name:"Knight",color:"var(--yellow)"},{min:6000,name:"Champion",color:"var(--accent2)"},{min:10000,name:"Legend",color:"var(--purple)"}];
  const rank = [...ranks].reverse().find(r=>user.points>=r.min)||ranks[0];
  const dailysDone = Object.values(user.dailyQuestLog||{}).filter(v=>v.completed).length;
  const sidesDone = Object.values(user.sideQuestLog||{}).reduce((s,v)=>s+Object.values(v).filter(Boolean).length,0);
  const daysActive = new Set([...Object.keys(user.calorieLog||{}),...Object.keys(user.dailyQuestLog||{}),...Object.keys(user.sideQuestLog||{})]).size;
  const pai = calcPAI(user);
  const health = calcHealthScore(user);
  const { current=0, best=0 } = user.streakData||{};
  const avatarEmoji = {avatar1:"⚔️",avatar2:"📚",avatar3:"🏹",avatar4:"🏋️"}[user.equippedAvatar]||"🛡️";
  const titleMap = {title1:"Iron Body",title2:"Apex Predator"};

  return (
    <div className="scroll-content">
      <div style={{ fontSize:22, fontWeight:700, marginBottom:16, paddingTop:8 }}>Profile 🏆</div>

      {/* Profile card */}
      <div className="card" style={{ textAlign:"center", marginBottom:16, padding:"24px 16px" }}>
        <div style={{ fontSize:56, marginBottom:8 }}>{avatarEmoji}</div>
        <div style={{ fontSize:22, fontWeight:700, letterSpacing:"-0.5px" }}>{user.username}</div>
        {user.equippedTitle && <div style={{ fontSize:13, color:"var(--accent)", fontWeight:500, marginTop:2 }}>{titleMap[user.equippedTitle]}</div>}
        <div style={{ display:"inline-block", marginTop:8, padding:"4px 14px", borderRadius:999, background:"var(--accent-light)", color:"var(--accent)", fontSize:13, fontWeight:600 }}>{rank.name}</div>
        <div className="divider" />
        <div style={{ marginBottom:10 }}>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"var(--text2)", marginBottom:4 }}>
            <span>Level {level}</span><span>{ptsInLevel}/500 XP</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width:`${(ptsInLevel/500)*100}%`, background:"var(--accent)" }} />
          </div>
        </div>
        <div style={{ fontSize:28, fontWeight:700, color:"var(--text)" }}>{user.points} <span style={{ fontSize:14, fontWeight:400, color:"var(--text2)" }}>total XP</span></div>
      </div>

      {/* Scores */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
        <div className="card" style={{ textAlign:"center", padding:"16px 8px" }}>
          <PaiRing value={health} color={health>=70?"var(--accent)":health>=40?"var(--yellow)":"var(--red)"} label="Score" size={80} />
          <div style={{ fontSize:12, color:"var(--text2)", marginTop:8 }}>Health Score</div>
        </div>
        <div className="card" style={{ textAlign:"center", padding:"16px 8px" }}>
          <PaiRing value={pai} color={pai>=70?"var(--accent)":pai>=40?"var(--yellow)":"var(--red)"} label="PAI" size={80} />
          <div style={{ fontSize:12, color:"var(--text2)", marginTop:8 }}>Activity Index</div>
        </div>
      </div>

      {/* Stats */}
      <div className="card" style={{ marginBottom:16 }}>
        <div style={{ fontWeight:600, fontSize:14, marginBottom:12 }}>Statistics</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
          {[["Days Active",daysActive,"var(--blue)"],["Daily Quests",dailysDone,"var(--accent)"],["Side Quests",sidesDone,"var(--purple)"],["Best Streak",best+"🔥","var(--yellow)"],["Current Streak",current+"🔥","var(--yellow)"],["Level",level,"var(--accent2)"]].map(([l,v,c])=>(
            <div key={l} className="stat-mini" style={{ background:"var(--surface2)", padding:"10px 6px", borderRadius:10 }}>
              <div className="val" style={{ color:c, fontSize:18 }}>{v}</div>
              <div className="lbl" style={{ fontSize:10 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Rank ladder */}
      <div className="card" style={{ marginBottom:16 }}>
        <div style={{ fontWeight:600, fontSize:14, marginBottom:12 }}>Rank Ladder</div>
        {ranks.map(r=>(
          <div key={r.name} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:"0.5px solid var(--border)", opacity:user.points>=r.min?1:0.4 }}>
            <span style={{ fontWeight:500, color:r.color }}>{user.points>=r.min?"✓ ":""}{r.name}</span>
            <span style={{ fontSize:12, color:"var(--text2)" }}>{r.min}+ XP</span>
          </div>
        ))}
      </div>

      {/* Inventory */}
      {(user.inventory||[]).length > 0 && (
        <div className="card" style={{ marginBottom:16 }}>
          <div style={{ fontWeight:600, fontSize:14, marginBottom:12 }}>Inventory</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
            {(user.inventory||[]).map(id=>{
              const item = SHOP_ITEMS.find(i=>i.id===id);
              return item ? (
                <div key={id} style={{ padding:"6px 12px", background:"var(--surface2)", borderRadius:8, fontSize:13, display:"flex", gap:6, alignItems:"center" }}>
                  <span>{item.icon}</span><span style={{ color:"var(--text2)" }}>{item.name}</span>
                </div>
              ) : null;
            })}
          </div>
        </div>
      )}

      <button className="btn btn-danger btn-full" onClick={logout}>Log out</button>
    </div>
  );
}

// ─── SHOP ────────────────────────────────────────────────────────────────────
function ShopTab({ user, updateUser, showToast }) {
  const items = getShopItems();
  const buy = (item) => {
    if (user.points < item.cost) { showToast("Not enough points!"); return; }
    if ((user.inventory||[]).includes(item.id)) { showToast("Already owned!"); return; }
    updateUser(u=>({
      ...u,
      points: u.points-item.cost,
      inventory:[...(u.inventory||[]),item.id],
      equippedAvatar:item.cat==="avatar"?item.id:u.equippedAvatar,
      equippedBadge:item.cat==="badge"?item.id:u.equippedBadge,
      equippedTitle:item.cat==="title"?item.id:u.equippedTitle,
    }));
    showToast(`✓ Purchased: ${item.name}`);
  };

  return (
    <div className="scroll-content">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4, paddingTop:8 }}>
        <div style={{ fontSize:22, fontWeight:700 }}>Shop 🛒</div>
        <div style={{ padding:"6px 14px", background:"var(--yellow-light)", borderRadius:999, fontSize:14, fontWeight:600, color:"var(--yellow)" }}>⚡ {user.points} pts</div>
      </div>
      <div style={{ fontSize:14, color:"var(--text2)", marginBottom:20 }}>Shop refreshes daily. Spend your hard-earned XP.</div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
        {items.map(item=>{
          const owned = (user.inventory||[]).includes(item.id);
          const canAfford = user.points >= item.cost;
          return (
            <div key={item.id} className="card shop-item" style={{ opacity:!owned&&!canAfford?0.55:1 }}>
              <div style={{ fontSize:36, marginBottom:8, textAlign:"center" }}>{item.icon}</div>
              <div style={{ fontWeight:600, fontSize:14, marginBottom:2 }}>{item.name}</div>
              <div style={{ fontSize:12, color:"var(--text2)", marginBottom:10, minHeight:32 }}>{item.desc}</div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontWeight:600, fontSize:13, color:canAfford&&!owned?"var(--text)":"var(--text3)" }}>⚡{item.cost}</span>
                {owned ? (
                  <span style={{ fontSize:11, color:"var(--accent)", fontWeight:600 }}>✓ Owned</span>
                ) : (
                  <button className="btn" style={{ padding:"6px 14px", fontSize:12, background:"var(--accent)", color:"#fff", borderRadius:8 }} onClick={()=>buy(item)}>Buy</button>
                )}
              </div>
              {owned && (
                <div className="owned-overlay" style={{ borderRadius:"var(--radius)" }}>
                  <span style={{ fontSize:24 }}>✓</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="card" style={{ marginTop:16, background:"var(--accent-light)", border:"0.5px solid rgba(45,106,79,0.15)" }}>
        <div style={{ fontWeight:600, fontSize:14, color:"var(--accent)", marginBottom:4 }}>How to earn points?</div>
        <div style={{ fontSize:13, color:"var(--text)", lineHeight:1.7 }}>
          • Complete daily quests (+30–120 pts)<br/>
          • Finish side quests (+15–200 pts)<br/>
          • Hit your calorie goal (+50 pts)<br/>
          • Log in daily to maintain your streak
        </div>
      </div>
    </div>
  );
}