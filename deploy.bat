@echo off
REM Script do wypychania kodu do GitHub
REM Uruchom jako: deploy.bat

cd /d E:\source\CMS\structura-website

echo.
echo ========================================
echo Struktura Budowlana - GitHub Deploy
echo ========================================
echo.

REM Sprawd czy są zmieniane pliki
echo [1/5] Sprawdzanie statusu Git...
"C:\Program Files\Git\bin\git.exe" status

echo.
echo [2/5] Dodawanie plików...
"C:\Program Files\Git\bin\git.exe" add .

echo.
echo [3/5] Committing zmian...
set /p message="Wpisz wiadomość commita (Enter dla default): "
if "%message%"=="" (
	set message="Update struktura-budowlana website"
)
"C:\Program Files\Git\bin\git.exe" commit -m "%message%"

echo.
echo [4/5] Ustawianie remote...
echo Wpisz nazwę użytkownika GitHub:
set /p github_user=
"C:\Program Files\Git\bin\git.exe" remote add origin https://github.com/%github_user%/struktura-budowlana-website.git

echo.
echo [5/5] Wypychanie kodu...
"C:\Program Files\Git\bin\git.exe" push -u origin main

echo.
echo ========================================
echo Gotowe! Kod jest na GitHub.
echo ========================================
pause
