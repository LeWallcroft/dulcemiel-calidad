package com.dulcemiel.backend.controller;

import com.dulcemiel.backend.service.JwtService;
import com.dulcemiel.backend.service.ResponseService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

class AuthControllerBranchTest {
    private JdbcTemplate jdbc;
    private PasswordEncoder encoder;
    private AuthController controller;

    @BeforeEach
    void setUp() {
        jdbc = mock(JdbcTemplate.class);
        encoder = mock(PasswordEncoder.class);
        controller = new AuthController(jdbc, encoder, mock(JwtService.class), new ResponseService());
    }

    @Test
    void registroVacioSeRechazaAntesDeConsultar() {
        assertEquals(HttpStatus.BAD_REQUEST, controller.register(Map.of()).getStatusCode());
        verifyNoInteractions(jdbc, encoder);
    }

    @Test
    void registroConConfirmacionDistintaSeRechaza() {
        Map<String, Object> input = Map.of("nombre", "Ana", "email", "ana@example.test",
                "password", "uno", "passwordConfirm", "dos");
        assertEquals(HttpStatus.BAD_REQUEST, controller.register(input).getStatusCode());
        verifyNoInteractions(jdbc, encoder);
    }

    @Test
    void registroConCorreoDuplicadoNoInserta() {
        when(jdbc.queryForList(eq("SELECT email FROM usuarios WHERE email = ?"), eq("ana@example.test")))
                .thenReturn(List.of(Map.of("email", "ana@example.test")));
        Map<String, Object> input = Map.of("nombre", "Ana", "email", "ana@example.test",
                "password", "secreto", "passwordConfirm", "secreto");

        assertEquals(HttpStatus.BAD_REQUEST, controller.register(input).getStatusCode());
        verify(jdbc, never()).queryForObject(anyString(), eq(Integer.class), any(Object[].class));
    }

    @Test
    void loginSinCredencialesNoConsulta() {
        assertEquals(HttpStatus.BAD_REQUEST, controller.login(Map.of("email", " ", "password", "x")).getStatusCode());
        verifyNoInteractions(jdbc, encoder);
    }

    @Test
    void loginConCorreoDesconocidoNoValidaContrasena() {
        when(jdbc.queryForList(eq("SELECT * FROM usuarios WHERE email = ?"), eq("ana@example.test"))).thenReturn(List.of());

        assertEquals(HttpStatus.UNAUTHORIZED,
                controller.login(Map.of("email", "ana@example.test", "password", "secreto")).getStatusCode());
        verify(encoder, never()).matches(anyString(), anyString());
    }

    @Test
    void loginConContrasenaIncorrectaSeRechaza() {
        when(jdbc.queryForList(eq("SELECT * FROM usuarios WHERE email = ?"), eq("ana@example.test")))
                .thenReturn(List.of(Map.of("password", "hash")));
        when(encoder.matches("incorrecta", "hash")).thenReturn(false);

        assertEquals(HttpStatus.UNAUTHORIZED,
                controller.login(Map.of("email", "ana@example.test", "password", "incorrecta")).getStatusCode());
    }

    @Test
    void loginDeUsuarioInactivoSeProhibe() {
        when(jdbc.queryForList(eq("SELECT * FROM usuarios WHERE email = ?"), eq("ana@example.test")))
                .thenReturn(List.of(Map.of("password", "hash", "estado", "inactivo")));
        when(encoder.matches("secreto", "hash")).thenReturn(true);

        assertEquals(HttpStatus.FORBIDDEN,
                controller.login(Map.of("email", "ana@example.test", "password", "secreto")).getStatusCode());
    }
}
