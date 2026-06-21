document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.blister-item');
  const panels = document.querySelectorAll('.spec-panel');
  const blisterGrid = document.getElementById('blister-grid');

  // Handle Tab clicks
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');
      
      // Update Tab button active states
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
        t.setAttribute('tabindex', '-1');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      tab.setAttribute('tabindex', '0');

      // Update Spec Panel visibility
      panels.forEach(panel => {
        if (panel.id === targetId) {
          panel.classList.add('active');
          panel.removeAttribute('hidden');
        } else {
          panel.classList.remove('active');
          panel.setAttribute('hidden', '');
        }
      });
    });
  });

  // Keyboard navigation for accessibility inside the tablist
  if (blisterGrid) {
    blisterGrid.addEventListener('keydown', (e) => {
      const activeTab = document.activeElement;
      if (!activeTab || !activeTab.classList.contains('blister-item')) return;

      const tabsArray = Array.from(tabs);
      const index = tabsArray.indexOf(activeTab);

      let nextIndex = null;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextIndex = (index + 1) % tabsArray.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        nextIndex = (index - 1 + tabsArray.length) % tabsArray.length;
      } else if (e.key === 'Home') {
        nextIndex = 0;
      } else if (e.key === 'End') {
        nextIndex = tabsArray.length - 1;
      }

      if (nextIndex !== null) {
        e.preventDefault();
        tabsArray[nextIndex].focus();
        tabsArray[nextIndex].click(); // Auto-select on focus change (standard design pattern)
      }
    });
  }
});
