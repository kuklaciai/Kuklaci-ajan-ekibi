# Kuklaci Ajan Ekibi

![Kuklacı Ajan Ekibi: yönetici, usta, işçi, denetçi](gorseller/kapak.png)

Tek yapay zeka yerine küçük bir ekip kurmak için hazır şablonlar. Claude Code yönetir, gerekince işi alt ajanlara veya Codex'e verir.

**[Kuruluma geç](#kurulum)** · [Ekip kuralı](EKIP-KURALI.md) · [Ajan dosyaları](agents) · [YouTube](https://www.youtube.com/@kuklaciai)

Claude Code &nbsp;|&nbsp; Codex isteğe bağlı &nbsp;|&nbsp; [MIT lisansı](LICENSE)

## Ekip mantığı

Her ajanın işi ayrıdır. Biri planlar, biri yapar, biri kontrol eder.

| Rol | Ne yapar | Hangi model |
|---|---|---|
| Yönetici | Planlar, böler, son kararı verir | En güçlü modelin |
| Usta | Zor parçayı yapar | Güçlü model |
| İşçi | Basit ve tekrarlı işi yapar | Hızlı ve ucuz model |
| Denetçi | Hata arar, hiçbir şeyi değiştirmez | Güçlü model, temiz gözle |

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
