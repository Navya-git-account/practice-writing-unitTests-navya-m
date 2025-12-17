const { addItem, removeItem, getTotalItems } = require("../cart");

describe("Shopping Cart Module", () => {
  let cart;

  beforeEach(() => {
    cart = {};
  });

  // ---------------- addItem ----------------
  describe("addItem", () => {
    test("Positive: adds a new item with valid quantity", () => {
      addItem(cart, "apple", 3);
      expect(cart.apple).toBe(3);
    });

    test("Negative: does not add item with negative quantity", () => {
      addItem(cart, "banana", -2);
      expect(cart.banana).toBeUndefined();
    });

    test("Edge Case: does not add item with quantity 0", () => {
      addItem(cart, "orange", 0);
      expect(cart.orange).toBeUndefined();
    });
  });

  // ---------------- removeItem ----------------
  describe("removeItem", () => {
    test("Positive: removes an existing item", () => {
      cart.apple = 2;
      removeItem(cart, "apple");
      expect(cart.apple).toBeUndefined();
    });

    test("Negative: removing item not in cart does nothing", () => {
      removeItem(cart, "banana");
      expect(cart).toEqual({});
    });

    test("Edge Case: remove the last item from the cart", () => {
      cart.apple = 1;
      removeItem(cart, "apple");
      expect(Object.keys(cart).length).toBe(0);
    });
  });

  // ---------------- getTotalItems ----------------
  describe("getTotalItems", () => {
    test("Positive: calculates total items correctly", () => {
      cart.apple = 2;
      cart.banana = 3;
      expect(getTotalItems(cart)).toBe(5);
    });

    test("Negative: handles an empty cart", () => {
      expect(getTotalItems(cart)).toBe(0);
    });

    test("Edge Case: handles large quantities", () => {
      cart.apple = 1000;
      cart.banana = 2000;
      expect(getTotalItems(cart)).toBe(3000);
    });
  });
});
