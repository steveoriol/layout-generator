import './style.css';

// Layout Templates
const layoutTemplates = {
  'card-grid': generateCardGrid,
  'sidebar-content': generateSidebarContent,
  'holy-grail': generateHolyGrail,
  'masonry': generateMasonry,
  'dashboard': generateDashboard,
  'article': generateArticle,
  'gallery': generateGallery,
  'pricing': generatePricing,
};

// Container Query breakpoints (in pixels)
const CQ_BREAKPOINTS = {
  xs: 320,
  sm: 384,
  md: 448,
  lg: 512,
  xl: 576,
  '2xl': 672,
  '3xl': 768,
  '4xl': 896,
  '5xl': 1024,
};

// State
let currentConfig = {
  layoutType: 'card-grid',
  enableCQ: true,
  containerName: 'card',
  colsMobile: 1,
  colsMd: 2,
  colsLg: 3,
  gap: 4,
  itemCount: 6,
  padding: 4,
  rounded: 'lg',
  shadow: 'md',
};

// DOM Elements
const elements = {
  layoutType: document.getElementById('layoutType'),
  enableCQ: document.getElementById('enableCQ'),
  containerName: document.getElementById('containerName'),
  colsMobile: document.getElementById('colsMobile'),
  colsMd: document.getElementById('colsMd'),
  colsLg: document.getElementById('colsLg'),
  gap: document.getElementById('gap'),
  itemCount: document.getElementById('itemCount'),
  padding: document.getElementById('padding'),
  rounded: document.getElementById('rounded'),
  shadow: document.getElementById('shadow'),
  previewContainer: document.getElementById('previewContainer'),
  codeOutput: document.getElementById('codeOutput'),
  previewWidth: document.getElementById('previewWidth'),
  widthValue: document.getElementById('widthValue'),
  copyBtn: document.getElementById('copyBtn'),
  resetBtn: document.getElementById('resetBtn'),
  tabPreview: document.getElementById('tabPreview'),
  tabCode: document.getElementById('tabCode'),
  previewPanel: document.getElementById('previewPanel'),
  codePanel: document.getElementById('codePanel'),
  toast: document.getElementById('toast'),
};

// Initialize
function init() {
  bindEvents();
  updatePreview();
}

// Bind Events
function bindEvents() {
  // Config inputs
  Object.keys(elements).forEach(key => {
    const el = elements[key];
    if (el && (el.tagName === 'INPUT' || el.tagName === 'SELECT')) {
      el.addEventListener('change', handleConfigChange);
      el.addEventListener('input', handleConfigChange);
    }
  });

  // Preview width slider
  elements.previewWidth.addEventListener('input', (e) => {
    const width = e.target.value;
    elements.widthValue.textContent = `${width}px`;
    elements.previewContainer.style.width = `${width}px`;
  });

  // Copy button
  elements.copyBtn.addEventListener('click', copyCode);

  // Reset button
  elements.resetBtn.addEventListener('click', resetConfig);

  // Tabs
  elements.tabPreview.addEventListener('click', () => switchTab('preview'));
  elements.tabCode.addEventListener('click', () => switchTab('code'));
}

// Handle config changes
function handleConfigChange(e) {
  const { id, value, type, checked } = e.target;
  currentConfig[id] = type === 'checkbox' ? checked : (type === 'number' ? parseInt(value) : value);
  updatePreview();
}

// Update preview and code
function updatePreview() {
  const generator = layoutTemplates[currentConfig.layoutType];
  if (generator) {
    const { html, code } = generator(currentConfig);
    elements.previewContainer.innerHTML = html;
    elements.codeOutput.innerHTML = highlightCode(code);
  }
}

// Switch tabs
function switchTab(tab) {
  if (tab === 'preview') {
    elements.previewPanel.classList.remove('hidden');
    elements.codePanel.classList.add('hidden');
    elements.tabPreview.classList.add('border-cyan-500', 'text-cyan-400');
    elements.tabPreview.classList.remove('border-transparent', 'text-slate-400');
    elements.tabCode.classList.remove('border-cyan-500', 'text-cyan-400');
    elements.tabCode.classList.add('border-transparent', 'text-slate-400');
  } else {
    elements.previewPanel.classList.add('hidden');
    elements.codePanel.classList.remove('hidden');
    elements.tabCode.classList.add('border-cyan-500', 'text-cyan-400');
    elements.tabCode.classList.remove('border-transparent', 'text-slate-400');
    elements.tabPreview.classList.remove('border-cyan-500', 'text-cyan-400');
    elements.tabPreview.classList.add('border-transparent', 'text-slate-400');
  }
}

