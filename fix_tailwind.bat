@echo off
echo Installing specific versions for compatibility...
call npm install tailwindcss@latest @tailwindcss/postcss@latest postcss@latest autoprefixer@latest --save-dev
if %errorlevel% neq 0 (
    echo Failed to install packages.
    pause
    exit /b %errorlevel%
)
echo Installation successful.
pause
