document.addEventListener('DOMContentLoaded', () => {
  // Initialize the site (theme is handled by theme.js)
  renderTools(toolsData);
  setupEventListeners();
});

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
  
  // Icon by category
  let icon = '';
  if (tool.category === 'network') icon = '🌐';
  else if (tool.category === 'forensics') icon = '🕵️';
  else if (tool.category === 'pentest') icon = '🛡️';
  else icon = '🔧';

  card.innerHTML = `
    <div class="tool-card-header">
      <span class="tool-icon" aria-hidden="true">${icon}</span>
      <div>
        <h3 class="tool-name">${sanitizeHTML(tool.name)}</h3>
        <span class="tool-category">${sanitizeHTML(tool.categoryDisplay)}</span>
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
        tool.category.toLowerCase().includes(searchTerm)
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
function handleCopy(e) {
  const targetId = e.target.getAttribute('data-clipboard-target');
  const targetElement = document.getElementById(targetId);
  
  if (!targetElement) return;
  
  const textToCopy = targetElement.textContent;
  
  // Create a temporary textarea element to copy from
  const textarea = document.createElement('textarea');
  textarea.value = textToCopy;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'absolute';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
  
  // Show "Copied!" feedback
  const originalText = e.target.textContent;
  e.target.textContent = 'Copied!';
  e.target.classList.add('copied');
  announce('Copied to clipboard');
  
  setTimeout(() => {
    e.target.textContent = originalText;
    e.target.classList.remove('copied');
  }, 2000);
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