// Copy code to clipboard
async function copyCode() {
  const generator = layoutTemplates[currentConfig.layoutType];
  if (generator) {
    const { code } = generator(currentConfig);
    await navigator.clipboard.writeText(code);
    showToast();
  }
}

// Show toast notification
function showToast() {
  elements.toast.classList.remove('translate-y-20', 'opacity-0');
  setTimeout(() => {
    elements.toast.classList.add('translate-y-20', 'opacity-0');
  }, 2000);
}

// Reset configuration
function resetConfig() {
  currentConfig = {
    layoutType: 'card-grid',
    enableCQ: true,
    containerName: 'card',
    colsMobile: 1,
    colsMd: 2,
    colsLg: 3,
    gap: 4,
    itemCount: 6,
    padding: 4,
    rounded: 'lg',
    shadow: 'md',
  };
  
  // Update form values
  elements.layoutType.value = currentConfig.layoutType;
  elements.enableCQ.checked = currentConfig.enableCQ;
  elements.containerName.value = currentConfig.containerName;
  elements.colsMobile.value = currentConfig.colsMobile;
  elements.colsMd.value = currentConfig.colsMd;
  elements.colsLg.value = currentConfig.colsLg;
  elements.gap.value = currentConfig.gap;
  elements.itemCount.value = currentConfig.itemCount;
  elements.padding.value = currentConfig.padding;
  elements.rounded.value = currentConfig.rounded;
  elements.shadow.value = currentConfig.shadow;
  
  updatePreview();
}

// Syntax highlighting for code
function highlightCode(code) {
  return code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/(class=")([^"]+)(")/g, '<span class="token-attr">$1</span><span class="token-class">$2</span><span class="token-attr">$3</span>')
    .replace(/(&lt;\/?)([\w-]+)/g, '$1<span class="token-tag">$2</span>')
    .replace(/(@container\/[\w-]+)/g, '<span class="token-class">$1</span>');
}

// Helper functions
function getRoundedClass(rounded) {
  return rounded === 'none' ? '' : `rounded-${rounded}`;
}

function getShadowClass(shadow) {
  return shadow === 'none' ? '' : `shadow-${shadow}`;
}

function getContainerClasses(config) {
  if (!config.enableCQ) return '';
  return `cq-container`;
}

function getResponsiveGridClasses(config) {
  if (config.enableCQ) {
    return `cq-grid-${config.colsMobile} cq-md:grid-${config.colsMd} cq-lg:grid-${config.colsLg}`;
  }
  return `grid grid-cols-${config.colsMobile} md:grid-cols-${config.colsMd} lg:grid-cols-${config.colsLg}`;
}

function getCodeContainerClasses(config) {
  if (!config.enableCQ) return '';
  return `@container/${config.containerName}`;
}

function getCodeResponsiveGridClasses(config) {
  if (config.enableCQ) {
    return `grid grid-cols-${config.colsMobile} @md/${config.containerName}:grid-cols-${config.colsMd} @lg/${config.containerName}:grid-cols-${config.colsLg}`;
  }
  return `grid grid-cols-${config.colsMobile} md:grid-cols-${config.colsMd} lg:grid-cols-${config.colsLg}`;
}

// Layout Generators

function generateCardGrid(config) {
  const containerClass = getContainerClasses(config);
  const gridClasses = getResponsiveGridClasses(config);
  const codeContainerClass = getCodeContainerClasses(config);
  const codeGridClasses = getCodeResponsiveGridClasses(config);
  const roundedClass = getRoundedClass(config.rounded);
  const shadowClass = getShadowClass(config.shadow);
  
  let items = '';
  let itemsCode = '';
  
  for (let i = 1; i <= config.itemCount; i++) {
    const itemHtml = `
      <div class="bg-gradient-to-br from-slate-700 to-slate-800 ${roundedClass} ${shadowClass} p-${config.padding} hover:scale-105 transition-transform">
        <div class="aspect-video bg-slate-600 ${roundedClass} mb-3"></div>
        <h3 class="font-semibold text-white mb-2">Carte ${i}</h3>
        <p class="text-slate-400 text-sm">Description de la carte avec du contenu exemple.</p>
      </div>`;
    items += itemHtml;
    itemsCode += `  <div class="bg-white ${roundedClass} ${shadowClass} p-${config.padding} hover:scale-105 transition-transform">
    <div class="aspect-video bg-gray-200 ${roundedClass} mb-3"></div>
    <h3 class="font-semibold text-gray-900 mb-2">Carte ${i}</h3>
    <p class="text-gray-600 text-sm">Description de la carte.</p>
  </div>\n`;
  }

  const html = `
    <div class="${containerClass}">
      <div class="${gridClasses} gap-${config.gap}">
        ${items}
      </div>
    </div>`;

  const code = `<!-- Container avec Container Queries -->
<div class="${codeContainerClass}">
  <!-- Grille responsive basée sur la taille du container -->
  <div class="${codeGridClasses} gap-${config.gap}">
${itemsCode}  </div>
</div>`;

  return { html, code };
}

