// 材料数据
const MATERIALS = {
    iron: {
        name: "铁矿石",
        color: "#8B8B8B",
        rarity: 1,
        description: "常见的金属材料",
        sharpness: 5,
        durability: 5
    },
    copper: {
        name: "铜矿",
        color: "#B87333",
        rarity: 1,
        description: "易于加工的金属",
        sharpness: 4,
        durability: 6
    },
    silver: {
        name: "银矿",
        color: "#C0C0C0",
        rarity: 2,
        description: "带有神秘光泽的金属",
        sharpness: 6,
        durability: 5
    },
    gold: {
        name: "金矿",
        color: "#FFD700",
        rarity: 2,
        description: "珍贵的金属材料",
        sharpness: 5,
        durability: 8
    },
    coldIron: {
        name: "寒铁",
        color: "#6B8E9E",
        rarity: 3,
        description: "来自极北之地的特殊金属",
        sharpness: 8,
        durability: 7
    },
    starOre: {
        name: "星矿",
        color: "#9B59B6",
        rarity: 4,
        description: "蕴含星光的稀有矿石",
        sharpness: 9,
        durability: 6,
        effect: "星光祝福"
    },
    dragonCrystal: {
        name: "龙晶",
        color: "#E74C3C",
        rarity: 5,
        description: "传说中蕴含龙之力量的晶体",
        sharpness: 10,
        durability: 10,
        effect: "龙魂之力"
    }
};

const MATERIAL_KEYS = Object.keys(MATERIALS);