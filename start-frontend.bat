@echo off
echo Starting Frontend Server on port 8080...
cd frontend
python -m http.server 8080
if errorlevel 1 (
    echo Python http.server not available, trying npx http-server...
    npx http-server -p 8080
)

