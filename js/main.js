document.addEventListener('DOMContentLoaded', () => {
  // Initialize the site (theme is handled by theme.js)
  renderFilterButtons();
  renderTools(toolsData);
  setupEventListeners();
  updateActiveNav();
});

// Mark the nav link for the current section (Home when no section matches)
function updateActiveNav() {
  const links = [...document.querySelectorAll('nav a')];
  const current = links.find(a => a.getAttribute('href') === location.hash) ||
    links.find(a => a.getAttribute('href') === '#');

  links.forEach(a => {
    const isCurrent = a === current;
    a.classList.toggle('active', isCurrent);
    if (isCurrent) {
      a.setAttribute('aria-current', 'location');
    } else {
      a.removeAttribute('aria-current');
    }
  });
}
window.addEventListener('hashchange', updateActiveNav);

// Render the tool cards to the DOM
function renderTools(tools) {
  const toolsContainer = document.getElementById('tools-container');
  toolsContainer.innerHTML = '';
  
  if (tools.length === 0) {
    toolsContainer.innerHTML = '<div class="no-results">No tools match your search criteria.</div>';
    return;
  }
  
  tools.forEach(tool => {
    const toolCard = createToolCard(tool);
    toolsContainer.appendChild(toolCard);
  });
}

// Create a tool card element
function createToolCard(tool) {
  const card = document.createElement('div');
  card.className = 'tool-card';
  card.setAttribute('data-category', tool.category);
  
  const { label, icon } = getCategory(tool.category);

  card.innerHTML = `
    <div class="tool-card-header">
      <span class="tool-icon" aria-hidden="true">${icon}</span>
      <div>
        <h3 class="tool-name">${sanitizeHTML(tool.name)}</h3>
        <span class="tool-category">${sanitizeHTML(label)}</span>
        <p class="tool-description">${sanitizeHTML(tool.description)}</p>
      </div>
    </div>
    <div class="tool-card-body">
      <div class="code-block">
        <h4>Installation</h4>
        <button class="copy-btn" data-clipboard-target="install-${tool.id}">Copy</button>
        <pre id="install-${tool.id}">${sanitizeHTML(tool.installCommand)}</pre>
      </div>
      <div class="code-block">
        <h4>Basic Usage</h4>
        <button class="copy-btn" data-clipboard-target="usage-${tool.id}">Copy</button>
        <pre id="usage-${tool.id}">${sanitizeHTML(tool.usageExample)}</pre>
      </div>
      <a href="${sanitizeHTML(tool.documentationUrl)}" class="tool-docs-link" target="_blank" rel="noopener noreferrer">Official Documentation →</a>
    </div>
  `;
  
  return card;
}

// Set up event listeners for interactivity
// Category label and icon, with a fallback for categories not in the list
function getCategory(key) {
  return categories[key] || { label: key, icon: '🔧' };
}

// Add one filter button per category, with its tool count
function renderFilterButtons() {
  const container = document.querySelector('.filter-buttons');

  Object.keys(categories).forEach(key => {
    const count = toolsData.filter(tool => tool.category === key).length;
    const button = document.createElement('button');
    button.className = 'filter-btn';
    button.dataset.filter = key;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = `${categories[key].label} (${count})`;
    container.appendChild(button);
  });
}

function setupEventListeners() {
  // Search functionality
  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', handleSearch);
  
  // Filter buttons
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(button => {
    button.addEventListener('click', handleFilter);
  });
  
  // Copy buttons
  document.addEventListener('click', e => {
    if (e.target.classList.contains('copy-btn')) {
      handleCopy(e);
    }
  });
}

// Handle search input and filter tools
function handleSearch() {
  const searchTerm = document.getElementById('search-input').value.toLowerCase();
  const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
  
  let filteredTools = toolsData;
  
  // Apply category filter first if not "all"
  if (activeFilter !== 'all') {
    filteredTools = filteredTools.filter(tool => tool.category === activeFilter);
  }
  
  // Then apply search filter
  if (searchTerm) {
    filteredTools = filteredTools.filter(tool => {
      return (
        tool.name.toLowerCase().includes(searchTerm) ||
        tool.description.toLowerCase().includes(searchTerm) ||
        tool.category.toLowerCase().includes(searchTerm) ||
        getCategory(tool.category).label.toLowerCase().includes(searchTerm)
      );
    });
  }
  
  renderTools(filteredTools);
  announce(filteredTools.length === 1 ? '1 tool shown' : `${filteredTools.length} tools shown`);
}

// Handle category filter buttons
function handleFilter(e) {
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.classList.remove('active');
    btn.setAttribute('aria-pressed', 'false');
  });
  
  e.target.classList.add('active');
  e.target.setAttribute('aria-pressed', 'true');
  
  handleSearch(); // Re-apply search with new filter
}

// Handle copy to clipboard functionality
async function handleCopy(e) {
  const button = e.target;
  const targetElement = document.getElementById(button.getAttribute('data-clipboard-target'));
  
  if (!targetElement) return;
  
  const textToCopy = targetElement.textContent;
  let copied;
  try {
    await navigator.clipboard.writeText(textToCopy);
    copied = true;
  } catch {
    // Clipboard API missing (non-secure context) or denied
    copied = copyWithTextarea(textToCopy);
  }
  
  // Remember the label once, so a second click during feedback keeps it
  if (!button.dataset.label) button.dataset.label = button.textContent;
  button.textContent = copied ? 'Copied!' : 'Copy failed';
  button.classList.toggle('copied', copied);
  announce(copied ? 'Copied to clipboard' : 'Copy failed');
  
  clearTimeout(button.resetTimer);
  button.resetTimer = setTimeout(() => {
    button.textContent = button.dataset.label;
    button.classList.remove('copied');
  }, 2000);
}

// Fallback copy for browsers without the async Clipboard API
function copyWithTextarea(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'absolute';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

// Announce a short message to screen readers via the live region
function announce(message) {
  const status = document.getElementById('status-message');
  if (!status) return;
  status.textContent = '';
  // Clear first so repeating the same message is announced again
  setTimeout(() => { status.textContent = message; }, 50);
}

// Sanitize HTML to prevent XSS
function sanitizeHTML(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
} 