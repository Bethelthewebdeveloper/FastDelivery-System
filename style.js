    // CORE STRUCTURAL STORAGE LAYERS (Simulated Persistence Matrix State Registers)
        let cart = {};
        let nextOrderId = 1;
        let nextCustomerId = 101;
        let activeAdminSessionUser = null;

        // Shared Local Data Stores Arrays Registry Engine Components
        let systemAdmins = [
            { name: "Root Admin Operator", email: "admin@delivery.com", pass: "admin123" }
        ];

        let systemOrders = [];
        let systemCustomers = [];
        let systemMessages = [];
        // ==================== UPDATED INVENTORY STORAGE WITH REAL IMAGES ====================
let systemProducts = [
    {
        id: "P1",
        name: "HP Pavilion 15 Core i7 Laptop",
        price: 450000,
        stock: 25,
        imgUrl: "HP.webP"
    },
    {
        id: "P2",
        name: "Samsung Galaxy S23 Ultra 5G",
        price: 750000,
        stock: 40,
        imgUrl: "samsung.webp"
    },
    {
        id: "P3",
        name: "Sony WH-1000XM4 Wireless Headset",
        price: 180000,
        stock: 15,
        imgUrl: "headset.webp"
    },
    {
        id: "P4",
        name: "Apple Watch Series 9 GPS",
        price: 320000,
        stock: 18,
        imgUrl: "apple-watch.webp"
    }
];
        
     
        // ==================== UPDATED RENDER FUNCTIONS ====================
        
        // Renders real images in the Client Storefront
