<div align="center">
  <h1>WebSocket Multiplayer UNO</h1>
  <p><strong>A real-time, multiplayer card game experience built with Node.js and WebSockets.</strong></p>
  
  <img src="https://raw.githubusercontent.com/rohit-s-init/websocket-multiplayer-uno/refs/heads/main/Screenshot%202026-04-01%20032352.png" alt="Multiplayer UNO Screenshot" width="800">

  <p>
    <kbd>JavaScript</kbd> | <kbd>WebSockets (Socket.io)</kbd> | <kbd>Node.js</kbd> | <kbd>Express</kbd>
  </p>
</div>

<hr>

<h2>🚀 Overview</h2>
<p>This project implements the classic UNO game logic in a networked environment. It leverages WebSockets to handle real-time events such as card draws, turn switching, and special card actions (Skip, Reverse, Draw Two, Wild) across multiple connected clients simultaneously.</p>

<h2>✨ Features</h2>
<ul>
  <li><b>Real-time Gameplay:</b> Instant updates for all players when a card is played or drawn.</li>
  <li><b>Room System:</b> Support for multiple players to join a single session and play together.</li>
  <li><b>Game Logic:</b> Complete implementation of UNO rules, including color matching, number matching, and special action cards.</li>
  <li><b>Dynamic Turn Management:</b> Automatic turn switching and direction handling (Reverse card).</li>
  <li><b>Responsive UI:</b> Clean interface for viewing your hand and the current discard pile.</li>
</ul>

<h2>🛠️ Tech Stack</h2>
<ul>
  <li><b>Backend:</b> Node.js & Express</li>
  <li><b>Real-time Communication:</b> Socket.io (WebSockets)</li>
  <li><b>Frontend:</b> HTML5, CSS3, Vanilla JavaScript</li>
</ul>

<h2>📁 Project Structure</h2>
<ul>
  <li><code>server.js</code> (or <code>index.js</code>): The WebSocket server handling game state and event broadcasting.</li>
  <li><code>public/</code>: Frontend assets including the game UI and client-side socket logic.</li>
  <li><code>package.json</code>: Project dependencies (socket.io, express, etc.).</li>
</ul>

<h2>⚙️ Getting Started</h2>

<h3>Prerequisites</h3>
<p>Node.js and npm installed on your machine.</p>

<h3>Installation</h3>
<p>1. Clone the repository:</p>
<pre>git clone https://github.com/rohit-s-init/websocket-multiplayer-uno.git</pre>

<p>2. Navigate to the project directory:</p>
<pre>cd websocket-multiplayer-uno</pre>

<p>3. Install dependencies:</p>
<pre>npm install</pre>

<h3>Running the Project</h3>
<p>To start the server locally, run:</p>
<pre>npm start</pre>
<p>Open your browser and navigate to <code>http://localhost:3000</code>. Open multiple tabs to test the multiplayer functionality!</p>

<h2>🎮 How to Play</h2>
<ol>
  <li>Wait for players to join the room.</li>
  <li>Match the card in your hand with the card on the discard pile by <b>color</b> or <b>number</b>.</li>
  <li>Use <b>Action Cards</b> strategically to hinder your opponents.</li>
  <li>Be the first to get rid of all your cards to win!</li>
</ol>

<h2>🧠 Technical Insight</h2>
<p>The server maintains a "Master State" of the deck and player hands. When a player performs an action, a message is sent via WebSockets to the server. The server validates the move, updates the state, and broadcasts the new state back to all connected clients to ensure everyone stays in sync.</p>

<hr>

<div align="center">
  <p>Developed with ❤️ by <a href="https://github.com/rohit-s-init">Rohit Sawant</a></p>
</div>
