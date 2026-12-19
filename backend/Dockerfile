# Stage 1: Build Spring Boot application
FROM maven:3.9-eclipse-temurin-17-alpine AS build
WORKDIR /app

COPY pom.xml .
RUN mvn -B dependency:go-offline

COPY src ./src
RUN mvn -B clean package -DskipTests

# Stage 2: Minimal JRE runtime (non-root)
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

RUN addgroup -S cypr && adduser -S cypr -G cypr

COPY --from=build /app/target/*.jar /app/app.jar
RUN chown -R cypr:cypr /app

USER cypr

EXPOSE 8080

HEALTHCHECK --interval=15s --timeout=5s --start-period=40s --retries=5 \
  CMD wget -qO- http://127.0.0.1:8080/api/v1/system/actuator/health | grep -q '"status":"UP"' || exit 1

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
