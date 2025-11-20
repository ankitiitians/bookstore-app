<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>RGB Interactive Page</title>
    <style>
        body {
            margin: 0;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background: linear-gradient(45deg, red, blue);
            background-size: 400% 400%;
            animation: gradientShift 6s ease infinite;
            font-family: Arial, sans-serif;
        }

        @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }

        .card {
            padding: 30px 50px;
            background: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(12px);
            border-radius: 20px;
            color: white;
            text-align: center;
            box-shadow: 0 0 30px rgba(255,255,255,0.2);
            border: 1px solid rgba(255,255,255,0.3);
        }

        .card h1 {
            font-size: 40px;
            margin-bottom: 10px;
        }

        .card p {
            font-size: 20px;
            opacity: 0.9;
        }

        .rgb-text {
            font-size: 28px;
            font-weight: bold;
            animation: rgbCycle 3s infinite;
        }

        @keyframes rgbCycle {
            0% { color: red; }
            33% { color: green; }
            66% { color: blue; }
            100% { color: red; }
        }

        button {
            margin-top: 20px;
            padding: 12px 25px;
            font-size: 18px;
            border-radius: 10px;
            border: none;
            cursor: pointer;
            background: white;
            transition: 0.3s;
        }

        button:hover {
            transform: scale(1.1);
            background: #ddd;
        }
    </style>
</head>
<body>
    <div class="card">
        <h1>Welcome to RGB Web App</h1>
        <p class="rgb-text">Cool RGB Effect Activated</p>
        <p>Deploy this on Kubernetes for a modern UI demo.</p>
        <button onclick="changeBG()">Change Background</button>
    </div>

    <script>
        function changeBG() {
            const random = `linear-gradient(45deg, rgb(${rand()}, ${rand()}, ${rand()}), rgb(${rand()}, ${rand()}, ${rand()}))`;
            document.body.style.background = random;
        }

        function rand() {
            return Math.floor(Math.random() * 255);
        }
    </script>
</body>
</html>

