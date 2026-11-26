package com.example.backend_my_web_portafoglio.model.dto;

import com.example.backend_my_web_portafoglio.model.entity.Uscita;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.Date;

/**
 * Data Transfer Object dell'entità {@link Uscita}.
 * Utilizzato per trasferire i dati tra i vari livelli dell'app senza esporre l'entità.
 */
@Setter
@Getter
public class UscitaDTO {
    /**
     * ID univoco dell'uscita, corrisponde al campo {@code id_spesa} dell'entità.
     */
    @Positive
    private Long id;

    /**
     * Data in cui è avvenuta la registrazione o è stato effettuato il pagamento dell'importo della spesa.
     */
    @NotNull(message = "La data è obbligatoria")
    @PastOrPresent(message = "La data non può essere nel futuro")
    private Date dataSpesa;

    /**
     * Importo associato all'uscita.
     */
    @PositiveOrZero(message = "L'importo deve essere positivo")
    private BigDecimal importo;

    /**
     * Descrizione dell'importo della relativa spesa.
     */
    private String descrizione;

    /**
     * Categoria a cui appartiene la relativa spesa.
     */
    @NotBlank(message = "La categoria non può essere vuota")
    private String categoriaSpesa;

    /**
     * Costruttore vuoto per inizializzare il DTO senza valori.
     */
    public UscitaDTO() {
    }

    /**
     * Costruttore usato per inizializzare il DTO con tutti i valori disponibili.
     *
     * @param id             identificativo dell'uscita
     * @param dataSpesa      Data in cui è avvenuta la registrazione o è stato effettuato il pagamento
     * @param importo        importo dell'uscita
     * @param descrizione   descrizione del pagamento effettuato
     * @param categoriaSpesa categoria della spesa
     */
    public UscitaDTO(Long id, Date dataSpesa, BigDecimal importo, String descrizione, String categoriaSpesa) {
        this.id = id;
        this.dataSpesa = dataSpesa;
        this.importo = importo;
        this.descrizione = descrizione;
        this.categoriaSpesa = categoriaSpesa;
    }

}
