namespace SiteJenskaiaEnergia.Services;

public record MemeItem(string Title, string Caption, string ImageUrl);

public static class MemeCatalog
{
    /// <summary>Публичные изображения с Викисклада / Википедии (свободные лицензии).</summary>
    public static IReadOnlyList<MemeItem> All { get; } =
    [
        new(
            "Доге",
            "Когда всё понял, но продолжаешь быть милым пёсиком.",
            "https://upload.wikimedia.org/wikipedia/en/5/5f/Original_Doge_meme.jpg"
        ),
        new(
            "Дрейк",
            "Нет — суетиться. Да — женская энергия и чай.",
            "https://upload.wikimedia.org/wikipedia/en/c/cb/Drake_hotline_bling.png"
        ),
        new(
            "Всё нормально",
            "Когда горит дедлайн, но ты в потоке.",
            "https://upload.wikimedia.org/wikipedia/en/8/8f/Dog_in_burning_room.png"
        ),
        new(
            "Отвлечённый парень",
            "Слева — хаос. Справа — ты выбираешь себя.",
            "https://upload.wikimedia.org/wikipedia/en/6/6e/Distracted_boyfriend_meme.jpg"
        ),
        new(
            "Success Kid",
            "Маленькая победа, которая спасла день.",
            "https://upload.wikimedia.org/wikipedia/en/f/f5/SuccessKid.jpg"
        ),
        new(
            "Женщина и кот",
            "Когда объясняешь чувства, а логика смотрит как кот.",
            "https://upload.wikimedia.org/wikipedia/en/1/11/Woman_Yelling_at_a_Cat_meme.jpg"
        ),
        new(
            "Me Gusta",
            "Когда странная ситуация, а тебе заходит.",
            "https://upload.wikimedia.org/wikipedia/commons/4/4d/Me_Gusta_Face.png"
        ),
        new(
            "Bad Luck Brian",
            "Когда всё по плану… плану вселенской иронии.",
            "https://upload.wikimedia.org/wikipedia/en/d/d9/Bad_Luck_Brian.jpg"
        ),
    ];
}
