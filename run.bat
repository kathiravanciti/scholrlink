@echo off
set "JAVA_HOME=C:\Program Files\JetBrains\PyCharm 2025.1.2\jbr"
set "PATH=%JAVA_HOME%\bin;%PATH%"
cd student-management-backend
start "Backend" cmd /k "..\maven\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run"
cd ../student-management-frontend
start "Frontend" cmd /k "npm run dev"
