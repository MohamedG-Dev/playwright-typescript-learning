import { test} from "@playwright/test";

test.describe.serial("Group1", async () => {
  test("Test1", async () => {
    console.log("this is Test1....");
  });
  test("Test2", async () => {
    console.log("this is Test 2....");
  });
});

//Nested Group
test.describe("Ecommerce", async () => {
  test.describe("Login", () => {
    test("Login Test1", async () => {
      console.log("this is Login Test1....");
    });
    test("Login Test2", async () => {
      console.log("this is Login Test 2....");
    });
  });
  test.describe("Cart", () => {
    test("Cart Test1", async () => {
      console.log("this is Cart Test1....");
    });
    test("Cart Test2", async () => {
      console.log("this is Cart Test 2....");
    });
  });
});
