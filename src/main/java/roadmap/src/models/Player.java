package roadmap.src.models;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;
import roadmap.src.services.XpCalculator;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.Date;
import java.util.TimeZone;
import java.util.UUID;

/*
Dados obrigatórios: nome, telegram, url de avatar.
O que acontece quando o telegram já existe: exception "Telegram já cadastrado".
 */

@Entity
@Getter
public class Player {
    @Id
    private UUID id;
    @Setter
    private String name;
    @Setter
    private String avatar;
    private int coins;
    private TimeZone timeZone;
    private Date creationDate;
    private long globalXp;
    private int globalLvl;

    protected Player() {}

    public Player(String name, String avatar){
        this.id = UUID.randomUUID();
        this.name = name;
        this.avatar = avatar;
        this.globalLvl = 1;
        this.globalXp = 0;
        this.coins = 0;
        this.timeZone = TimeZone.getTimeZone(ZoneId.of("America/Sao_Paulo")); //America/Sao-Paulo
        this.creationDate = new Date();
    }

    public Date now(){
        ZonedDateTime playerDate = ZonedDateTime.now(ZoneId.of("BET"));
        return Date.from(playerDate.toInstant());
    }

    public void rewardXp(long amount) {
        if (amount < 0) {
            throw new IllegalArgumentException("Quantidade deve ser maior ou igual a 0");
        }
        this.globalXp += amount;

        this.globalLvl = XpCalculator.levelFor(this.globalXp, Difficulty.valueOf("HARD").curveCoefficient());

    }

}
