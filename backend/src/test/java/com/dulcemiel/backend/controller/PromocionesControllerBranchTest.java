package com.dulcemiel.backend.controller;

import com.dulcemiel.backend.model.AuthUser;
import com.dulcemiel.backend.service.AuthSupport;
import com.dulcemiel.backend.service.ResponseService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

class PromocionesControllerBranchTest {
    private JdbcTemplate jdbc;
    private AuthSupport auth;
    private PromocionesController controller;

    @BeforeEach
    void setUp() {
        jdbc = mock(JdbcTemplate.class);
        auth = mock(AuthSupport.class);
        controller = new PromocionesController(jdbc, auth, new ResponseService());
    }

    @Test
    void consultaSinAdministradorSeDeniegaAntesDeLeer() {
        when(auth.admin("Bearer cliente")).thenReturn(null);
        assertEquals(HttpStatus.FORBIDDEN, controller.list("Bearer cliente").getStatusCode());
        verifyNoInteractions(jdbc);
    }

    @Test
    void altaSinAdministradorSeDeniegaAntesDeValidar() {
        when(auth.admin("Bearer cliente")).thenReturn(null);
        assertEquals(HttpStatus.FORBIDDEN, controller.create("Bearer cliente", Map.of()).getStatusCode());
        verifyNoInteractions(jdbc);
    }

    @Test
    void promocionConDatosRequeridosAusentesNoInserta() {
        when(auth.admin("Bearer admin")).thenReturn(new AuthUser(1, "admin@example.test", "admin"));
        assertEquals(HttpStatus.BAD_REQUEST,
                controller.create("Bearer admin", Map.of("titulo", " ", "fecha_inicio", "2026-12-01")).getStatusCode());
        verifyNoInteractions(jdbc);
    }

    @Test
    void altaValidaConvierteOpcionalesYBanderaActiva() {
        when(auth.admin("Bearer admin")).thenReturn(new AuthUser(1, "admin@example.test", "admin"));
        when(jdbc.queryForObject(contains("INSERT INTO promociones"), eq(Integer.class), any(Object[].class))).thenReturn(8);
        Map<String, Object> input = Map.of("titulo", "Oferta", "descripcion", " ", "descuento_porcentaje", 10,
                "fecha_inicio", "2026-12-01", "fecha_fin", "2026-12-31", "activo", "1");

        assertEquals(HttpStatus.CREATED, controller.create("Bearer admin", input).getStatusCode());
        verify(jdbc).queryForObject(contains("INSERT INTO promociones"), eq(Integer.class), any(Object[].class));
    }

    @Test
    void actualizarPromocionInexistenteDevuelveNotFound() {
        when(auth.admin("Bearer admin")).thenReturn(new AuthUser(1, "admin@example.test", "admin"));
        when(jdbc.update(contains("UPDATE promociones"), any(Object[].class))).thenReturn(0);
        Map<String, Object> input = Map.of("titulo", "Oferta", "descripcion", "Detalle", "descuento_porcentaje", 10,
                "fecha_inicio", "2026-12-01");

        assertEquals(HttpStatus.NOT_FOUND, controller.update("Bearer admin", 999, input).getStatusCode());
    }

    @Test
    void eliminarPromocionInexistenteDevuelveNotFound() {
        when(auth.admin("Bearer admin")).thenReturn(new AuthUser(1, "admin@example.test", "admin"));
        when(jdbc.update(contains("DELETE FROM promociones"), eq(999))).thenReturn(0);

        assertEquals(HttpStatus.NOT_FOUND, controller.delete("Bearer admin", 999).getStatusCode());
    }
}