function generateSidebarContent(config) {
  const containerClass = getContainerClasses(config);
  const codeContainerClass = getCodeContainerClasses(config);
  const roundedClass = getRoundedClass(config.rounded);
  const shadowClass = getShadowClass(config.shadow);
  
  const flexDirection = config.enableCQ 
    ? `flex-col cq-md:flex-row`
    : 'flex-col md:flex-row';
  
  const sidebarWidth = config.enableCQ
    ? `w-full cq-md:w-64`
    : 'w-full md:w-64';

  const codeFlexDirection = config.enableCQ 
    ? `flex-col @md/${config.containerName}:flex-row`
    : 'flex-col md:flex-row';
  
  const codeSidebarWidth = config.enableCQ
    ? `w-full @md/${config.containerName}:w-64`
    : 'w-full md:w-64';

  const html = `
    <div class="${containerClass}">
      <div class="flex ${flexDirection} gap-${config.gap}">
        <aside class="${sidebarWidth} bg-gradient-to-b from-slate-700 to-slate-800 ${roundedClass} ${shadowClass} p-${config.padding}">
          <h2 class="font-bold text-white mb-4">Navigation</h2>
          <nav class="space-y-2">
            <a href="#" class="block px-3 py-2 ${roundedClass} bg-cyan-600 text-white">Accueil</a>
            <a href="#" class="block px-3 py-2 ${roundedClass} text-slate-300 hover:bg-slate-600">Produits</a>
            <a href="#" class="block px-3 py-2 ${roundedClass} text-slate-300 hover:bg-slate-600">Services</a>
            <a href="#" class="block px-3 py-2 ${roundedClass} text-slate-300 hover:bg-slate-600">Contact</a>
          </nav>
        </aside>
        <main class="flex-1 bg-gradient-to-br from-slate-700 to-slate-800 ${roundedClass} ${shadowClass} p-${config.padding}">
          <h1 class="text-2xl font-bold text-white mb-4">Contenu Principal</h1>
          <p class="text-slate-300 mb-4">Ce layout s'adapte automatiquement à la taille du container parent. Sur les petits containers, la sidebar passe au-dessus du contenu.</p>
          <p class="text-slate-400">Les Container Queries permettent de créer des composants vraiment modulaires qui s'adaptent à leur contexte.</p>
        </main>
      </div>
    </div>`;

  const code = `<!-- Layout Sidebar + Contenu avec Container Queries -->
<div class="${codeContainerClass}">
  <div class="flex ${codeFlexDirection} gap-${config.gap}">
    <!-- Sidebar -->
    <aside class="${codeSidebarWidth} bg-white ${roundedClass} ${shadowClass} p-${config.padding}">
      <h2 class="font-bold text-gray-900 mb-4">Navigation</h2>
      <nav class="space-y-2">
        <a href="#" class="block px-3 py-2 ${roundedClass} bg-blue-600 text-white">Accueil</a>
        <a href="#" class="block px-3 py-2 ${roundedClass} text-gray-700 hover:bg-gray-100">Produits</a>
        <a href="#" class="block px-3 py-2 ${roundedClass} text-gray-700 hover:bg-gray-100">Services</a>
        <a href="#" class="block px-3 py-2 ${roundedClass} text-gray-700 hover:bg-gray-100">Contact</a>
      </nav>
    </aside>
    
    <!-- Contenu principal -->
    <main class="flex-1 bg-white ${roundedClass} ${shadowClass} p-${config.padding}">
      <h1 class="text-2xl font-bold text-gray-900 mb-4">Contenu Principal</h1>
      <p class="text-gray-600">Votre contenu ici...</p>
    </main>
  </div>
</div>`;

  return { html, code };
}

