// 铸剑工坊 - 游戏主逻辑

// 游戏状态管理
const GAME_STATES = {
    IDLE: 'idle',
    SELECTING: 'selecting',
    SMELTING: 'smelting',
    FORGING: 'forging',
    COMPLETE: 'complete'
};

let currentState = GAME_STATES.IDLE;
let currentMaterials = [];
let currentSword = null;

// 初始化游戏
function initGame() {
    renderMaterialSelection();
}

// 渲染材料选择界面
function renderMaterialSelection() {
    currentState = GAME_STATES.SELECTING;
    const stage = document.getElementById('game-stage');

    stage.innerHTML = `
        <div class="card fade-in">
            <h2 class="title">选择材料</h2>
            <div class="materials-grid" id="materials-grid"></div>
            <div style="text-align: center; margin-top: 20px;">
                <button class="btn btn-primary" id="start-forge-btn" disabled>开始铸造</button>
            </div>
        </div>
    `;

    const grid = document.getElementById('materials-grid');
    MATERIAL_KEYS.forEach(key => {
        const material = MATERIALS[key];
        const item = document.createElement('div');
        item.className = 'material-item';
        item.dataset.materialId = key;
        item.innerHTML = `
            <div class="material-icon" style="background: ${material.color}"></div>
            <div class="material-name">${material.name}</div>
            <div class="material-rarity">${'★'.repeat(material.rarity)}</div>
        `;
        item.addEventListener('click', () => handleMaterialSelect(key, item));
        grid.appendChild(item);
    });

    document.getElementById('start-forge-btn').addEventListener('click', startForge);
}

// 处理材料选择
function handleMaterialSelect(materialId, element) {
    element.classList.toggle('selected');

    if (element.classList.contains('selected')) {
        if (!currentMaterials.includes(materialId)) {
            currentMaterials.push(materialId);
        }
    } else {
        currentMaterials = currentMaterials.filter(m => m !== materialId);
    }

    const btn = document.getElementById('start-forge-btn');
    btn.disabled = currentMaterials.length === 0;
}

// 开始铸造 - 进入熔炼阶段
function startForge() {
    if (currentMaterials.length === 0) return;

    currentState = GAME_STATES.SMELTING;
    renderSmeltingUI();
}

// 渲染熔炼界面
function renderSmeltingUI() {
    const stage = document.getElementById('game-stage');

    stage.innerHTML = `
        <div class="card fade-in">
            <h2 class="title">🔥 熔炼阶段</h2>
            <div class="forge-area">
                <div class="furnace">
                    <div class="furnace-fire" id="furnace-fire"></div>
                    <div class="furnace-glow" id="furnace-glow"></div>
                </div>
                <div class="temperature-display">
                    <span>温度: </span>
                    <span class="temperature-value" id="temp-value">0</span>°
                </div>
                <div class="progress-container">
                    <div class="progress-bar fire" id="smelt-progress" style="width: 0%"></div>
                </div>
                <div class="action-area">
                    <button class="btn btn-primary" id="stoke-btn">🔥 添柴加热</button>
                </div>
                <p style="margin-top: 16px; color: var(--text-light); font-size: 0.9rem;">
                    点击"添柴加热"保持温度在 60-80 度之间
                </p>
            </div>
        </div>
    `;

    // 初始化熔炼状态
    temperature = 0;
    smeltProgress = 0;

    // 启动温度循环
    startTemperatureTick();

    // 绑定点击事件
    document.getElementById('stoke-btn').addEventListener('click', handleStoke);
}

// 温度循环
let temperatureInterval;

function startTemperatureTick() {
    temperatureInterval = setInterval(() => {
        if (currentState !== GAME_STATES.SMELTING) {
            clearInterval(temperatureInterval);
            return;
        }

        // 温度自然下降
        temperature = Math.max(0, temperature - 1);

        // 检查温度范围奖励进度
        if (temperature >= 60 && temperature <= 80) {
            smeltProgress = Math.min(100, smeltProgress + 0.5);
        }

        updateSmeltUI();

        // 检查完成
        if (smeltProgress >= 100) {
            clearInterval(temperatureInterval);
            setTimeout(() => startForging(), 500);
        }
    }, 100);
}

