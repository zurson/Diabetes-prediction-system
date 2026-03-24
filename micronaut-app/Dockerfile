# ------------ BUILDER (Maven) ------------
FROM maven:3.9.9-eclipse-temurin-17 AS builder
WORKDIR /app/main

COPY pom.xml .
RUN mvn -B dependency:go-offline

COPY src ./src
RUN mvn -B -DskipTests package

# ------------ RUNTIME ------------
FROM eclipse-temurin:21
WORKDIR /app/main

COPY --from=builder /app/main/target/*.jar main.jar

CMD ["java", "-jar", "main.jar"]
