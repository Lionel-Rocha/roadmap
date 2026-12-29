package roadmap.src.services;

import org.springframework.stereotype.Service;
import roadmap.src.exceptions.BossException;
import roadmap.src.exceptions.LifeAreaException;
import roadmap.src.models.Boss;
import roadmap.src.models.Status;
import roadmap.src.repositories.BossRepository;
import roadmap.src.repositories.LifeAreaRepository;

import java.util.List;
import java.util.UUID;

@Service
public class BossService {

    private final BossRepository bossRepository;
    private final LifeAreaRepository lifeAreaRepository;

    public BossService(BossRepository bossRepository, LifeAreaRepository lifeAreaRepository) {
        this.bossRepository = bossRepository;
        this.lifeAreaRepository = lifeAreaRepository;
    }

    public Boss create(UUID lifeAreaId, String name, String description) {
        lifeAreaRepository.findById(lifeAreaId)
                .orElseThrow(() -> new LifeAreaException("Área não encontrada."));
        if (name == null || name.isBlank()) {
            throw new BossException("O nome do boss é obrigatório.");
        }

        Boss boss = new Boss(lifeAreaId, name.trim(), description, Status.ACTIVE);
        return bossRepository.save(boss);
    }

    public Boss read(UUID bossId) {
        return bossRepository.findById(bossId)
                .orElseThrow(() -> new BossException.BossNotFoundException("Boss não encontrado."));
    }

    public Boss updateInformation(UUID bossId, String name, String description) {
        Boss boss = read(bossId);
        if (name != null && !name.isBlank()) {
            boss.setName(name.trim());
        }
        if (description != null) {
            boss.setDescription(description.trim());
        }
        return bossRepository.save(boss);
    }

    public void delete(UUID bossId) {
        Boss boss = read(bossId);
        bossRepository.delete(boss);
    }

    public List<Boss> listAllFromLifeArea(UUID lifeAreaId) {
        return bossRepository.findAllByLifeAreaId(lifeAreaId);
    }
}
