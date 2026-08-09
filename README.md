# Stopwatch Web Application

A modern, fully-functional stopwatch web application with precise time tracking and lap recording capabilities. Built with HTML, CSS, and vanilla JavaScript.

## Features

- **Start/Pause/Reset**: Full control over stopwatch functionality
- **Lap Recording**: Record individual lap times while the stopwatch is running
- **Precise Timing**: Displays time in HH:MM:SS.ms format for accurate measurement
- **Lap Differences**: Shows time difference between consecutive laps
- **Modern UI**: Clean, professional interface with gradient styling
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Visual Feedback**: Button states change based on stopwatch status
- **Smooth Animations**: Hover effects and transitions for better user experience

## Files

- `index.html` - HTML structure with time display and controls
- `styles.css` - CSS styling with modern gradient design and responsive layout
- `script.js` - JavaScript for stopwatch functionality and lap tracking

## Setup

1. Clone the repository:
```bash
git clone https://github.com/Vatsalgoyal7/Stopwatch-web.git
cd Stopwatch-web
```

2. Open `index.html` in your web browser, or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server -p 8000

# Or simply open index.html directly in your browser
```

3. Navigate to `http://localhost:8000` (if using a server)

## Usage

### Basic Controls

- **Start**: Click the green "Start" button to begin timing
- **Pause**: Click the orange "Pause" button to temporarily stop the stopwatch
- **Reset**: Click the red "Reset" button to clear the time and lap history
- **Lap**: Click the blue "Lap" button to record the current time as a lap

### Lap Recording

1. Start the stopwatch
2. Click "Lap" whenever you want to record a split time
3. The lap times will appear in the "Lap Times" section
4. Each lap shows:
   - Lap number
   - Time for that specific lap
   - Total elapsed time in parentheses

### Time Format

The stopwatch displays time in the format: `HH:MM:SS.ms`
- **HH**: Hours
- **MM**: Minutes  
- **SS**: Seconds
- **ms**: Milliseconds (2 digits)

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, transitions, animations)
- Vanilla JavaScript (ES6+)
- No external dependencies required

## Customization

You can easily customize the stopwatch by modifying:

- **Colors**: Change gradient colors and button colors in `styles.css`
- **Time Format**: Modify the `formatTime()` function in `script.js`
- **UI Layout**: Adjust the grid layout and spacing in CSS
- **Animations**: Change transition speeds and hover effects

## Browser Support

Works in all modern browsers that support:
- CSS Grid and Flexbox
- CSS Transitions and Animations
- ES6 JavaScript features (arrow functions, template literals, etc.)

Tested on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

This project is open source and available for educational purposes.

## Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.
