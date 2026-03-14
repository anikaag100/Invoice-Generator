document.addEventListener('DOMContentLoaded', () => {
    const invoiceBody = document.getElementById('invoice-body');
    const addRowBtn = document.getElementById('add-row-btn');
    const subtotalElement = document.getElementById('subtotal');
    const taxElement = document.getElementById('tax');
    const grandTotalElement = document.getElementById('grand-total');
    const printBtn = document.getElementById('print-btn');

    // Auto-fill today's date in Indian Format (DD/MM/YYYY)
    const dateSpan = document.getElementById('current-date');
    const today = new Date();
    dateSpan.textContent = today.toLocaleDateString('en-IN');

    // Function to calculate totals with GST
    function calculateTotal() {
        let subtotal = 0;
        const rows = invoiceBody.querySelectorAll('tr');

        rows.forEach(row => {
            const qty = parseFloat(row.querySelector('.qty').value) || 0;
            const price = parseFloat(row.querySelector('.price').value) || 0;
            const total = qty * price;
            
            row.querySelector('.row-total').textContent = total.toFixed(2);
            subtotal += total;
        });

        // Calculate 18% GST
        const taxRate = 0.18;
        const taxAmount = subtotal * taxRate;
        const grandTotal = subtotal + taxAmount;

        // Update the screen
        subtotalElement.textContent = subtotal.toFixed(2);
        taxElement.textContent = taxAmount.toFixed(2);
        grandTotalElement.textContent = grandTotal.toFixed(2);
    }

    // Function to add a new row
    function addRow() {
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
            <td><input type="text" placeholder="E.g., Web Development Services"></td>
            <td><input type="number" class="qty" value="1" min="1"></td>
            <td><input type="number" class="price" value="0.00" min="0" step="100"></td>
            <td class="row-total">0.00</td>
            <td class="hide-on-print"><button class="btn remove-btn">X</button></td>
        `;

        const inputs = tr.querySelectorAll('input[type="number"]');
        inputs.forEach(input => {
            input.addEventListener('input', calculateTotal);
        });

        const removeBtn = tr.querySelector('.remove-btn');
        removeBtn.addEventListener('click', () => {
            tr.remove();
            calculateTotal(); 
        });

        invoiceBody.appendChild(tr);
    }

    // Event Listeners
    addRowBtn.addEventListener('click', addRow);
    printBtn.addEventListener('click', () => window.print());

    // Start with one empty row
    addRow();
});