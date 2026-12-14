@echo off
setlocal
set "ROOT=C:\Users\xvii\nikita-horror"
set "GAME=%ROOT%\Nikita12"
if not exist "%~dp0Nikita12\resources\app\game\index.html" goto fail
if /I "%~dp0Nikita12"=="%GAME%" goto launch
if not exist "%GAME%" mkdir "%GAME%"
if not exist "%GAME%" goto fail
robocopy "%~dp0Nikita12" "%GAME%" /E /R:1 /W:1 /NFL /NDL /NJH
if errorlevel 8 goto fail
:launch
if not exist "%GAME%\NIKITA-Admin.exe" goto fail
start "" /D "%GAME%" "%GAME%\NIKITA-Admin.exe"
exit /b 0
:fail
echo Update failed. Extract the whole ZIP and close the previous game.
echo You can also launch Nikita12\NIKITA-Admin.exe directly.
pause
exit /b 1
