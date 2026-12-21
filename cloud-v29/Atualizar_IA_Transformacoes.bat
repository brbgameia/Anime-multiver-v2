@echo off
cd /d "%~dp0"
where npx.cmd >nul 2>nul
if errorlevel 1 (
 echo Instale Node.js LTS antes de continuar: https://nodejs.org/
 pause
 exit /b 1
)
echo Anime Multiverse V29 - Atualizar IA de transformacoes
echo Este procedimento atualiza o mesmo Worker anime-multiverse-ai.
echo A chave ACCESS_KEY existente nao sera alterada.
echo Use sua conta Cloudflare original e mantenha o plano Free.
choice /M "Continuar"
if errorlevel 2 exit /b 0
call npx --yes wrangler login
if errorlevel 1 goto erro
call npx --yes wrangler deploy
if errorlevel 1 goto erro
echo.
echo Worker atualizado. Use o mesmo endereco e chave no jogo.
echo Abra Aparencia, gere uma forma e confira o resultado.
pause
exit /b 0
:erro
echo Nao foi possivel confirmar a atualizacao. Confira as mensagens acima.
pause
exit /b 1
