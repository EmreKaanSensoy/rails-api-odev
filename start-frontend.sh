#!/bin/bash
echo "Starting Frontend Server on port 8080..."
cd frontend
python3 -m http.server 8080 || npx http-server -p 8080

