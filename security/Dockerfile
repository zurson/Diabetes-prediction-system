# ------------ BUILDER (Maven) ------------
FROM maven:3.9.9-eclipse-temurin-21 AS builder
WORKDIR /app/security

COPY pom.xml .
RUN mvn -B dependency:go-offline

COPY src ./src
RUN mvn -B -DskipTests package

# ------------ RUNTIME ------------
FROM eclipse-temurin:21
WORKDIR /app/security

COPY --from=builder /app/security/target/*.jar security.jar
COPY --from=builder /app/security/src/main/resources/keystore.jks /app/security/keystore.jks

CMD ["java", "-jar", "security.jar"]