function generateHolyGrail(config) {
  const containerClass = getContainerClasses(config);
  const codeContainerClass = getCodeContainerClasses(config);
  const roundedClass = getRoundedClass(config.rounded);
  const shadowClass = getShadowClass(config.shadow);
  
  const gridTemplate = config.enableCQ
    ? `grid-cols-1 cq-lg:grid-cols-[200px_1fr_200px]`
    : 'grid-cols-1 lg:grid-cols-[200px_1fr_200px]';
  
  const colSpan = config.enableCQ
    ? `col-span-1 cq-lg:col-span-3`
    : 'col-span-1 lg:col-span-3';

  const codeGridTemplate = config.enableCQ
    ? `grid-cols-1 @lg/${config.containerName}:grid-cols-[200px_1fr_200px]`
    : 'grid-cols-1 lg:grid-cols-[200px_1fr_200px]';
  
  const codeColSpan = config.enableCQ
    ? `col-span-1 @lg/${config.containerName}:col-span-3`
    : 'col-span-1 lg:col-span-3';

  const html = `
    <div class="${containerClass}">
      <div class="grid ${gridTemplate} gap-${config.gap}">
        <header class="${colSpan} bg-gradient-to-r from-cyan-600 to-blue-600 ${roundedClass} ${shadowClass} p-${config.padding}">
          <h1 class="text-xl font-bold text-white">Header</h1>
        </header>
        
        <aside class="bg-gradient-to-b from-slate-700 to-slate-800 ${roundedClass} ${shadowClass} p-${config.padding}">
          <h2 class="font-semibold text-white mb-3">Sidebar Gauche</h2>
          <nav class="space-y-2 text-sm text-slate-300">
            <a href="#" class="block hover:text-white">Lien 1</a>
            <a href="#" class="block hover:text-white">Lien 2</a>
            <a href="#" class="block hover:text-white">Lien 3</a>
          </nav>
        </aside>
        
        <main class="bg-gradient-to-br from-slate-700 to-slate-800 ${roundedClass} ${shadowClass} p-${config.padding} min-h-[200px]">
          <h2 class="text-lg font-semibold text-white mb-3">Contenu Principal</h2>
          <p class="text-slate-300">Le Holy Grail Layout est un pattern classique avec header, footer, contenu central et deux sidebars.</p>
        </main>
        
        <aside class="bg-gradient-to-b from-slate-700 to-slate-800 ${roundedClass} ${shadowClass} p-${config.padding}">
          <h2 class="font-semibold text-white mb-3">Sidebar Droite</h2>
          <div class="space-y-2 text-sm text-slate-300">
            <p>Widget 1</p>
            <p>Widget 2</p>
          </div>
        </aside>
        
        <footer class="${colSpan} bg-gradient-to-r from-slate-700 to-slate-800 ${roundedClass} ${shadowClass} p-${config.padding}">
          <p class="text-slate-400 text-sm text-center">Footer © 2024</p>
        </footer>
      </div>
    </div>`;

  const code = `<!-- Holy Grail Layout avec Container Queries -->
<div class="${codeContainerClass}">
  <div class="grid ${codeGridTemplate} gap-${config.gap}">
    <!-- Header -->
    <header class="${codeColSpan} bg-blue-600 ${roundedClass} ${shadowClass} p-${config.padding}">
      <h1 class="text-xl font-bold text-white">Header</h1>
    </header>
    
    <!-- Sidebar Gauche -->
    <aside class="bg-gray-100 ${roundedClass} ${shadowClass} p-${config.padding}">
      <h2 class="font-semibold mb-3">Navigation</h2>
      <nav class="space-y-2 text-sm">
        <a href="#" class="block hover:text-blue-600">Lien 1</a>
        <a href="#" class="block hover:text-blue-600">Lien 2</a>
      </nav>
    </aside>
    
    <!-- Contenu Principal -->
    <main class="bg-white ${roundedClass} ${shadowClass} p-${config.padding}">
      <h2 class="text-lg font-semibold mb-3">Contenu</h2>
      <p class="text-gray-600">Votre contenu principal ici...</p>
    </main>
    
    <!-- Sidebar Droite -->
    <aside class="bg-gray-100 ${roundedClass} ${shadowClass} p-${config.padding}">
      <h2 class="font-semibold mb-3">Widgets</h2>
    </aside>
    
    <!-- Footer -->
    <footer class="${codeColSpan} bg-gray-800 ${roundedClass} ${shadowClass} p-${config.padding}">
      <p class="text-gray-400 text-sm text-center">Footer © 2024</p>
    </footer>
  </div>
</div>`;

  return { html, code };
}

