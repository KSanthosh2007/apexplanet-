
/* =========================================
   THE INFINITY ARCHIVE
   Main JavaScript
========================================= */


/* =========================================
   COMMON FUNCTIONS
========================================= */

function readStorage(key, fallback) {
    try {
        const savedData = localStorage.getItem(key);
        return savedData ? JSON.parse(savedData) : fallback;
    } catch (error) {
        console.error("Could not read saved data:", error);
        return fallback;
    }
}

function saveStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}

function formatPrice(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount);
}


/* =========================================
   J.A.R.V.I.S. — TASK MANAGER
========================================= */

const taskForm = document.getElementById("taskForm");

if (taskForm) {

    const taskInput = document.getElementById("taskInput");
    const taskPriority = document.getElementById("taskPriority");
    const taskStatus = document.getElementById("taskStatus");
    const taskSearch = document.getElementById("taskSearch");
    const taskFilter = document.getElementById("taskFilter");
    const taskList = document.getElementById("taskList");
    const submitTask = document.getElementById("submitTask");

    const totalTasks = document.getElementById("totalTasks");
    const completedTasks = document.getElementById("completedTasks");
    const remainingTasks = document.getElementById("remainingTasks");

    let tasks = readStorage("jarvisTasks", []);
    let editingId = null;

    // Support tasks saved by the earlier version.
    tasks = tasks.map(function (task) {

        let status = task.status;

        if (!status) {
            status = task.completed ? "completed" : "not-started";
        }

        return {
            ...task,
            status: status,
            priority: task.priority || "medium"
        };
    });


    function saveTasks() {
        saveStorage("jarvisTasks", tasks);
    }


    function updateStatistics() {

        const total = tasks.length;

        const completed = tasks.filter(function (task) {
            return task.status === "completed";
        }).length;

        const remaining = total - completed;

        totalTasks.textContent = total;
        completedTasks.textContent = completed;
        remainingTasks.textContent = remaining;
    }


    function getStatusLabel(status) {

        const labels = {
            "not-started": "Not Started",
            "ongoing": "Ongoing",
            "completed": "Completed"
        };

        return labels[status] || "Not Started";
    }


    function renderTasks() {

        const searchText = taskSearch.value.toLowerCase();
        const selectedFilter = taskFilter.value;

        const filteredTasks = tasks.filter(function (task) {

            const matchesSearch = task.title
                .toLowerCase()
                .includes(searchText);

            const matchesFilter =
                selectedFilter === "all" ||
                task.status === selectedFilter;

            return matchesSearch && matchesFilter;
        });

        if (filteredTasks.length === 0) {

            taskList.innerHTML = `
                <p class="empty-message">
                    No missions found. Try adding a new task.
                </p>
            `;

            updateStatistics();
            return;
        }

        taskList.innerHTML = filteredTasks.map(function (task) {

            return `
                <article class="task-item ${task.status === "completed" ? "completed" : ""}">

                    <div class="task-details">

                        <div>
                            <p class="task-title">
                                ${escapeHTML(task.title)}
                            </p>

                            <div class="task-meta">

                                <span class="priority ${escapeHTML(task.priority)}">
                                    ${escapeHTML(task.priority)} priority
                                </span>

                                <span class="priority ${escapeHTML(task.status)}">
                                    ${getStatusLabel(task.status)}
                                </span>

                            </div>
                        </div>

                    </div>

                    <div class="task-actions">

                        <select
                            class="task-status-select"
                            data-action="status"
                            data-id="${task.id}"
                            aria-label="Change task status"
                        >
                            <option value="not-started" ${task.status === "not-started" ? "selected" : ""}>
                                Not Started
                            </option>

                            <option value="ongoing" ${task.status === "ongoing" ? "selected" : ""}>
                                Ongoing
                            </option>

                            <option value="completed" ${task.status === "completed" ? "selected" : ""}>
                                Completed
                            </option>
                        </select>

                        <button type="button" data-action="edit" data-id="${task.id}">
                            Edit
                        </button>

                        <button type="button" data-action="delete" data-id="${task.id}">
                            Delete
                        </button>

                    </div>

                </article>
            `;

        }).join("");

        updateStatistics();
    }


    // Add a new task or update an existing one.
    taskForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const title = taskInput.value.trim();

        if (!title) {
            taskInput.focus();
            return;
        }

        if (editingId !== null) {

            const task = tasks.find(function (item) {
                return item.id === editingId;
            });

            if (task) {
                task.title = title;
                task.priority = taskPriority.value;
                task.status = taskStatus.value;
            }

            editingId = null;
            submitTask.textContent = "Add mission";

        } else {

            const newTask = {
                id: Date.now().toString(),
                title: title,
                priority: taskPriority.value,
                status: taskStatus.value,
                createdAt: new Date().toLocaleDateString("en-IN")
            };

            tasks.unshift(newTask);
        }

        saveTasks();
        renderTasks();

        taskForm.reset();
        taskPriority.value = "medium";
        taskStatus.value = "not-started";
        taskInput.focus();
    });


    // Handle edit and delete buttons.
    taskList.addEventListener("click", function (event) {

        const button = event.target.closest("button");

        if (!button) {
            return;
        }

        const taskId = button.dataset.id;
        const action = button.dataset.action;

        const task = tasks.find(function (item) {
            return item.id === taskId;
        });

        if (!task) {
            return;
        }

        if (action === "edit") {

            editingId = task.id;

            taskInput.value = task.title;
            taskPriority.value = task.priority;
            taskStatus.value = task.status;

            submitTask.textContent = "Update mission";

            taskInput.focus();

        }

        if (action === "delete") {

            const shouldDelete = confirm(
                "Are you sure you want to delete this mission?"
            );

            if (!shouldDelete) {
                return;
            }

            tasks = tasks.filter(function (item) {
                return item.id !== taskId;
            });

            if (editingId === taskId) {
                editingId = null;
                taskForm.reset();
                submitTask.textContent = "Add mission";
            }

            saveTasks();
            renderTasks();
        }
    });


    // Change status directly from the task list.
    taskList.addEventListener("change", function (event) {

        const statusSelect = event.target.closest(
            '[data-action="status"]'
        );

        if (!statusSelect) {
            return;
        }

        const task = tasks.find(function (item) {
            return item.id === statusSelect.dataset.id;
        });

        if (!task) {
            return;
        }

        task.status = statusSelect.value;

        saveTasks();
        renderTasks();
    });


    // Search tasks.
    taskSearch.addEventListener("input", renderTasks);


    // Filter tasks.
    taskFilter.addEventListener("change", renderTasks);


    // Initial display.
    saveTasks();
    renderTasks();
}