// 更新熔炼界面
function updateSmeltUI() {
    const tempValue = document.getElementById('temp-value');
    const progressBar = document.getElementById('smelt-progress');
    const fire = document.getElementById('furnace-fire');
    const glow = document.getElementById('furnace-glow');

    tempValue.textContent = Math.floor(temperature);
    progressBar.style.width = `${smeltProgress}%`;

    // 火焰强度基于温度
    const fireIntensity = Math.min(100, temperature);
    fire.style.opacity = 0.3 + (fireIntensity / 100) * 0.7;
    glow.style.opacity = temperature / 100;

    // 温度颜色变化
    if (temperature >= 60 && temperature <= 80) {
        tempValue.style.color = 'var(--success)';
    } else if (temperature > 80) {
        tempValue.style.color = 'var(--danger)';
    } else {
        tempValue.style.color = 'var(--fire)';
    }
}

// 添柴加热
function handleStoke() {
    temperature = Math.min(100, temperature + 20);

    // 添加反馈效果
    const btn = document.getElementById('stoke-btn');
    btn.classList.add('shake');
    setTimeout(() => btn.classList.remove('shake'), 300);

    updateSmeltUI();
}

// 开始锻造阶段
function startForging() {
    currentState = GAME_STATES.FORGING;
    clearInterval(temperatureInterval);

    const stage = document.getElementById('game-stage');

    stage.innerHTML = `
        <div class="card fade-in">
            <h2 class="title">⚒ 锻造阶段</h2>
            <div class="forge-area">
                <div class="furnace">
                    <div class="furnace-fire" style="opacity: 0.5; height: 40%;"></div>
                    <div class="furnace-glow" style="opacity: 0.3;"></div>
                </div>
                <div class="progress-container">
                    <div class="progress-bar forge" id="forge-progress" style="width: 0%"></div>
                </div>
                <div class="action-area">
                    <button class="strike-btn" id="strike-btn">⚒ 锤打</button>
                </div>
                <p style="margin-top: 16px; color: var(--text-light); font-size: 0.9rem;">
                    快速点击"锤打"完成锻造！
                </p>
            </div>
        </div>
    `;

    forgeProgress = 0;

    document.getElementById('strike-btn').addEventListener('click', handleStrike);
}

// 锤打操作
function handleStrike() {
    forgeProgress = Math.min(100, forgeProgress + 8 + Math.random() * 7);

    const progressBar = document.getElementById('forge-progress');
    progressBar.style.width = `${forgeProgress}%`;

    // 点击反馈
    const btn = document.getElementById('strike-btn');
    btn.classList.add('shake');
    setTimeout(() => btn.classList.remove('shake'), 150);

    if (forgeProgress >= 100) {
        setTimeout(() => completeForging(), 500);
    }
}

// 完成锻造
function completeForging() {
    currentState = GAME_STATES.COMPLETE;

    // 生成剑
    currentSword = generateSword(currentMaterials);

    // 保存剑
    saveSword(currentSword);

    // 渲染剑展示
    renderSwordDisplay(currentSword);
}

// 渲染剑展示界面
function renderSwordDisplay(sword) {
    const stage = document.getElementById('game-stage');

    const specialEffectHTML = sword.specialEffect
        ? `<div class="special-effect">${sword.specialEffect}</div>`
        : '';

    stage.innerHTML = `
        <div class="card fade-in">
            <h2 class="title">✨ 铸造完成 ✨</h2>
            <div class="sword-display">
                <div class="sword-visual">
                    <div class="sword-shape" style="background: linear-gradient(90deg, ${sword.materialsColor}88, ${sword.materialsColor}, ${sword.materialsColor}88);">
                        <div class="sword-handle"></div>
                    </div>
                </div>
                <div class="sword-name">${sword.name}</div>
                <div class="sword-attr">
                    <div class="attr-item">
                        <div class="attr-label">锋利度</div>
                        <div class="attr-value">${sword.sharpness}</div>
                    </div>
                    <div class="attr-item">
                        <div class="attr-label">耐久度</div>
                        <div class="attr-value">${sword.durability}</div>
                    </div>
                </div>
                ${specialEffectHTML}
                <div style="margin-top: 24px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                    <button class="btn btn-primary" id="forge-again-btn">再铸一把</button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('forge-again-btn').addEventListener('click', () => {
        currentMaterials = [];
        currentSword = null;
        forgeProgress = 0;
        smeltProgress = 0;
        temperature = 0;
        renderMaterialSelection();
    });
}

// 保存剑到本地存储
function saveSword(sword) {
    const swords = JSON.parse(localStorage.getItem('swords') || '[]');
    swords.push(sword);
    localStorage.setItem('swords', JSON.stringify(swords));
}

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', initGame);