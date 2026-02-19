@echo off
echo Cleaning previous installation...
if exist node_modules (
    rmdir /s /q node_modules
    echo Removed node_modules
)
if exist package-lock.json (
    del package-lock.json
    echo Removed package-lock.json
)

echo Starting fresh npm install...
call npm install --verbose
if %errorlevel% neq 0 (
    echo npm install failed with error code %errorlevel%
    pause
    exit /b %errorlevel%
)

echo npm install completed successfully.
if exist node_modules (
    echo node_modules folder created.
) else (
    echo ERROR: node_modules folder missing despite success message.
)
pause
