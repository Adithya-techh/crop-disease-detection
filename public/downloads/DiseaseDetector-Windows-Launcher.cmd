@echo off
setlocal
set "APP_URL=https://crop-whisperer-care-compass.lovable.app/"

:: Prefer Edge or Chrome in standalone app window mode
for %%B in (
  "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
  "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
  "%ProgramFiles%\Google\Chrome\Application\chrome.exe"
  "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
  "%LocalAppData%\Google\Chrome\Application\chrome.exe"
) do (
  if exist %%B (
    start "" %%B --app=%APP_URL%
    exit /b 0
  )
)

start "" "%APP_URL%"
