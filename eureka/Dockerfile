# ------------ BUILDER (Maven) ------------
FROM maven:3.9.9-eclipse-temurin-21 AS builder
WORKDIR /app/eureka

COPY pom.xml .
RUN mvn -B dependency:go-offline

COPY src ./src
RUN mvn -B -DskipTests package

# ------------ RUNTIME ------------
FROM eclipse-temurin:21
WORKDIR /app/eureka

COPY --from=builder /app/eureka/target/*.jar eureka.jar

CMD ["java", "-jar", "eureka.jar"]
