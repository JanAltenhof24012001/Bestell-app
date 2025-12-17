function dishesTemplate(foodCategoryIndex,foodCategoryNameIndex, FOOD_CATEGORY_NAME_REF) {
    let priceWithComma = (MENU[foodCategoryIndex][FOOD_CATEGORY_NAME_REF[foodCategoryIndex]][foodCategoryNameIndex].price.toString().replace(".",","))
    
    return `<div class="dish-box">
                <div class="dish-infos">
                    <h3>${MENU[foodCategoryIndex][FOOD_CATEGORY_NAME_REF[foodCategoryIndex]][foodCategoryNameIndex].name}</h3>
                    <p>${MENU[foodCategoryIndex][FOOD_CATEGORY_NAME_REF[foodCategoryIndex]][foodCategoryNameIndex].description}</p>
                    <p class="price">${priceWithComma}$</p>
                </div>
                <button class="menu-button" onclick ="putItemsToBasket(${foodCategoryIndex}, '${FOOD_CATEGORY_NAME_REF[foodCategoryIndex]}' ,${foodCategoryNameIndex})" aria-label="Put Item into Basket">+</button>
            </div>`
}

function shoppingCartTemplate(basketIndex, foodCategory, foodCategoryName, index) {
    let priceWithComma = ((BASKET[basketIndex].price * BASKET[basketIndex].amountInBasket).toString().replace(".",","))
    
    return `<div class="shopping-cart-items">
                <h3>${BASKET[basketIndex].name}</h3>
                    <div class="shopping-cart-ammount">
                        <button class="basket-amount-button" onclick ="decreaseAmountInBasket(${basketIndex}, ${foodCategory}, '${foodCategoryName}', ${index})" aria-label="decrease amount to order">-</button>
                        <p>${BASKET[basketIndex].amountInBasket}x</p>
                        <button class="basket-amount-button"  onclick ="addAmountInBasket(${basketIndex}, ${foodCategory}, '${foodCategoryName}', ${index})" aria-label="increase amount to order">+</button>
                        <p>${priceWithComma}$</p>
                        <button class="basket-amount-button" onclick="removeItemfromBasket(${basketIndex}, ${foodCategory}, '${foodCategoryName}', ${index})"><img class="basket-trash" src="./assets/delete_50dp_E3E3E3_FILL0_wght400_GRAD0_opsz48.svg" alt="trashcan" aria-label="remove item from basket"></button>
                    </div>
            </div>`
}

function emptyBasketMessageTemplate() {
    return `<p class="empty-basket-message">Choose an Item from the Menu to put in your Shopping Basket</p>`
}

function accumilatedCostTemplate() {
    return `<table class="cost-summary">
                <tr>
                    <th class="cost-title">Subtotal</th>
                    <th class="cost-amount">${subTotal()}$</th>
                </tr>
                <tr>
                    <th class="cost-title">Delivery Fee</th>
                    <th class="cost-amount">5$</th>
                </tr>
                <tr>
                    <th class="cost-title">Total</th>
                    <th class="cost-amount">${(totalAmount())}$</th>
                </tr>`
}

function responsiveBasketButtonTemplate(totalAmount) {
    return `Shopping Basket ${totalAmount}$`;
}

function orderButtonTemplate() {
    return `<button class="order-button" onclick="openConfirmationDialog()" aria-haspopup="dialog" aria-controls="confirm_dialog">
            Confirm Order
            </button>`
}