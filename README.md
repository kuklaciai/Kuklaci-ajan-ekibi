# Kuklaci Ajan Ekibi

Tek yapay zeka yerine küçük bir ekip kurmak için hazır şablonlar. Claude Code yönetir, gerekince işi alt ajanlara veya Codex'e verir.

## Ekip mantığı

Takım oyunu gibi düşün. Herkes aynı rolü seçerse maç kaybedilir.

| Rol | Oyundaki karşılığı | Ne yapar | Hangi model |
|---|---|---|---|
| Yönetici | Takım kaptanı | Planlar, böler, son kararı verir | En güçlü modelin |
| Usta | Ana hasar karakteri | Zor parçayı yapar | Güçlü model |
| İşçi | Kaynak toplayan | Basit ve tekrarlı işi yapar | Hızlı ve ucuz model |
| Denetçi | Destek | Hata arar, hiçbir şeyi değiştirmez | Güçlü model, temiz gözle |

## Kurulum

1. `agents` klasöründeki dosyaları `~/.claude/agents/` içine kopyala. Yalnız bir projede kullanacaksan projenin `.claude/agents/` klasörüne koy.
2. [EKIP-KURALI.md](EKIP-KURALI.md) metnini `CLAUDE.md` dosyana ekle ve kendine göre değiştir.
3. Claude Code'u yeniden aç ve dene:

```text
Bu klasördeki hataları denetci ajanına buldur. Hiçbir dosyayı değiştirme.
```

`codex` ajanı için Codex CLI kurulu ve giriş yapılmış olmalı. Yoksa o dosyayı kopyalama.

## İsteğe bağlı: ajanları birbirine danıştır

`ekip-mcp.mjs`, Codex'in Claude'a, Claude'un Codex'e yalnız metinle soru sormasını sağlayan küçük bir MCP sunucusudur. Windows içindir.

```powershell
claude mcp add kuklaci-ekip -- node "KLASOR_YOLU/ekip-mcp.mjs"
codex mcp add kuklaci-ekip -- node "KLASOR_YOLU/ekip-mcp.mjs"
```

## Ne zaman gerekmez?

- Tek dosyalık, beş dakikalık işlerde. Ekip kurmak işin kendisinden pahalıya gelir.
- Parçalar birbirine bağlıysa. İki ajan aynı dosyayı değiştirirse birbirini bozar.
- Kotan azsa. Her ajan kendi bağlamını okur ve kotandan yer.

Lisans: MIT