function renderClientProductsCatalog() {
    const clientGrid = document.getElementById("clientProductsGrid");
    clientGrid.innerHTML = "";
    systemProducts.forEach(prod => {
        clientGrid.innerHTML += `
            <div class="product-card">
                <div class="product-image" style="background: url('${prod.imgUrl}') center/cover no-repeat; height: 160px;"></div>
                <h3 style="padding: 0.5rem; font-size: 1rem; text-align: left;">${prod.name}</h3>
                <p style="color: var(--primary); font-weight: bold; margin-bottom: 0.5rem; text-align: left; padding-left: 0.5rem;">₦${prod.price.toLocaleString()}</p>
                <p style="font-size: 0.8rem; color: #7f8c8d; margin-bottom: 1rem; text-align: left; padding-left: 0.5rem;">Available Stock: ${prod.stock} Units</p>
                <button class="btn btn-sm" style="width: 90%; margin-bottom: 0.5rem;" onclick="addProductToCartStructure('${prod.name}', ${prod.price})">Add Item to Cart</button>
            </div>
        `;
    });
}

        // Renders small thumbnail previews in the Admin Inventory Panel
        function populateInventoryControlTable() {
            const tbody = document.getElementById('inventory-table-body');
            tbody.innerHTML = "";
            systemProducts.forEach(p => {
                tbody.innerHTML += `
                    <tr>
                        <td>
                            <img src="${p.imgUrl}" alt="${p.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;">
                        </td>
                        <td><strong>${p.name}</strong><br><small style="color:#7f8c8d;">Internal Key Reference: ${p.id}</small></td>
                        <td>₦${p.price.toLocaleString()}</td>
                        <td><input type="number" value="${p.stock}" onchange="modifyProductStockValue('${p.id}', this.value)" style="width:70px; padding:0.25rem;"> Units</td>
                        <td>
                            <button onclick="modifyProductPriceValuePrompt('${p.id}')" class="btn btn-sm btn-secondary">Alter Price</button>
                            <button onclick="purgeProductNodeFromInventory('${p.id}')" class="btn btn-sm btn-danger">Scrub Item</button>
                        </td>
                    </tr>
                `;
            });
        }

        // Updated Admin "Add New Product" form integration to support image links
        function handleAddNewProduct(e) {
            e.preventDefault();
            const nameStr = document.getElementById('add-p-name').value;
            const priceVal = parseFloat(document.getElementById('add-p-price').value);
            const stockVal = parseInt(document.getElementById('add-p-stock').value);
            
            // Re-purposing the old text field as an image URL field
            const imgUrlStr = document.getElementById('add-p-icon').value; 
            const internalGenKey = "P" + (systemProducts.length + 1);

            systemProducts.push({ 
                id: internalGenKey, 
                name: nameStr, 
                price: priceVal, 
                stock: stockVal, 
                imgUrl: imgUrlStr || "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=400&q=80" 
            });
            
            logEventStreamNotification(`Catalog Expansion: Injected item ${internalGenKey}: [${nameStr}]`);
            
            document.getElementById('add-p-name').value = "";
            document.getElementById('add-p-price').value = "";
            
            populateInventoryControlTable();
            renderClientProductsCatalog();
        }

        // Core Initialization Run-loop Lifecycle Entry Vector
        window.onload = function() {
            renderClientProductsCatalog();
            updateCartCounterBadge();
        };

        // RENDER INVENTORY INTERFACES FOR CLIENT WEB SPACE DISPLAY
        function renderClientProductsCatalog() {
            const clientGrid = document.getElementById("clientProductsGrid");
            clientGrid.innerHTML = "";
            systemProducts.forEach(prod => {
                clientGrid.innerHTML += `
                    <div class="product-card">
                        <div class="product-image">${prod.icon}</div>
                        <h3 style="padding:0.5rem; font-size:1rem;">${prod.name}</h3>
                        <p style="color: var(--primary); font-weight: bold; margin-bottom:0.5rem;">₦${prod.price.toLocaleString()}</p>
                        <p style="font-size:0.8rem; color:#7f8c8d; margin-bottom:1rem;">Available Stock: ${prod.stock} Units</p>
                        <button class="btn btn-sm" onclick="addProductToCartStructure('${prod.name}', ${prod.price})">Add Item to Cart Array</button>
                    </div>
                `;
            });
        }

        // NAVIGATION SWITCH DRIVER: FRONT-END CLIENT SPACE PANELS
        function showClientPage(pageId) {
            document.querySelectorAll('#client-layout-container .page').forEach(p => p.classList.remove('active'));
            document.querySelectorAll('header nav a').forEach(a => a.classList.remove('active'));
            
            const target = document.getElementById(pageId);
            if(target) target.classList.add('active');
            
            const navLink = document.getElementById(`nav-${pageId}`);
            if(navLink) navLink.classList.add('active');

            if(pageId === 'cart') rebuildCartTableLayoutGrid();
            window.scrollTo(0, 0);
        }

        // NAVIGATION SWITCH DRIVER: ADMIN BACK-END CONTROL SUITE SIDEBAR ROUTER
        function showAdminSection(sectionId) {
            document.querySelectorAll('.admin-main .page').forEach(p => p.classList.remove('active'));
            document.querySelectorAll('.sidebar-menu .sidebar-item a').forEach(a => a.classList.remove('active'));
            
            const target = document.getElementById(sectionId);
            if(target) target.classList.add('active');
            
            const navLink = document.getElementById(`aside-${sectionId}`);
            if(navLink) navLink.classList.add('active');

            // Hook data updates onto viewing corresponding admin panel blocks directly
            if(sectionId === 'adm-overview') recalculateDashboardMetrics();
            if(sectionId === 'adm-orders') populateMasterOrdersControlGridTable();
            if(sectionId === 'adm-products') populateInventoryControlTable();
            if(sectionId === 'adm-customers') populateCustomersDatabaseTable();
            if(sectionId === 'adm-tracking') populateLogisticsLiveTrackingTable();
            if(sectionId === 'adm-payments') populatePaymentLedgerTable();
            if(sectionId === 'adm-messages') populateInboundMessagesTable();
            
            window.scrollTo(0, 0);
        }

        // ADD DATA NODE INTO SHOPPING CART ENGINE BLOCK SYSTEM
        function addProductToCartStructure(name, price) {
            if(cart[name]) {
                cart[name].qty += 1;
            } else {
                cart[name] = { price: price, qty: 1 };
            }
            updateCartCounterBadge();
            logEventStreamNotification(`Item element matching entry label [${name}] was attached to local cookie cart cache bucket successfully.`);
        }

        function updateCartCounterBadge() {
            let total = 0;
            for(let key in cart) { total += cart[key].qty; }
            document.getElementById('cart-count').innerText = total;
        }

        function rebuildCartTableLayoutGrid() {
            const tbody = document.getElementById('cart-table-body');
            tbody.innerHTML = "";
            let sum = 0;
            for(let key in cart) {
                let cost = cart[key].price * cart[key].qty;
                sum += cost;
                tbody.innerHTML += `<tr><td>${key}</td><td>${cart[key].qty} Items</td><td>₦${cost.toLocaleString()}</td></tr>`;
            }
            if(Object.keys(cart).length === 0) {
                tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;">Local application cart context cache is currently vacant.</td></tr>`;
            }
            document.getElementById('cart-total').innerText = `₦${sum.toLocaleString()}`;
        }

        function goToCheckout() {
            if(Object.keys(cart).length === 0) {
                alert("Cannot direct transaction flow onto target checkpoint parameters while cart capacity reads null empty.");
                return;
            }
            showClientPage('checkout');
        }

        // CORE ORDER PIPELINE EXECUTION HANDLER ENGINE CONTEXT
        function processCheckout(e) {
            e.preventDefault();
            let summary = [];
            let totalSum = 0;
            for(let item in cart) {
                summary.push(`${item} (x${cart[item].qty})`);
                totalSum += cart[item].price * cart[item].qty;
                
                // Adjust mock item stock level limits
                let matchProd = systemProducts.find(p => p.name === item);
                if(matchProd) { matchProd.stock = Math.max(0, matchProd.stock - cart[item].qty); }
            }

            const clientEmail = document.getElementById('cust-email').value;
            const clientName = document.getElementById('cust-name').value;
            const clientPhone = document.getElementById('cust-phone').value;

            // Manage automated instantiation customer registration check parameters
            let customerNode = systemCustomers.find(c => c.email === clientEmail);
            if(!customerNode) {
                customerNode = { id: `CUST-${nextCustomerId++}`, name: clientName, email: clientEmail, phone: clientPhone, ordersCount: 0, status: "Active" };
                systemCustomers.push(customerNode);
                logEventStreamNotification(`New Unique Customer Data profile pipeline initialized: User entry ID ${customerNode.id}`);
            }
            customerNode.ordersCount += 1;

            const orderIdFormatted = String(nextOrderId++).padStart(3, '0');
            const targetNewCreatedOrder = {
                id: orderIdFormatted,
                customerName: clientName,
                customerEmail: clientEmail,
                phone: clientPhone,
                address: document.getElementById('cust-address').value,
                products: summary.join(', '),
                paymentMethod: document.getElementById('cust-payment').value,
                status: "Pending",
                deliveryDate: "Pending Update",
                totalCost: totalSum
            };

            systemOrders.push(targetNewCreatedOrder);
            logEventStreamNotification(`Transactional Node created. Order Code Record ID Registered: #${orderIdFormatted} for Capital Volume sum ₦${totalSum}`);

            // Wipe checkout states out completely
            cart = {};
            updateCartCounterBadge();
            document.getElementById('checkout-form').reset();

            alert(`Order Created Successfully!\nTracking Reference Identification Key Code is: ${orderIdFormatted}`);
            document.getElementById('track-id-input').value = orderIdFormatted;
            showClientPage('tracking');
            trackOrder();
        }

        // END USER LOGISTICS MILESTONE TRACKING SEARCH ENQUIRY DISPATCHER
        function trackOrder() {
            const inputId = document.getElementById('track-id-input').value.trim();
            const box = document.getElementById('status-container');
            const txt = document.getElementById('track-status-text');

            if(!inputId) { alert("Please specify target Order code query key value."); return; }
            const match = systemOrders.find(o => o.id === inputId);

            box.style.display = "block";
            if(match) {
                txt.innerHTML = `<span class="badge ${getStatusBadgeColorClass(match.status)}">${match.status}</span>`;
            } else {
                txt.innerHTML = `<span style="color:var(--primary);">Target Order identification data key parameters not located inside system cache.</span>`;
            }
        }

        function getStatusBadgeColorClass(status) {
            switch(status) {
                case 'Pending': return 'bg-pending';
                case 'Confirmed': return 'bg-confirmed';
                case 'Picked Up': return 'bg-picked';
                case 'Out for Delivery': return 'bg-out';
                case 'Delivered': return 'bg-delivered';
                case 'Cancelled': return 'bg-cancelled';
                default: return 'bg-pending';
            }
        }

        // CONTACT SUBMISSION HANDLER
        function handleContactSubmission(e) {
            e.preventDefault();
            systemMessages.push({
                name: document.getElementById('cont-name').value,
                email: document.getElementById('cont-email').value,
                msg: document.getElementById('cont-msg').value,
                date: new Date().toLocaleDateString()
            });
            alert("Your corporate communication message block has successfully traversed to the incoming system administrative view desk.");
            logEventStreamNotification(`Inbound Contact Desk Message captured from origin entity ${document.getElementById('cont-email').value}`);
            document.getElementById('cont-msg').value = "";
        }

        // ==================== AUTHENTICATION FRAMEWORK (SIGN-IN & LOGIN ENGINE) ====================
    // ==================== AUTHENTICATION FRAMEWORK (CONNECTED TO PHP BACKEND) ====================
