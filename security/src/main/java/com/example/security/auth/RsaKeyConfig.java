package com.example.security.auth;

import com.nimbusds.jose.jwk.RSAKey;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.Resource;

import java.io.InputStream;
import java.security.KeyStore;
import java.security.interfaces.RSAPrivateKey;
import java.security.interfaces.RSAPublicKey;

@Configuration
public class RsaKeyConfig {

    @Value("${jwt.keystore.path}")
    private Resource keyStorePath;

    @Value("${jwt.keystore.password}")
    private String keyStorePassword;

    @Value("${jwt.keystore.alias}")
    private String keyAlias;

    @Value("${jwt.keystore.keypass}")
    private String keyPassword;


    @Bean
    public RSAKey rsaKey() throws Exception {
        try (InputStream is = keyStorePath.getInputStream()) {
            KeyStore keyStore = KeyStore.getInstance("JKS");
            keyStore.load(is, keyStorePassword.toCharArray()); // password for the jks file

            RSAPrivateKey key = (RSAPrivateKey) keyStore.getKey(keyAlias, keyPassword.toCharArray()); // password for the key par with the jwt-key alias
            var cert = keyStore.getCertificate(keyAlias);
            RSAPublicKey publicKey = (RSAPublicKey) cert.getPublicKey();

            return new RSAKey.Builder(publicKey)
                    .privateKey(key)
                    .keyID(keyAlias)
                    .build();
        }
    }
}
