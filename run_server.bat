@echo off
echo Compiling Haifa Java Server...
javac Server.java
if %errorlevel% neq 0 (
    echo Compilation failed!
    pause
    exit /b %errorlevel%
)
echo Starting Haifa Java Server on http://localhost:8092...
java Server
pause
