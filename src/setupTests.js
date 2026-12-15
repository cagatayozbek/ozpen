// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/vitest';
import { webcrypto } from 'node:crypto';

class MockIntersectionObserver {
  constructor(callback) {
    this.callback = callback;
  }

  observe = (element) => {
    this.callback([{ isIntersecting: true, target: element }]);
  };

  unobserve = () => {};

  disconnect = () => {};
}

Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  value: MockIntersectionObserver,
});

Object.defineProperty(global, "IntersectionObserver", {
  writable: true,
  value: MockIntersectionObserver,
});

Object.defineProperty(window, "scrollTo", {
  writable: true,
  value: vi.fn(),
});

// jsdom does not expose the browser Web Crypto API in this CRA version.
Object.defineProperty(window, "crypto", {
  configurable: true,
  value: webcrypto,
});
