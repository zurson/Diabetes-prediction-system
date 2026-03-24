# ------------ BUILDER (Maven) ------------
FROM maven:3.9.9-eclipse-temurin-21 AS builder
WORKDIR /app/gateway

COPY pom.xml .
RUN mvn -B dependency:go-offline

COPY src ./src
RUN mvn -B -DskipTests package

# ------------ RUNTIME ------------
FROM eclipse-temurin:21
WORKDIR /app/gateway

COPY --from=builder /app/gateway/target/*.jar gateway.jar

CMD ["java", "-jar", "gateway.jar"]
