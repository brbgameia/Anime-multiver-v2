@echo off
setlocal
echo ANIME MULTIVERSE V30 - Atualizar o Worker existente
echo Este instalador baixa a versao atual do seu repositorio GitHub e publica
echo no mesmo Worker anime-multiver-v2. Nao solicita nem altera chave de IA.
echo Use a mesma conta Cloudflare Free. Nao ative plano pago.
where npx.cmd >nul 2>nul
if errorlevel 1 (
 echo Instale Node.js LTS: https://nodejs.org/
 pause
 exit /b 1
)
choice /M "Continuar com a atualizacao"
if errorlevel 2 exit /b 0
set "WORK=%TEMP%\AnimeMultiverse-V30-%RANDOM%%RANDOM%"
mkdir "%WORK%" || goto erro
powershell -NoProfile -Command "$ErrorActionPreference='Stop'; $root=$env:WORK; Invoke-WebRequest -UseBasicParsing -Uri 'https://github.com/brbgameia/Anime-multiver-v2/archive/refs/heads/main.zip' -OutFile (Join-Path $root 'repo.zip'); Expand-Archive -Path (Join-Path $root 'repo.zip') -DestinationPath $root"
if errorlevel 1 goto erro
cd /d "%WORK%\Anime-multiver-v2-main"
if not exist wrangler.toml goto erro
if not exist am-servidor.mjs goto erro
call npx --yes wrangler login
if errorlevel 1 goto erro
call npx --yes wrangler deploy --config wrangler.toml
if errorlevel 1 goto erro
echo.
echo Servidor atualizado. Abra o endereco original do jogo:
echo https://anime-multiver-v2.brboficialbr.workers.dev/atualizar.html
pause
exit /b 0
:erro
echo A atualizacao nao foi confirmada. Confira a mensagem de erro acima.
pause
exit /b 1
