function calculateInvoice(customerName, tax = 10, ...prices){
    const subTotal = prices.reduce((sum, price)=> { 
        return sum + price;
    }, 0)

    const taxAmount = subTotal * tax / 100;
    const finalPrice = subTotal + taxAmount;
    return {
        customerName,
        subTotal,
        taxAmount,
        finalPrice
    };

   
}




const invoice = calculateInvoice(
    "sadra",
    9,
    100,
    200,
    300

);

console.log(invoice);
