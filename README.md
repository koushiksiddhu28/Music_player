# Music Player

A simple web-based music player built with React and Vite. This project allows you to play, pause, and manage a playlist of songs stored locally in the `public/songs` directory.

## Features

- Play, pause, and skip songs
- View all available songs
- Playlist management
- Responsive UI

## Getting Started

### Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd music_player
   ```
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```
3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```
4. Open your browser and go to `http://localhost:5173` (or the port shown in your terminal).

## Project Structure

```
music_player/
	public/
		songs/           # Audio files
	src/
		components/      # React components
		contexts/        # React context for music state
		Hooks/           # Custom React hooks
		App.jsx          # Main app component
		index.css        # Global styles
		main.jsx         # Entry point
	index.html         # HTML template
	package.json       # Project metadata and scripts
	vite.config.js     # Vite configuration
	eslint.config.js   # ESLint configuration
```

## Adding Songs

Place your `.mpeg` or other supported audio files in the `public/songs` directory. They will automatically appear in the app.

## License

This project is licensed under the MIT License.