function generateMasonry(config) {
  const containerClass = getContainerClasses(config);
  const codeContainerClass = getCodeContainerClasses(config);
  const roundedClass = getRoundedClass(config.rounded);
  const shadowClass = getShadowClass(config.shadow);
  
  const columns = config.enableCQ
    ? `columns-1 cq-sm:columns-2 cq-lg:columns-3`
    : 'columns-1 sm:columns-2 lg:columns-3';

  const codeColumns = config.enableCQ
    ? `columns-1 @sm/${config.containerName}:columns-2 @lg/${config.containerName}:columns-3`
    : 'columns-1 sm:columns-2 lg:columns-3';

  const heights = ['h-32', 'h-48', 'h-40', 'h-56', 'h-36', 'h-44', 'h-52', 'h-38'];
  const colors = ['from-cyan-500 to-blue-500', 'from-purple-500 to-pink-500', 'from-green-500 to-teal-500', 'from-orange-500 to-red-500', 'from-indigo-500 to-purple-500', 'from-yellow-500 to-orange-500'];
  
  let items = '';
  let itemsCode = '';
  
  for (let i = 1; i <= config.itemCount; i++) {
    const height = heights[(i - 1) % heights.length];
    const color = colors[(i - 1) % colors.length];
    items += `
      <div class="break-inside-avoid mb-${config.gap}">
        <div class="${height} bg-gradient-to-br ${color} ${roundedClass} ${shadowClass} p-${config.padding} flex items-end">
          <span class="text-white font-semibold">Item ${i}</span>
        </div>
      </div>`;
    itemsCode += `  <div class="break-inside-avoid mb-${config.gap}">
    <div class="${height} bg-gradient-to-br ${color} ${roundedClass} ${shadowClass} p-${config.padding}">
      <span class="text-white font-semibold">Item ${i}</span>
    </div>
  </div>\n`;
  }

  const html = `
    <div class="${containerClass}">
      <div class="${columns} gap-${config.gap}">
        ${items}
      </div>
    </div>`;

  const code = `<!-- Masonry Grid avec Container Queries -->
<div class="${codeContainerClass}">
  <div class="${codeColumns} gap-${config.gap}">
${itemsCode}  </div>
</div>`;

  return { html, code };
}

