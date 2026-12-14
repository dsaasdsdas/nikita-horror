# Реестр ассетов Nikita Horror

Модели и текстуры в списке опубликованы под [CC0](https://polyhaven.com/license).

| Статус | Ассет | Назначение | Формат и оптимизация |
| --- | --- | --- | --- |
| Подключён, файлы импортированы | [Wooden Crate 02](https://polyhaven.com/a/wooden_crate_02) | Двор фермы, ящик у подхода к сенной постройке | glTF 2.0, 5 176 треугольников, две части, 2 236 220 байт. Три JPEG 1K для базового цвета, нормалей и упакованных AO/roughness/metallic. |
| Кандидат | [Wooden Barrels 01](https://polyhaven.com/a/wooden_barrels_01) | Ферма, одна или две бочки у сарая | glTF доступен. В исходном наборе 33 тыс. треугольников, поэтому сначала выделить нужные бочки и проверить LOD. |
| Кандидат | [Adjustable Wrench](https://polyhaven.com/a/adjustable_wrench) | Инструмент рядом с верстаком на ферме и в мастерской дома | Проверить вариант glTF 1K и размер модели. |
| Кандидат | [Wooden Table 02](https://polyhaven.com/a/wooden_table_02) | Кухня двухэтажного дома | Проверить вариант glTF 1K, высоту столешницы и проходы вокруг. |
| Кандидат | [Painted Wooden Sofa](https://polyhaven.com/a/painted_wooden_sofa) | Гостиная дома | Проверить размер glTF и бюджет текстур, подготовить отдельную коллизию. |
| Кандидат | [Namaqualand Boulder 02](https://polyhaven.com/a/namaqualand_boulder_02) и [03](https://polyhaven.com/a/namaqualand_boulder_03) | Разные силуэты валунов на лесной тропе | Проверить упрощённые сетки и профили текстур; сохранить границы укрытия на всех пресетах. |
| Кандидат | [Tree Stump 01](https://polyhaven.com/a/tree_stump_01) и [02](https://polyhaven.com/a/tree_stump_02) | Пни у лесопилки и бурелома | Проверить 1K и рассмотреть инстансинг по каждой модели. |
| Кандидат | [Rock Boulder Cracked](https://polyhaven.com/a/rock_boulder_cracked) | Дополнительный материал для скалистой поверхности | Текстура, требует отдельной геометрии. Оценить оттенок под холодным светом леса. |

## Импорт ящика

`node scripts/import-polyhaven-crate.mjs` сохраняет комплект в `public/assets/models/wooden_crate_02/`. Каждый файл сверяется по размеру и контрольной сумме из [манифеста Poly Haven](https://api.polyhaven.com/files/wooden_crate_02). В браузере Vite обслуживает локальные файлы модели и текстур. Скрипт запускается отдельно от сборки.

Кандидаты проверены по каталогу, кроме текстуры, которая проверена по API информации об ассете. Размеры игровых коллизий, визуальное соответствие и производительность кандидатов требуют проверки после импорта.

## 10
Mint free-3d-models, CC0, https://github.com/mintdotgg/free-3d-models — pallet-jack, red-metal-toolbox, vintage-wooden-radio, fishing-reel, ship-anchor, low-poly-camping-lantern, wooden-shipping-pallet. Optimized GLB copies.
Audio supplied by project owner for this build. Radio excerpts one/two, full three, milk, loss, audio extracted from replika.ogg. Radio dialogue synthesized using Piper ru_RU-denis-medium (https://huggingface.co/rhasspy/piper-voices/tree/main/ru/ru_RU/denis/medium). No voice model distributed.