/* =========================================
   STARK ARMORY — PRODUCT STORE
========================================= */

const productGrid = document.getElementById("productGrid");

if (productGrid) {

    const productSearch = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortProducts = document.getElementById("sortProducts");

    const productCount = document.getElementById("productCount");
    const noProducts = document.getElementById("noProducts");

    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");
    const clearCart = document.getElementById("clearCart");

    let cart = readStorage("starkCart", []);


    function saveCart() {
        saveStorage("starkCart", cart);
    }


    // Read products from the HTML cards.
    function getProducts() {

        return Array.from(
            productGrid.querySelectorAll(".product-card")
        ).map(function (card) {

            return {
                name: card.dataset.name,
                price: Number(card.dataset.price),
                category: card.dataset.category,
                element: card
            };

        });
    }


    // Search, filter and sort products.
    function filterProducts() {

        const searchText = productSearch.value.toLowerCase();
        const selectedCategory = categoryFilter.value;
        const sortValue = sortProducts.value;

        let products = getProducts();

        products = products.filter(function (product) {

            const matchesName = product.name
                .toLowerCase()
                .includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                product.category === selectedCategory;

            return matchesName && matchesCategory;
        });


        if (sortValue === "low-high") {
            products.sort(function (a, b) {
                return a.price - b.price;
            });
        }

        if (sortValue === "high-low") {
            products.sort(function (a, b) {
                return b.price - a.price;
            });
        }

        if (sortValue === "name") {
            products.sort(function (a, b) {
                return a.name.localeCompare(b.name);
            });
        }


        // Hide all cards first.
        getProducts().forEach(function (product) {
            product.element.style.display = "none";
        });


        // Show matching cards in the selected order.
        products.forEach(function (product) {
            product.element.style.display = "";
            productGrid.appendChild(product.element);
        });


        productCount.textContent = products.length;

        noProducts.style.display =
            products.length === 0 ? "block" : "none";
    }


    // Add a product to the cart.
    productGrid.addEventListener("click", function (event) {

        const button = event.target.closest(".add-cart");

        if (!button) {
            return;
        }

        const card = button.closest(".product-card");

        if (!card) {
            return;
        }

        const productName = card.dataset.name;
        const productPrice = Number(card.dataset.price);

        const existingProduct = cart.find(function (item) {
            return item.name === productName;
        });

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });
        }

        saveCart();
        renderCart();

        const originalText = button.textContent;

        button.textContent = "Added!";

        setTimeout(function () {
            button.textContent = originalText;
        }, 800);
    });


    // Display the shopping cart.
    function renderCart() {

        const totalQuantity = cart.reduce(function (total, item) {
            return total + item.quantity;
        }, 0);

        const totalPrice = cart.reduce(function (total, item) {
            return total + item.price * item.quantity;
        }, 0);

        cartCount.textContent = totalQuantity;
        cartTotal.textContent = formatPrice(totalPrice);


        if (cart.length === 0) {

            cartItems.innerHTML = `
                <p class="empty-message">
                    Your cart is currently empty.
                </p>
            `;

            return;
        }


        cartItems.innerHTML = cart.map(function (item) {

            return `
                <div class="cart-item">

                    <div>
                        <h4>${escapeHTML(item.name)}</h4>

                        <p>
                            ${formatPrice(item.price)} × ${item.quantity}
                        </p>
                    </div>

                    <button
                        type="button"
                        data-cart-action="remove"
                        data-name="${escapeHTML(item.name)}"
                    >
                        Remove
                    </button>

                </div>
            `;

        }).join("");
    }


    // Remove one quantity of a product.
    cartItems.addEventListener("click", function (event) {

        const button = event.target.closest(
            '[data-cart-action="remove"]'
        );

        if (!button) {
            return;
        }

        const productName = button.dataset.name;

        const product = cart.find(function (item) {
            return item.name === productName;
        });

        if (!product) {
            return;
        }

        product.quantity -= 1;

        if (product.quantity <= 0) {
            cart = cart.filter(function (item) {
                return item.name !== productName;
            });
        }

        saveCart();
        renderCart();
    });


    // Clear the entire cart.
    clearCart.addEventListener("click", function () {

        if (cart.length === 0) {
            return;
        }

        cart = [];

        saveCart();
        renderCart();
    });


    // Product controls.
    productSearch.addEventListener("input", filterProducts);

    categoryFilter.addEventListener("change", filterProducts);

    sortProducts.addEventListener("change", filterProducts);


    // Initial display.
    filterProducts();
    renderCart();
}
