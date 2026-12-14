# Реестр окружения
Исходные объекты фермы заданы в `src/farm.ts` и `src/house-furniture.ts`, леса в `createForest` из `src/night-maps.ts`. Примитивы заменяются для разнообразия силуэтов и материалов. У них нет отдельного файла. Новые детали заполняют пустые поверхности. Все новые статические GLB без анимаций лежат в `public/assets/models/rural/<имя>.glb`. Лицензия всех строк [Poly Haven CC0](https://polyhaven.com/license). Ссылки открывают карточки источников. Числа до оптимизации относятся к выбранной части набора.
 
|Назначение|Источник и имя|Треугольники до → после|Байт|Карта|Физика|
|---|---|---:|---:|---|---|
|Верстак / новый ключ|[adjustable_wrench](https://polyhaven.com/a/adjustable_wrench)|5390 → 1800|138320|Обе|Декор|
|Цилиндр / окрашенная бочка|[barrel_03](https://polyhaven.com/a/barrel_03)|1473 → 1473|82128|Ферма|Прежний объём|
|Верстак / ржавая банка|[can_rusted](https://polyhaven.com/a/can_rusted)|3520 → 1800|101596|Ферма|Декор|
|Склад / коробка|[cardboard_box_01](https://polyhaven.com/a/cardboard_box_01)|16952 → 1800|82596|Ферма|Декор|
|Сарай / новый шкаф с ящиками|[drawer_cabinet](https://polyhaven.com/a/drawer_cabinet)|26406 → 4537|261312|Ферма|Новый Box3|
|Подлесок / папоротник|[fern_02](https://polyhaven.com/a/fern_02)|784 → 349|35376|Лес|Декор|
|Голая земля / пучки травы|[grass_medium_01](https://polyhaven.com/a/grass_medium_01)|833 → 312|57552|Обе|Декор|
|Солярка и бензин / две интерактивные канистры|[metal_jerrycan_green](https://polyhaven.com/a/metal_jerrycan_green)|9636 → 1797|101212|Обе|Родитель предмета|
|Хлев / бидон|[metal_jug](https://polyhaven.com/a/metal_jug)|6040 → 1799|74940|Ферма|Декор|
|Мастерская / высокий табурет|[metal_stool_01](https://polyhaven.com/a/metal_stool_01)|8334 → 1800|98892|Ферма|Новый Box3|
|Икосаэдр / валун A|[namaqualand_boulder_02](https://polyhaven.com/a/namaqualand_boulder_02)|97964 → 1100|119364|Лес|Прежний объём|
|Икосаэдр / валун B|[namaqualand_boulder_03](https://polyhaven.com/a/namaqualand_boulder_03)|64826 → 1100|91976|Лес|Прежний объём|
|Склад / крашеный шкаф|[painted_wooden_cabinet](https://polyhaven.com/a/painted_wooden_cabinet)|2227 → 1799|120200|Ферма|Новый Box3|
|chair_A / стул в хлеву|[painted_wooden_chair_01](https://polyhaven.com/a/painted_wooden_chair_01)|724 → 724|86420|Ферма|Прежний объём|
|Мастерская / второй стул|[painted_wooden_chair_02](https://polyhaven.com/a/painted_wooden_chair_02)|1246 → 1246|86992|Ферма|Новый Box3|
|Склад / эмалированная кастрюля|[pot_enamel_01](https://polyhaven.com/a/pot_enamel_01)|11416 → 1800|87224|Ферма|Декор|
|Верстак / маслёнка|[small_oil_can_01](https://polyhaven.com/a/small_oil_can_01)|16746 → 1800|115684|Обе|Декор|
|Цилиндр / пень A|[tree_stump_01](https://polyhaven.com/a/tree_stump_01)|41046 → 1100|105568|Лес|Прежний объём|
|Цилиндр / пень B|[tree_stump_02](https://polyhaven.com/a/tree_stump_02)|62345 → 1098|94996|Лес|Прежний объём|
|Поилка / лейка|[watering_can_metal_01](https://polyhaven.com/a/watering_can_metal_01)|11837 → 1799|115208|Ферма|Декор|
|Склад / корзина|[wicker_basket_01](https://polyhaven.com/a/wicker_basket_01)|22276 → 1568|111752|Ферма|Декор|
|Цилиндр / винная бочка|[wine_barrel_01](https://polyhaven.com/a/wine_barrel_01)|10820 → 2498|184296|Ферма|Прежний объём|
|Цилиндр / клёпаная бочка|[wooden_barrels_01](https://polyhaven.com/a/wooden_barrels_01)|11184 → 2993|179088|Ферма|Прежний объём|
|Склад / стеллаж|[wooden_bookshelf_worn](https://polyhaven.com/a/wooden_bookshelf_worn)|10106 → 1800|125552|Ферма|Новый Box3|
|Хлев / ведро с ручкой|[wooden_bucket_01](https://polyhaven.com/a/wooden_bucket_01)|5116 → 1800|117640|Ферма|Декор|
|Поилка / низкое ведро|[wooden_bucket_02](https://polyhaven.com/a/wooden_bucket_02)|7252 → 1799|120868|Ферма|Декор|
|Склад / ящик|[wooden_crate_01](https://polyhaven.com/a/wooden_crate_01)|6576 → 1800|109776|Обе|Декор|
|Мастерская / фонарь|[wooden_lantern_01](https://polyhaven.com/a/wooden_lantern_01)|8321 → 1836|152332|Обе|Декор|
|Склад / табурет|[wooden_stool_01](https://polyhaven.com/a/wooden_stool_01)|10946 → 1800|115492|Ферма|Новый Box3|
|table_small / стол|[wooden_table_02](https://polyhaven.com/a/wooden_table_02)|196 → 196|50844|Обе|Прежний объём|

## Дополнительный отбор после осмотра сцен

|Назначение|Источник и имя|Треугольники до → после|Байт|Карта|Физика|
|---|---|---:|---:|---|---|
|Мешок|[compost_bag_02](https://polyhaven.com/a/compost_bag_02)|12096 → 1799|95784|Ферма|Новый Box3|
|Ствол|[dead_tree_trunk_02](https://polyhaven.com/a/dead_tree_trunk_02)|83128 → 1798|132840|Лес|Секции вдоль ствола|
|Ножовка|[handsaw_wood](https://polyhaven.com/a/handsaw_wood)|2548 → 1800|126412|Ферма|Декор|
|Лопата|[rusted_spade_01](https://polyhaven.com/a/rusted_spade_01)|11436 → 1800|97880|Ферма|Декор|
|Куст|[shrub_03](https://polyhaven.com/a/shrub_03)|2385 → 246|51612|Лес|Декор|
|Стол|[small_wooden_table_01](https://polyhaven.com/a/small_wooden_table_01)|3410 → 1799|82040|Лес|Прежний объём|
|Крыса|[street_rat](https://polyhaven.com/a/street_rat)|57216 → 1799|93888|Ферма|Декор|
|Керосинка|[vintage_oil_lamp](https://polyhaven.com/a/vintage_oil_lamp)|7208 → 1803|114388|Ферма|Декор|
|Миска|[wooden_bowl_01](https://polyhaven.com/a/wooden_bowl_01)|14122 → 1800|78672|Ферма|Декор|
|Метла|[wooden_broom](https://polyhaven.com/a/wooden_broom)|14258 → 2643|244844|Ферма|Декор|
|Доска|[wooden_cutting_board](https://polyhaven.com/a/wooden_cutting_board)|3520 → 1800|106908|Ферма|Декор|
|Стремянка|[wooden_ladder_02](https://polyhaven.com/a/wooden_ladder_02)|6126 → 1800|117620|Ферма|Новый Box3|
|Ложка|[wooden_spoon](https://polyhaven.com/a/wooden_spoon)|6576 → 1800|73368|Ферма|Декор|
