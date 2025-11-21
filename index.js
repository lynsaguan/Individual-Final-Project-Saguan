const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const fullName = "LIELYN INDICIO SAGUAN";
const classSection = "IT BA-4102";
const quote = "Your dreams are the blueprint of your future; take one brave step today, and you’ll build the life you’ve always imagined.";

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <meta charset="utf-8" />
        <title>${fullName}</title>
        <style>
          body {
            background: linear-gradient(135deg, #fdfbfb, #ebedee);
            font-family: 'Helvetica Neue', Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            transition: background 0.5s;
          }

          .post-container {
            background: white;
            width: 400px;
            border-radius: 20px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.1);
            padding: 30px;
            text-align: center;
          }

          h1 {
            font-size: 1.5rem;
            color: #333;
            margin-bottom: 5px;
          }

          p.section {
            font-size: 1rem;
            color: #777;
            margin-bottom: 20px;
          }

          blockquote {
            font-size: 1.5rem; /* mas malaki para Instagram vibe */
            font-style: italic;
            color: #2c3e50;
            line-height: 1.6;
            border-left: none;
            margin: 0;
            padding: 20px;
            background: #f0f4f8;
            border-radius: 15px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.05);
            transition: transform 0.3s;
          }

          blockquote:hover {
            transform: scale(1.05);
          }

          .username {
            margin-top: 20px;
            font-size: 0.9rem;
            color: #999;
          }

          button {
            margin-top: 15px;
            padding: 10px 20px;
            font-size: 0.9rem;
            border: none;
            border-radius: 10px;
            background: #4a90e2;
            color: white;
            cursor: pointer;
            transition: background 0.3s;
            margin-right: 5px;
          }

          button:hover {
            background: #357ABD;
          }

          .clock {
            margin-top: 15px;
            font-size: 0.9rem;
            color: #555;
          }
        </style>
      </head>
      <body>
        <div class="post-container">
          <h1>${fullName}</h1>
          <p class="section">Section: ${classSection}</p>
          <blockquote id="quote">${quote}</blockquote>
          <p class="username">@${fullName.toLowerCase().replace(/ /g,'')}</p>
          <button onclick="changeBackground()">Change Background</button>
          <div class="clock" id="clock"></div>
        </div>

        <script>
          function changeBackground() {
            const colors = [
              ['#fdfbfb','#ebedee'],
              ['#d4e4ff','#f7f9ff'],
              ['#ffe4e1','#ffefeb'],
              ['#e0f7fa','#b2ebf2']
            ];
            const choice = colors[Math.floor(Math.random() * colors.length)];
            document.body.style.background = 'linear-gradient(135deg, ' + choice[0] + ', ' + choice[1] + ')';
          }

          function updateClock() {
            const now = new Date();
            const clockEl = document.getElementById('clock');
            clockEl.innerText = now.toLocaleTimeString();
          }
          setInterval(updateClock, 1000);
          updateClock();
        </script>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
