document.addEventListener("DOMContentLoaded", () => {
  const components = [
    { id: 'header-placeholder', url: 'components/header.html' },
    { id: 'hero-placeholder', url: 'components/hero.html' },
    { id: 'login-form-placeholder', url: 'components/login-form.html' },
    { id: 'product-grid-placeholder', url: 'components/product-grid.html' }
  ];

  const fetchComponent = async (component) => {
    try {
      const response = await fetch(component.url);
      if (!response.ok) {
        throw new Error(`Failed to fetch ${component.url}: ${response.statusText}`);
      }
      const text = await response.text();
      const placeholder = document.getElementById(component.id);
      if (placeholder) {
        // Instead of replacing the placeholder, we insert the content and then remove the placeholder
        // This is tricky because the components might not be single-root elements.
        // A safer approach is to have the placeholder have a parent, and we append to the parent.
        // Let's stick to a simpler innerHTML replacement for now, assuming the placeholders are the direct targets.
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = text;
        placeholder.replaceWith(...tempDiv.childNodes);

      } else {
        console.error(`Placeholder element with id '${component.id}' not found.`);
      }
    } catch (error) {
      console.error(`Error loading component from ${component.url}:`, error);
    }
  };

  Promise.all(components.map(fetchComponent));
});
