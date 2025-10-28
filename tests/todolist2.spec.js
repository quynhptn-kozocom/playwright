// 1. Mở trang Todo List

import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
    await page.goto("https://dummy-demo-njndex.web.app/todo-list");
});


// 2. Thêm todo mới


test("add new todo items", async ({ page }) => {
    await page.getByPlaceholder("What needs to be done?").fill("Task 1");
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByText("Task 1")).toBeVisible();

});

// 3. Đánh dấu hoàn thành
test("mark todo as completed", async ({ page }) => {
    await page.getByPlaceholder("What needs to be done?").fill("Task 1");
    await page.getByRole("button", { name: "Add" }).click();
    const todoItem = page.locator("li", { hasText: "Task 1" });

    const label = todoItem.locator("label");

    await label.click();
    const checkbox = todoItem.locator('input[type="checkbox"]');
    await expect(checkbox).toBeChecked();
});


// 4	Xóa công việc
test("deleted todolist", async ({ page }) => {
    await page.getByPlaceholder("What needs to be done?").fill("Task 1");
    await page.getByRole("button", { name: "Add" }).click();
    const todoItem = page.locator("li", { hasText: "Task 1" });
    const deleteButton = todoItem.getByRole("button", { name: "Delete todo" });
    await deleteButton.click();
    await expect(page.getByText("Task 1")).toHaveCount(0);

});

// 5	Lọc theo trạng thái	
test("filter by status", async ({ page }) => {
    // Them 2 task
    await page.getByPlaceholder("What needs to be done?").fill("Task A");
    await page.getByRole("button", { name: "Add" }).click();
    await page.getByPlaceholder("What needs to be done?").fill("Task B");
    await page.getByRole("button", { name: "Add" }).click();

    // Danh dau hoan thanh task A 
    const todoA = page.locator("li", { hasText: "Task A" });
    await todoA.locator("label").click();

    //Loc theo dk Completed
    await page.getByRole("button", { name: "Completed" }).click();
    await expect(page.getByText("Task A")).toBeVisible();
    await expect(page.getByText("Task B")).toHaveCount(0);
    //Loc theo dk Active

    await page.getByRole("button", { name: "Active" }).click();
    await expect(page.getByText("Task B")).toBeVisible();
    await expect(page.getByText("Task A")).toHaveCount(0);
    //Loc theo dk All
    await page.getByRole("button", { name: "All" }).click();
    await expect(page.getByText("Task A")).toBeVisible();
    await expect(page.getByText("Task B")).toBeVisible();
});