// 剑生成系统
const SWORD_PARTS = {
    prefix: ["碎星", "寒光", "龙吟", "炎舞", "风切", "月影", "霜华", "雷鸣", "翠纹", "紫电"],
    type: ["剑", "刀", "利刃", "刃", "锋"],
    suffix: ["碎片", "之魂", "之心", "的意志", "之痕"]
};

const SWORD_SHAPES = [
    { name: "直剑", style: "straight" },
    { name: "弯刀", style: "curved" },
    { name: "太刀", style: "katana" },
    { name: "短刃", style: "dagger" }
];

// 生成剑
function generateSword(materialKeys) {
    // 随机选择名称部件
    const prefix = SWORD_PARTS.prefix[Math.floor(Math.random() * SWORD_PARTS.prefix.length)];
    const type = SWORD_PARTS.type[Math.floor(Math.random() * SWORD_PARTS.type.length)];
    const suffix = SWORD_PARTS.suffix[Math.floor(Math.random() * SWORD_PARTS.suffix.length)];
    const shape = SWORD_SHAPES[Math.floor(Math.random() * SWORD_SHAPES.length)];

    // 获取主要材料的颜色（使用最高稀有度的材料）
    const mainMaterial = getMainMaterial(materialKeys);
    const materialColor = mainMaterial.color;

    // 计算属性
    const sharpness = calculateSharpness(materialKeys);
    const durability = calculateDurability(materialKeys);
    const specialEffect = getSpecialEffect(materialKeys);

    return {
        name: `${prefix}${type}${suffix}`,
        shape: shape,
        materialKeys: materialKeys,
        materialColor: materialColor,
        sharpness: sharpness,
        durability: durability,
        specialEffect: specialEffect,
        createdAt: Date.now()
    };
}

// 获取主要材料（稀有度最高的）
function getMainMaterial(materialKeys) {
    let maxRarity = 0;
    let mainMaterial = MATERIALS.iron;

    materialKeys.forEach(key => {
        const material = MATERIALS[key];
        if (material.rarity > maxRarity) {
            maxRarity = material.rarity;
            mainMaterial = material;
        }
    });

    return mainMaterial;
}

// 计算锋利度
function calculateSharpness(materialKeys) {
    let total = 0;
    materialKeys.forEach(key => {
        total += MATERIALS[key].sharpness || 5;
    });
    return Math.floor(total / materialKeys.length * 10);
}

// 计算耐久度
function calculateDurability(materialKeys) {
    let total = 0;
    materialKeys.forEach(key => {
        total += MATERIALS[key].durability || 5;
    });
    return Math.floor(total / materialKeys.length * 10);
}

// 获取特殊效果
function getSpecialEffect(materialKeys) {
    let effects = [];
    materialKeys.forEach(key => {
        if (MATERIALS[key].effect) {
            effects.push(MATERIALS[key].effect);
        }
    });

    if (effects.length > 0) {
        return effects[Math.floor(Math.random() * effects.length)];
    }
    return null;
}