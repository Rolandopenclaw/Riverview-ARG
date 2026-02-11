/**
 * FAQ Accordion JavaScript - Feature #167
 *
 * Adds interactive behavior to FAQ accordions with .faq-question buttons.
 * Features:
 * - Click event handlers for mouse/touch interaction
 * - Keyboard event handlers (Enter and Space keys)
 * - Close all other items when one opens (accordion behavior)
 * - Update aria-expanded attributes for accessibility
 * - Smooth open/close animations
 *
 * Usage:
 * Add this script to pages with FAQ sections using .faq-question buttons.
 * HTML structure:
 * <div class="faq-item">
 *   <button class="faq-question" aria-expanded="false">Question</button>
 *   <div class="faq-answer">Answer content</div>
 * </div>
 */

(function() {
  'use strict';

  /**
   * Initialize FAQ accordion functionality
   */
  function initFAQAccordion() {
    // Select all FAQ question buttons
    const faqQuestions = document.querySelectorAll('.faq-question');

    if (faqQuestions.length === 0) {
      return; // No FAQs found on this page
    }

    // Add event listeners to each FAQ button
    faqQuestions.forEach(button => {
      // Click event handler
      button.addEventListener('click', handleFAQClick);

      // Keyboard event handler (Enter and Space)
      button.addEventListener('keydown', handleFAQKeydown);
    });
  }

  /**
   * Handle click events on FAQ buttons
   * @param {Event} event - Click event
   */
  function handleFAQClick(event) {
    const clickedButton = event.currentTarget;
    const clickedItem = clickedButton.closest('.faq-item');

    if (!clickedItem) {
      return;
    }

    // Check if this item is already active
    const isActive = clickedItem.classList.contains('active');

    // Remove .active class from ALL FAQ items
    const allItems = document.querySelectorAll('.faq-item');
    allItems.forEach(item => {
      item.classList.remove('active');

      // Set aria-expanded='false' on all buttons
      const button = item.querySelector('.faq-question');
      if (button) {
        button.setAttribute('aria-expanded', 'false');
      }
    });

    // If clicked item wasn't already active, make it active
    if (!isActive) {
      clickedItem.classList.add('active');
      clickedButton.setAttribute('aria-expanded', 'true');

      // Scroll the FAQ item into view if needed (for mobile)
      if (window.innerWidth < 768) {
        setTimeout(() => {
          clickedItem.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
          });
        }, 300);
      }
    }
  }

  /**
   * Handle keyboard events on FAQ buttons
   * Supports Enter and Space keys for accessibility
   * @param {KeyboardEvent} event - Keyboard event
   */
  function handleFAQKeydown(event) {
    // Only respond to Enter and Space keys
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault(); // Prevent page scroll on Space

      // Trigger the click handler
      const button = event.currentTarget;
      button.click();
    }
  }

  /**
   * Initialize when DOM is ready
   */
  if (document.readyState === 'loading') {
    // DOM still loading, wait for DOMContentLoaded
    document.addEventListener('DOMContentLoaded', initFAQAccordion);
  } else {
    // DOM already ready
    initFAQAccordion();
  }

  /**
   * Re-initialize when content changes (for SPA navigation)
   * Use this function to re-init FAQ after page transitions
   */
  window.initFAQAccordion = initFAQAccordion;

})();