function generateDashboard(config) {
  const containerClass = getContainerClasses(config);
  const codeContainerClass = getCodeContainerClasses(config);
  const roundedClass = getRoundedClass(config.rounded);
  const shadowClass = getShadowClass(config.shadow);
  
  const statsGrid = config.enableCQ
    ? `cq-grid-1 cq-xs:grid-2 cq-md:grid-4`
    : 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4';
  
  const mainGrid = config.enableCQ
    ? `cq-grid-1 cq-lg:grid-3`
    : 'grid grid-cols-1 lg:grid-cols-3';

  const codeStatsGrid = config.enableCQ
    ? `grid-cols-1 @xs/${config.containerName}:grid-cols-2 @md/${config.containerName}:grid-cols-4`
    : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4';
  
  const codeMainGrid = config.enableCQ
    ? `grid-cols-1 @lg/${config.containerName}:grid-cols-3`
    : 'grid-cols-1 lg:grid-cols-3';

  const colSpan2 = config.enableCQ ? 'cq-lg:col-span-2' : 'lg:col-span-2';
  const codeColSpan2 = config.enableCQ ? `@lg/${config.containerName}:col-span-2` : 'lg:col-span-2';

  const html = `
    <div class="${containerClass}">
      <div class="space-y-${config.gap}">
        <!-- Stats Cards -->
        <div class="${statsGrid} gap-${config.gap}">
          <div class="bg-gradient-to-br from-cyan-500 to-cyan-600 ${roundedClass} ${shadowClass} p-${config.padding}">
            <p class="text-cyan-100 text-sm">Utilisateurs</p>
            <p class="text-2xl font-bold text-white">12,543</p>
          </div>
          <div class="bg-gradient-to-br from-green-500 to-green-600 ${roundedClass} ${shadowClass} p-${config.padding}">
            <p class="text-green-100 text-sm">Revenus</p>
            <p class="text-2xl font-bold text-white">€45,231</p>
          </div>
          <div class="bg-gradient-to-br from-purple-500 to-purple-600 ${roundedClass} ${shadowClass} p-${config.padding}">
            <p class="text-purple-100 text-sm">Commandes</p>
            <p class="text-2xl font-bold text-white">1,234</p>
          </div>
          <div class="bg-gradient-to-br from-orange-500 to-orange-600 ${roundedClass} ${shadowClass} p-${config.padding}">
            <p class="text-orange-100 text-sm">Conversion</p>
            <p class="text-2xl font-bold text-white">3.2%</p>
          </div>
        </div>
        
        <!-- Main Content -->
        <div class="${mainGrid} gap-${config.gap}">
          <div class="${colSpan2} bg-gradient-to-br from-slate-700 to-slate-800 ${roundedClass} ${shadowClass} p-${config.padding}">
            <h3 class="font-semibold text-white mb-4">Graphique des ventes</h3>
            <div class="h-48 bg-slate-600/50 ${roundedClass} flex items-center justify-center text-slate-400">
              [Graphique]
            </div>
          </div>
          <div class="bg-gradient-to-br from-slate-700 to-slate-800 ${roundedClass} ${shadowClass} p-${config.padding}">
            <h3 class="font-semibold text-white mb-4">Activité récente</h3>
            <div class="space-y-3">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 bg-cyan-500 rounded-full"></div>
                <div class="text-sm">
                  <p class="text-white">Nouvelle commande</p>
                  <p class="text-slate-400">Il y a 5 min</p>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 bg-green-500 rounded-full"></div>
                <div class="text-sm">
                  <p class="text-white">Paiement reçu</p>
                  <p class="text-slate-400">Il y a 12 min</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  const code = `<!-- Dashboard Layout avec Container Queries -->
<div class="${codeContainerClass}">
  <div class="space-y-${config.gap}">
    <!-- Stats Cards -->
    <div class="grid ${codeStatsGrid} gap-${config.gap}">
      <div class="bg-blue-500 ${roundedClass} ${shadowClass} p-${config.padding}">
        <p class="text-blue-100 text-sm">Utilisateurs</p>
        <p class="text-2xl font-bold text-white">12,543</p>
      </div>
      <div class="bg-green-500 ${roundedClass} ${shadowClass} p-${config.padding}">
        <p class="text-green-100 text-sm">Revenus</p>
        <p class="text-2xl font-bold text-white">€45,231</p>
      </div>
      <div class="bg-purple-500 ${roundedClass} ${shadowClass} p-${config.padding}">
        <p class="text-purple-100 text-sm">Commandes</p>
        <p class="text-2xl font-bold text-white">1,234</p>
      </div>
      <div class="bg-orange-500 ${roundedClass} ${shadowClass} p-${config.padding}">
        <p class="text-orange-100 text-sm">Conversion</p>
        <p class="text-2xl font-bold text-white">3.2%</p>
      </div>
    </div>
    
    <!-- Main Content -->
    <div class="grid ${codeMainGrid} gap-${config.gap}">
      <div class="${codeColSpan2} bg-white ${roundedClass} ${shadowClass} p-${config.padding}">
        <h3 class="font-semibold mb-4">Graphique</h3>
        <!-- Chart content -->
      </div>
      <div class="bg-white ${roundedClass} ${shadowClass} p-${config.padding}">
        <h3 class="font-semibold mb-4">Activité</h3>
        <!-- Activity feed -->
      </div>
    </div>
  </div>
</div>`;

  return { html, code };
}

function generateArticle(config) {
  const containerClass = getContainerClasses(config);
  const codeContainerClass = getCodeContainerClasses(config);
  const roundedClass = getRoundedClass(config.rounded);
  const shadowClass = getShadowClass(config.shadow);
  
  const layout = config.enableCQ
    ? `flex-col cq-xl:flex-row`
    : 'flex-col xl:flex-row';
  
  const articleWidth = config.enableCQ
    ? `w-full cq-xl:w-2/3`
    : 'w-full xl:w-2/3';
  
  const sidebarWidth = config.enableCQ
    ? `w-full cq-xl:w-1/3`
    : 'w-full xl:w-1/3';

  const codeLayout = config.enableCQ
    ? `flex-col @xl/${config.containerName}:flex-row`
    : 'flex-col xl:flex-row';
  
  const codeArticleWidth = config.enableCQ
    ? `w-full @xl/${config.containerName}:w-2/3`
    : 'w-full xl:w-2/3';
  
  const codeSidebarWidth = config.enableCQ
    ? `w-full @xl/${config.containerName}:w-1/3`
    : 'w-full xl:w-1/3';

  const html = `
    <div class="${containerClass}">
      <div class="flex ${layout} gap-${config.gap}">
        <article class="${articleWidth} bg-gradient-to-br from-slate-700 to-slate-800 ${roundedClass} ${shadowClass} p-${config.padding}">
          <div class="aspect-video bg-gradient-to-br from-cyan-500 to-blue-600 ${roundedClass} mb-4"></div>
          <h1 class="text-2xl font-bold text-white mb-3">Titre de l'article</h1>
          <div class="flex items-center gap-4 text-sm text-slate-400 mb-4">
            <span>Par Jean Dupont</span>
            <span>•</span>
            <span>15 Jan 2024</span>
          </div>
          <div class="prose prose-invert">
            <p class="text-slate-300 mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <p class="text-slate-300 mb-4">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            <h2 class="text-xl font-semibold text-white mt-6 mb-3">Sous-titre</h2>
            <p class="text-slate-300">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
          </div>
        </article>
        
        <aside class="${sidebarWidth} space-y-${config.gap}">
          <div class="bg-gradient-to-br from-slate-700 to-slate-800 ${roundedClass} ${shadowClass} p-${config.padding}">
            <h3 class="font-semibold text-white mb-3">À propos de l'auteur</h3>
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-cyan-500 rounded-full"></div>
              <div>
                <p class="text-white font-medium">Jean Dupont</p>
                <p class="text-slate-400 text-sm">Développeur Web</p>
              </div>
            </div>
          </div>
          
          <div class="bg-gradient-to-br from-slate-700 to-slate-800 ${roundedClass} ${shadowClass} p-${config.padding}">
            <h3 class="font-semibold text-white mb-3">Articles similaires</h3>
            <div class="space-y-3">
              <a href="#" class="block text-slate-300 hover:text-cyan-400 text-sm">Guide complet des Container Queries</a>
              <a href="#" class="block text-slate-300 hover:text-cyan-400 text-sm">TailwindCSS v4 : Nouveautés</a>
              <a href="#" class="block text-slate-300 hover:text-cyan-400 text-sm">CSS Grid vs Flexbox</a>
            </div>
          </div>
        </aside>
      </div>
    </div>`;

  const code = `<!-- Article Layout avec Container Queries -->
<div class="${codeContainerClass}">
  <div class="flex ${codeLayout} gap-${config.gap}">
    <!-- Article principal -->
    <article class="${codeArticleWidth} bg-white ${roundedClass} ${shadowClass} p-${config.padding}">
      <div class="aspect-video bg-gray-200 ${roundedClass} mb-4"></div>
      <h1 class="text-2xl font-bold text-gray-900 mb-3">Titre de l'article</h1>
      <div class="flex items-center gap-4 text-sm text-gray-500 mb-4">
        <span>Par Jean Dupont</span>
        <span>•</span>
        <span>15 Jan 2024</span>
      </div>
      <div class="prose">
        <p>Contenu de l'article...</p>
      </div>
    </article>
    
    <!-- Sidebar -->
    <aside class="${codeSidebarWidth} space-y-${config.gap}">
      <div class="bg-white ${roundedClass} ${shadowClass} p-${config.padding}">
        <h3 class="font-semibold mb-3">À propos</h3>
        <!-- Author info -->
      </div>
      <div class="bg-white ${roundedClass} ${shadowClass} p-${config.padding}">
        <h3 class="font-semibold mb-3">Articles similaires</h3>
        <!-- Related articles -->
      </div>
    </aside>
  </div>
</div>`;

  return { html, code };
}

function generateGallery(config) {
  const containerClass = getContainerClasses(config);
  const codeContainerClass = getCodeContainerClasses(config);
  const roundedClass = getRoundedClass(config.rounded);
  const shadowClass = getShadowClass(config.shadow);
  
  const gridClasses = config.enableCQ
    ? `grid grid-cols-2 cq-sm:grid-3 cq-md:grid-4 cq-lg:grid-5`
    : 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5';

  const codeGridClasses = config.enableCQ
    ? `grid-cols-2 @sm/${config.containerName}:grid-cols-3 @md/${config.containerName}:grid-cols-4 @lg/${config.containerName}:grid-cols-5`
    : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5';

  const colors = ['from-rose-400 to-pink-500', 'from-cyan-400 to-blue-500', 'from-green-400 to-emerald-500', 'from-purple-400 to-indigo-500', 'from-yellow-400 to-orange-500', 'from-teal-400 to-cyan-500'];
  
  let items = '';
  let itemsCode = '';
  
  for (let i = 1; i <= config.itemCount; i++) {
    const color = colors[(i - 1) % colors.length];
    items += `
      <div class="group relative aspect-square bg-gradient-to-br ${color} ${roundedClass} ${shadowClass} overflow-hidden cursor-pointer">
        <div class="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
          <svg class="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/>
          </svg>
        </div>
      </div>`;
    itemsCode += `  <div class="group relative aspect-square bg-gray-200 ${roundedClass} ${shadowClass} overflow-hidden cursor-pointer">
    <img src="image-${i}.jpg" alt="Image ${i}" class="w-full h-full object-cover">
    <div class="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors"></div>
  </div>\n`;
  }

  const html = `
    <div class="${containerClass}">
      <div class="${gridClasses} gap-${config.gap}">
        ${items}
      </div>
    </div>`;

  const code = `<!-- Galerie d'images avec Container Queries -->
<div class="${codeContainerClass}">
  <div class="grid ${codeGridClasses} gap-${config.gap}">
${itemsCode}  </div>
</div>`;

  return { html, code };
}

function generatePricing(config) {
  const containerClass = getContainerClasses(config);
  const codeContainerClass = getCodeContainerClasses(config);
  const roundedClass = getRoundedClass(config.rounded);
  const shadowClass = getShadowClass(config.shadow);
  
  const gridClasses = config.enableCQ
    ? `cq-grid-1 cq-sm:grid-2 cq-lg:grid-3`
    : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  const codeGridClasses = config.enableCQ
    ? `grid-cols-1 @sm/${config.containerName}:grid-cols-2 @lg/${config.containerName}:grid-cols-3`
    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  const plans = [
    { name: 'Starter', price: '9', features: ['5 projets', '10 Go stockage', 'Support email'] },
    { name: 'Pro', price: '29', features: ['Projets illimités', '100 Go stockage', 'Support prioritaire', 'API access'], popular: true },
    { name: 'Enterprise', price: '99', features: ['Tout de Pro', 'Stockage illimité', 'Support dédié', 'SLA garanti', 'Formation'] },
  ];

  let items = '';
  let itemsCode = '';

  plans.forEach((plan, i) => {
    const popularClass = plan.popular ? 'ring-2 ring-cyan-500 scale-105' : '';
    const bgClass = plan.popular ? 'from-cyan-600 to-blue-600' : 'from-slate-700 to-slate-800';
    
    items += `
      <div class="relative bg-gradient-to-br ${bgClass} ${roundedClass} ${shadowClass} p-${config.padding} ${popularClass}">
        ${plan.popular ? '<div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-cyan-500 text-white text-xs font-bold px-3 py-1 rounded-full">POPULAIRE</div>' : ''}
        <h3 class="text-xl font-bold text-white mb-2">${plan.name}</h3>
        <div class="mb-4">
          <span class="text-4xl font-bold text-white">${plan.price}€</span>
          <span class="text-slate-400">/mois</span>
        </div>
        <ul class="space-y-2 mb-6">
          ${plan.features.map(f => `<li class="flex items-center gap-2 text-slate-300 text-sm"><svg class="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>${f}</li>`).join('')}
        </ul>
        <button class="w-full py-2 ${roundedClass} ${plan.popular ? 'bg-white text-cyan-600' : 'bg-cyan-600 text-white'} font-semibold hover:opacity-90 transition-opacity">
          Choisir
        </button>
      </div>`;
    
    itemsCode += `  <div class="bg-white ${roundedClass} ${shadowClass} p-${config.padding}${plan.popular ? ' ring-2 ring-blue-500' : ''}>
    <h3 class="text-xl font-bold mb-2">${plan.name}</h3>
    <div class="mb-4">
      <span class="text-4xl font-bold">${plan.price}€</span>
      <span class="text-gray-500">/mois</span>
    </div>
    <ul class="space-y-2 mb-6">
${plan.features.map(f => `      <li class="flex items-center gap-2 text-sm">✓ ${f}</li>`).join('\n')}
    </ul>
    <button class="w-full py-2 ${roundedClass} bg-blue-600 text-white font-semibold">
      Choisir
    </button>
  </div>\n`;
  });

  const html = `
    <div class="${containerClass}">
      <div class="${gridClasses} gap-${config.gap} items-start">
        ${items}
      </div>
    </div>`;

  const code = `<!-- Cartes de prix avec Container Queries -->
<div class="${codeContainerClass}">
  <div class="grid ${codeGridClasses} gap-${config.gap} items-start">
${itemsCode}  </div>
</div>`;

  return { html, code };
}

// Initialize the app
init();