function handleAdminSignUp(event) {
    event.preventDefault();
    
    // Get form text field values from the HTML inputs
    const nameValue = document.getElementById('sig-name').value;
    const emailValue = document.getElementById('sig-email').value;
    const passValue = document.getElementById('sig-pass').value;

    // Package data parameters using the exact keys your PHP file is looking for
    const formData = new URLSearchParams();
    formData.append('admin_name', nameValue);
    formData.append('admin_email', emailValue);
    formData.append('admin_password', passValue);

    // Ship the payload to insert.php in the background
    fetch('insert.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString()
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message);
        if(data.status === 'success') {
            location.reload();
        }
    })
    .catch(error => console.error('Error:', error));
}

        function handleAdminLogin(e) {
            e.preventDefault();
            const email = document.getElementById('log-email').value;
            const pass = document.getElementById('log-pass').value;

            const matchAdmin = systemAdmins.find(a => a.email === email && a.pass === pass);

            if(matchAdmin) {
                activeAdminSessionUser = matchAdmin;
                logEventStreamNotification(`Administrative profile access granted via secure verification layer for user token payload: [${email}]`);
                
                // Update Admin Profiles Metadata Blocks Views
                document.getElementById('profile-admin-name').innerText = matchAdmin.name;
                document.getElementById('profile-admin-email').innerText = matchAdmin.email;

                // Bootstrap Application Layout Switch Rendering Context Changes
                document.getElementById('client-layout-container').style.display = "none";
                document.getElementById('admin-layout-container').style.display = "block";

                showAdminSection('adm-overview');
            } else {
                alert("Security Error Token mismatch. Verification parameters matching inputted credentials failed verification challenge validation routines.");
            }
        }

        function logoutAdminPortal() {
            activeAdminSessionUser = null;
            logEventStreamNotification("Administrative operations session securely closed down. Clearing runtime security cache layers.");
            document.getElementById('admin-layout-container').style.display = "none";
            document.getElementById('client-layout-container').style.display = "flex";
            showClientPage('home');
        }

        // ==================== ADMINISTRATIVE BACKEND DATA RENDERING SERVICES ====================
        
        // RECALCULATE & INJECT OVERVIEW DASHBOARD METRIC COUNTERS
        function recalculateDashboardMetrics() {
            document.getElementById('stat-total-orders').innerText = systemOrders.length;
            document.getElementById('stat-pending-orders').innerText = systemOrders.filter(o => o.status === 'Pending').length;
            document.getElementById('stat-processing-orders').innerText = systemOrders.filter(o => o.status === 'Confirmed' || o.status === 'Picked Up' || o.status === 'Out for Delivery').length;
            document.getElementById('stat-delivered-orders').innerText = systemOrders.filter(o => o.status === 'Delivered').length;
            document.getElementById('stat-cancelled-orders').innerText = systemOrders.filter(o => o.status === 'Cancelled').length;
            document.getElementById('stat-total-customers').innerText = systemCustomers.length;
            document.getElementById('stat-total-products').innerText = systemProducts.length;

            let totalRev = systemOrders.filter(o => o.status === 'Delivered').reduce((sum, current) => sum + current.totalCost, 0);
            document.getElementById('stat-total-revenue').innerText = `₦${totalRev.toLocaleString()}`;
        }

        // BUILD MASTER OPERATIONS ORDERS MANAGEMENT PANEL
        function populateMasterOrdersControlGridTable() {
            const tbody = document.getElementById('master-orders-table-body');
            tbody.innerHTML = "";
            systemOrders.forEach(o => {
                tbody.innerHTML += `
                    <tr>
                        <td><strong>#${o.id}</strong></td>
                        <td>${o.customerName}</td>
                        <td>${o.phone}</td>
                        <td><small>${o.address}</small></td>
                        <td><small>${o.products}</small></td>
                        <td>${o.paymentMethod}</td>
                        <td><span class="badge ${getStatusBadgeColorClass(o.status)}">${o.status}</span></td>
                        <td><small>${o.deliveryDate}</small></td>
                        <td>
                            <select onchange="modifyOrderStatusState('${o.id}', this.value)" style="padding:0.2rem; font-size:0.75rem; width:auto;">
                                <option value="" disabled selected>Update Step</option>
                                <option value="Pending">Pending 🟡</option>
                                <option value="Confirmed">Confirmed 🔵</option>
                                <option value="Picked Up">Picked Up 🟠</option>
                                <option value="Out for Delivery">Out for Delivery 🟣</option>
                                <option value="Delivered">Delivered 🟢</option>
                                <option value="Cancelled">Cancelled 🛑</option>
                            </select>
                            <button onclick="deleteOrderDataNode('${o.id}')" class="btn btn-sm btn-danger" style="padding:0.15rem 0.3rem; font-size:0.7rem; margin-top:0.25rem; display:block; width:100%;">Delete</button>
                        </td>
                    </tr>
                `;
            });
            if(systemOrders.length === 0) {
                tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; color:#95a5a6;">No master order datasets available inside memory space arrays.</td></tr>`;
            }
        }

        function modifyOrderStatusState(id, nextStatus) {
            const match = systemOrders.find(o => o.id === id);
            if(match) {
                match.status = nextStatus;
                if(nextStatus === 'Delivered') { match.deliveryDate = new Date().toLocaleDateString(); }
                logEventStreamNotification(`Order Parameter Override: Shipment tracking ID #${id} mapped to configuration state value [${nextStatus}]`);
                populateMasterOrdersControlGridTable();
            }
        }

        function deleteOrderDataNode(id) {
            if(confirm(`Purge order metadata instance matching identifier payload #${id} from local running system memory array?`)) {
                systemOrders = systemOrders.filter(o => o.id !== id);
                logEventStreamNotification(`Destructive Deletion Call: Order Reference entry #${id} scrubbed out.`);
                populateMasterOrdersControlGridTable();
            }
        }

        // BUILD INVENTORY SYSTEM AND PRODUCTS MANAGEMENT CONTROLLER
        function populateInventoryControlTable() {
            const tbody = document.getElementById('inventory-table-body');
            tbody.innerHTML = "";
            systemProducts.forEach(p => {
                tbody.innerHTML += `
                    <tr>
                        <td style="font-size:1.5rem;">${p.icon}</td>
                        <td><strong>${p.name}</strong><br><small style="color:#7f8c8d;">Internal Key Reference: ${p.id}</small></td>
                        <td>₦${p.price.toLocaleString()}</td>
                        <td><input type="number" value="${p.stock}" onchange="modifyProductStockValue('${p.id}', this.value)" style="width:70px; padding:0.25rem;"> Units</td>
                        <td>
                            <button onclick="modifyProductPriceValuePrompt('${p.id}')" class="btn btn-sm btn-secondary">Alter Price</button>
                            <button onclick="purgeProductNodeFromInventory('${p.id}')" class="btn btn-sm btn-danger">Scrub Item</button>
                        </td>
                    </tr>
                `;
            });
        }

        function handleAddNewProduct(e) {
            e.preventDefault();
            const nameStr = document.getElementById('add-p-name').value;
            const priceVal = parseFloat(document.getElementById('add-p-price').value);
            const stockVal = parseInt(document.getElementById('add-p-stock').value);
            const iconStr = document.getElementById('add-p-icon').value;
            const internalGenKey = "P" + (systemProducts.length + 1);

            systemProducts.push({ id: internalGenKey, name: nameStr, price: priceVal, stock: stockVal, icon: iconStr });
            logEventStreamNotification(`Catalog Expansion: Injected internal item configuration code ${internalGenKey} for product node item: [${nameStr}]`);
            
            document.getElementById('add-p-name').value = "";
            document.getElementById('add-p-price').value = "";
            
            populateInventoryControlTable();
            renderClientProductsCatalog();
        }

        function modifyProductStockValue(id, nextVal) {
            const p = systemProducts.find(prod => prod.id === id);
            if(p) {
                p.stock = parseInt(nextVal);
                logEventStreamNotification(`Inventory Shift: Product reference ID ${id} available quantities re-aligned to level [${nextVal}] units.`);
                renderClientProductsCatalog();
            }
        }

        function modifyProductPriceValuePrompt(id) {
            const p = systemProducts.find(prod => prod.id === id);
            if(p) {
                let inputPrice = prompt(`Establish new base currency cost projection amount for product node label item [${p.name}]:`, p.price);
                if(inputPrice && !isNaN(inputPrice)) {
                    p.price = parseFloat(inputPrice);
                    logEventStreamNotification(`Pricing Shift: Value basis mapping recalculation configured for SKU reference code ${id} set matching limit: ₦${p.price}`);
                    populateInventoryControlTable();
                    renderClientProductsCatalog();
                }
            }
        }

        function purgeProductNodeFromInventory(id) {
            if(confirm("Confirm destructive erasure of selected product item node from enterprise data arrays registry catalog context?")) {
                systemProducts = systemProducts.filter(prod => prod.id !== id);
                logEventStreamNotification(`Catalog Shrink: Target structural product reference node ID code ${id} permanently dropped.`);
                populateInventoryControlTable();
                renderClientProductsCatalog();
            }
        }

        // POPULATE REGISTERED USERS DIRECTORY VIEW TABLE
        function populateCustomersDatabaseTable() {
            const tbody = document.getElementById('customer-table-body');
            tbody.innerHTML = "";
            systemCustomers.forEach(c => {
                tbody.innerHTML += `
                    <tr>
                        <td><code>${c.id}</code></td>
                        <td><strong>${c.name}</strong></td>
                        <td>${c.email}</td>
                        <td>${c.phone}</td>
                        <td>${c.ordersCount} Submissions</td>
                        <td>
                            <button onclick="toggleCustomerPermissionStatusState('${c.id}')" class="btn btn-sm ${c.status === 'Active' ? 'btn-secondary' : 'btn-danger'}" style="width:90px;">
                                ${c.status}
                            </button>
                        </td>
                    </tr>
                `;
            });
            if(systemCustomers.length === 0) {
                tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#95a5a6;">Directory Database file contains 0 records entries fields.</td></tr>`;
            }
        }

        function toggleCustomerPermissionStatusState(id) {
            const targetCustomer = systemCustomers.find(c => c.id === id);
            if(targetCustomer) {
                targetCustomer.status = (targetCustomer.status === 'Active') ? 'Blocked' : 'Active';
                logEventStreamNotification(`Customer Security Access Flag Modification: Profile entry ${id} state parameter shifted to value state [${targetCustomer.status}]`);
                populateCustomersDatabaseTable();
            }
        }

        // POPULATE ROUTING LOGISTICS CONTROL MONITOR TELEMETRY TABLE
        function populateLogisticsLiveTrackingTable() {
            const tbody = document.getElementById('tracking-system-table-body');
            tbody.innerHTML = "";
            systemOrders.forEach(o => {
                tbody.innerHTML += `
                    <tr>
                        <td>Order Tracking Node Reference: <strong>#${o.id}</strong></td>
                        <td><small>${o.address}</small></td>
                        <td>
                            <div style="display:flex; gap:0.25rem; flex-wrap:wrap;">
                                <span class="badge ${o.status === 'Pending' ? 'bg-pending' : 'btn-secondary'}" style="opacity:${o.status === 'Pending' ? 1 : 0.3};">Pending 🟡</span>
                                <span class="badge ${o.status === 'Confirmed' ? 'bg-confirmed' : 'btn-secondary'}" style="opacity:${o.status === 'Confirmed' ? 1 : 0.3};">Confirmed 🔵</span>
                                <span class="badge ${o.status === 'Picked Up' ? 'bg-picked' : 'btn-secondary'}" style="opacity:${o.status === 'Picked Up' ? 1 : 0.3};">Picked Up 🟠</span>
                                <span class="badge ${o.status === 'Out for Delivery' ? 'bg-out' : 'btn-secondary'}" style="opacity:${o.status === 'Out for Delivery' ? 1 : 0.3};">Out for Delivery 🟣</span>
                                <span class="badge ${o.status === 'Delivered' ? 'bg-delivered' : 'btn-secondary'}" style="opacity:${o.status === 'Delivered' ? 1 : 0.3};">Delivered 🟢</span>
                            </div>
                        </td>
                    </tr>
                `;
            });
            if(systemOrders.length === 0) {
                tbody.innerHTML = `<tr><td colspan="3" style="text-align:center; color:#95a5a6;">No logistics tracking records detected currently tracking inside live pipelines map.</td></tr>`;
            }
        }

        // POPULATE BANK CAPITAL VAULT SETTLEMENT LEDGER TRACE LOGS
        function populatePaymentLedgerTable() {
            let settledCount = systemOrders.filter(o => o.status === 'Delivered').length;
            let unpaidCount = systemOrders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length;
            
            document.getElementById('pay-settled-count').innerText = settledCount + " Transacted Clearances";
            document.getElementById('pay-unpaid-count').innerText = unpaidCount + " Open Receivables Tab Entries";

            const tbody = document.getElementById('payment-table-body');
            tbody.innerHTML = "";
            systemOrders.forEach(o => {
                let clearanceStateLabel = (o.status === 'Delivered') ? '<span class="badge bg-delivered">Remittance Settled Clear</span>' : (o.status === 'Cancelled' ? '<span class="badge bg-cancelled">Cancelled Void</span>' : '<span class="badge bg-pending">Pending Delivery In-Route Collection</span>');
                tbody.innerHTML += `
                    <tr>
                        <td><code>TRX-ORD-${o.id}</code></td>
                        <td><strong>${o.customerName}</strong><br><small>${o.customerEmail}</small></td>
                        <td><strong>₦${o.totalCost.toLocaleString()}</strong></td>
                        <td>${o.paymentMethod}</td>
                        <td>${clearanceStateLabel}</td>
                    </tr>
                `;
            });
        }

        // POPULATE CORPORATE INBOUND INQUIRIES DESK FEED INBOX PANELS
        function populateInboundMessagesTable() {
            const tbody = document.getElementById('messages-table-body');
            tbody.innerHTML = "";
            systemMessages.forEach((m, index) => {
                tbody.innerHTML += `
                    <tr>
                        <td><strong>${m.name}</strong></td>
                        <td><code>${m.email}</code></td>
                        <td><blockquote style="background:#f8f9fa; padding:0.5rem; font-style:italic; border-left:2px solid var(--primary); font-size:0.8rem;">"${m.msg}"</blockquote></td>
                        <td><small>${m.date}</small></td>
                        <td>
                            <button onclick="alert('Inbound relay reply communication channel hook simulated successfully to channel destination: ${m.email}')" class="btn btn-sm">Draft Relay Reply</button>
                            <button onclick="systemMessages.splice(${index}, 1); populateInboundMessagesTable(); logEventStreamNotification('Inbound communication item popped out of tracking sequence array list.');" class="btn btn-sm btn-danger">Drop</button>
                        </td>
                    </tr>
                `;
            });
            if(systemMessages.length === 0) {
                tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#95a5a6;">Inbound communication buffer inbox queue reads 0 files records available.</td></tr>`;
            }
        }

        // RE-INJECT FEEDBACK TRACK ENTRIES LOG EVENT NOTIFICATIONS STREAM
        function logEventStreamNotification(logMessageTextString) {
            const targetContainerElement = document.getElementById('system-notification-event-stream');
            if(targetContainerElement) {
                const ts = new Date().toLocaleTimeString();
                targetContainerElement.innerHTML = `<div style="padding:0.5rem; background:#fff; border:1px solid var(--border); font-size:0.8rem; border-left:4px solid var(--success);"><strong>[${ts} LOG ENTRY ELEMENT]</strong> - ${logMessageTextString}</div>` + targetContainerElement.innerHTML;
            }
        }