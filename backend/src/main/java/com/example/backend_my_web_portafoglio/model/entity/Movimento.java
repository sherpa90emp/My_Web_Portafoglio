package com.example.backend_my_web_portafoglio.model.entity;

import com.example.backend_my_web_portafoglio.model.enums.TipoTransazione;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.Immutable;

import java.math.BigDecimal;
import java.util.Date;

@Setter
@Getter
@Entity
@Table(name = "vista_movimenti")
@Immutable
public class Movimento {
    /**
     * Identificativo univoco del movimento.
     * Mappa la colonna {@code id_univoco}.
     */
    @Id
    @Column(name = "id_univoco")
    private String id;

    /**
     * Data in cui è stata effettuato/registrato il movimento.
     * Mappa la colonna {@code data}.
     */
    @Temporal(TemporalType.DATE)
    @Column(name = "data")
    private Date data;

    /**
     * Importo del movimento.
     */
    private BigDecimal importo;

    /**
     * Descrizione del movimento, utile per specificare la natura o la provenienza del movimento.
     */
    private String descrizione;

    /**
     * Categoria del movimento, utile per capire la natura della spesa effettuata.
     */
    private String categoria;

    /**
     * Tipo del movimento, utile per capire se è una spesa o un'entrata.
     */
    @Enumerated(EnumType.STRING)
    private TipoTransazione tipo;

}
