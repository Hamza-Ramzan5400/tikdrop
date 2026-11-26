@echo off
title TikDrop
echo ============================================
echo  TikDrop start ho raha hai
echo ============================================
echo.
echo Tumhara Node version:
node -v
echo (Agar ye v18 ya is se purana hai to pehle nodejs.org se naya LTS lagao - Next.js ko v20+ chahiye)
echo.
echo [1/3] Packages install ho rahe hain (sirf pehli dafa time lagega)...
call npm install
if errorlevel 1 goto :err
echo.
echo [2/3] Website build ho rahi hai...
call npm run build
if errorlevel 1 goto :err
echo.
echo [3/3] Website start! Browser me kholo: http://localhost:3000
echo Band karne ke liye Ctrl+C dabao.
echo.
call npm start
goto :end
:err
echo.
echo *** ERROR aya hai - is screen ki photo le kr bhej do ***
pause
:end
