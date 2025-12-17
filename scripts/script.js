const PIZZA_REF = document.getElementById('pizza_dishes')
const PASTA_REF = document.getElementById('pasta_dishes')
const SUSHI_REF = document.getElementById('sushi_dishes')
const BASKET_DIALOG_REF = document.getElementById('basket_dialog')
const CONFIRM_DIALOG_REF = document.getElementById('confirm_dialog')
const BASKET_ITEMS_REF = document.getElementById('basket_items')
const FINISH_ORDER_REF = document.getElementById('finish_order')
const RESPONSIVE_BASKET_ITEMS_REF = document.getElementById('responsive_basket_items')
const RESPONSIVE_FINISH_ORDER_REF = document.getElementById('responsive_finish_order')
const RESPONSIVE_BASKET_BUTTON_REF = document.getElementById('responsive_basket_button')

//renders each Menu Item 
function init() {
    let FOOD_CATEGORY_REF = [PIZZA_REF, PASTA_REF, SUSHI_REF]
    let FOOD_CATEGORY_NAME_REF = ['Pizza', 'Pasta', 'Sushi']
    for (let foodCategoryIndex = 0; foodCategoryIndex < MENU.length; foodCategoryIndex++) {
        for (let foodCategoryNameIndex = 0; foodCategoryNameIndex < MENU[foodCategoryIndex][FOOD_CATEGORY_NAME_REF[foodCategoryIndex]].length; foodCategoryNameIndex++) {
            FOOD_CATEGORY_REF[foodCategoryIndex].innerHTML += dishesTemplate(foodCategoryIndex,foodCategoryNameIndex, FOOD_CATEGORY_NAME_REF)
        }
    }
}

// renders selected Menu Item into the Basket
function putItemsToBasket(foodCategory, foodCategoryName, index) {
    const IS_ITEM_IN_BASKET = MENU[foodCategory][foodCategoryName][index].isInsideBasket
    if (IS_ITEM_IN_BASKET == false) { // if selected Item is not in Basket -> put it in
        pushToBasketArray(foodCategory, foodCategoryName, index)
        renderBasketItems(foodCategory, foodCategoryName, index)
    }
    else if (IS_ITEM_IN_BASKET == true) { // if selected Item is already in Basket -> increase amount of it in basket by 1
        increaseAmountInBasket(foodCategory, foodCategoryName, index);
        renderBasketItems(foodCategory, foodCategoryName, index)
    }
}

function increaseAmountInBasket(foodCategory, foodCategoryName, index) {
    MENU[foodCategory][foodCategoryName][index].amountInBasket = MENU[foodCategory][foodCategoryName][index].amountInBasket + 1;
}

// pushes selected Menu Item into the basket Array
function pushToBasketArray(foodCategory, foodCategoryName, index) {
   BASKET.push(MENU[foodCategory][foodCategoryName][index]);
   MENU[foodCategory][foodCategoryName][index].isInsideBasket = true
   if (MENU[foodCategory][foodCategoryName][index].amountInBasket == 0) { // if item gets removed from basket by reducing the amount to 0 -> resets amount to 1
        MENU[foodCategory][foodCategoryName][index].amountInBasket = MENU[foodCategory][foodCategoryName][index].amountInBasket + 1;
   }
   
}

// renders each Item from basket Array into the basket + price + order button
function renderBasketItems(foodCategory, foodCategoryName, index) {
    BASKET_ITEMS_REF.innerHTML = "";
    RESPONSIVE_BASKET_ITEMS_REF.innerHTML = "";
    if (BASKET.length == 0) { // if no Item is in basket -> show empty basket message
        BASKET_ITEMS_REF.innerHTML += emptyBasketMessageTemplate();
        RESPONSIVE_BASKET_ITEMS_REF.innerHTML += emptyBasketMessageTemplate();
        renderCostandOrderButton();
    }
    else { // if an Item is in the basket, instead show the item
    for (let basketIndex = 0; basketIndex < BASKET.length; basketIndex++) {
        BASKET_ITEMS_REF.innerHTML += shoppingCartTemplate(basketIndex, foodCategory, foodCategoryName, index)
        RESPONSIVE_BASKET_ITEMS_REF.innerHTML += shoppingCartTemplate(basketIndex, foodCategory, foodCategoryName, index)
    }
    renderCostandOrderButton();
    }
}

// renders the accumilated costs and the Order Button
function renderCostandOrderButton() {
    FINISH_ORDER_REF.innerHTML = accumilatedCostTemplate();
    FINISH_ORDER_REF.innerHTML += orderButtonTemplate();
    RESPONSIVE_FINISH_ORDER_REF.innerHTML = accumilatedCostTemplate();
    RESPONSIVE_FINISH_ORDER_REF.innerHTML += orderButtonTemplate();
}

// increase amount of item and render new basket
function addAmountInBasket(basketIndex, foodCategory, foodCategoryName, index) {
    increaseItemAmountInBasket(basketIndex)
    renderBasketItems(foodCategory, foodCategoryName, index)
}


function increaseItemAmountInBasket(basketIndex) {
    if (BASKET[basketIndex].amountInBasket > 7) { // max limit of each item inside of basket  = 8
    
    }
    else {
        BASKET[basketIndex].amountInBasket = BASKET[basketIndex].amountInBasket + 1;
    }
}

// decreases amount of item and render new basket
function decreaseAmountInBasket(basketIndex, foodCategory, foodCategoryName, index) {
    subtractItemAmountInBasket(basketIndex, foodCategory, foodCategoryName, index)
    renderBasketItems(foodCategory, foodCategoryName, index)
}

// reduces amount and/or remove item from basket
function subtractItemAmountInBasket(basketIndex, foodCategory, foodCategoryName, index) {
    BASKET[basketIndex].amountInBasket = BASKET[basketIndex].amountInBasket - 1;
    if (BASKET[basketIndex].amountInBasket < 1) { // if amount of item is below 1 -> remove item from basket
        BASKET[basketIndex].isInsideBasket = false
        BASKET.splice(basketIndex, 1)
        renderBasketItems(foodCategory, foodCategoryName, index)
        if (BASKET.length == 0) { // if no item is inside basket -> remove price and order button
            FINISH_ORDER_REF.innerHTML = "";
            RESPONSIVE_FINISH_ORDER_REF.innerHTML = "";
        }
    }
}

// remove selected Item from basket and reset amount of item to 1
function removeItemfromBasket(basketIndex, foodCategory, foodCategoryName, index) {
    BASKET[basketIndex].isInsideBasket = false
    BASKET[basketIndex].amountInBasket = 1;
    BASKET.splice(basketIndex, 1);
    renderBasketItems(foodCategory, foodCategoryName, index)
    if (BASKET.length == 0) { //if no item is inside of basket -> remove price and order button
            FINISH_ORDER_REF.innerHTML = "";
            RESPONSIVE_FINISH_ORDER_REF.innerHTML = "";
        }
}

// calculates subtotal of Items inside of Basket
function subTotal() {
    let subTotal = 0
    for (let i = 0; i < BASKET.length; i++) {
         subTotal = subTotal + BASKET[i].price * BASKET[i].amountInBasket
        }
        return subTotal.toFixed(2).toString().replace(".",",")
}

// calculates total amount of Items inside of Basket + delivery fee of 5$
function totalAmount() {
    let totalAmount = 0
    for (let i = 0; i < BASKET.length; i++) {
         totalAmount = totalAmount + BASKET[i].price * BASKET[i].amountInBasket
        }
        totalAmount = totalAmount + 5
        updateResponsiveBasketButton(totalAmount.toFixed(2).toString().replace(".",","))
        return totalAmount.toFixed(2).toString().replace(".",",")
    }

// adds the total amount to the responsive basket button
function updateResponsiveBasketButton(totalAmount) {
    RESPONSIVE_BASKET_BUTTON_REF.innerHTML = "";
    RESPONSIVE_BASKET_BUTTON_REF.innerHTML = responsiveBasketButtonTemplate(totalAmount);
    if (BASKET.length == 0) {
        RESPONSIVE_BASKET_BUTTON_REF.innerText = 'Shopping Basket'
    }
}

// opens the responsive Basket
function openResponsiveBasket() {
    BASKET_DIALOG_REF.showModal();
}

// closes the responsive Basket
function closeBasketDialog() {
    BASKET_DIALOG_REF.close();
}

// opens the Order confirmation Dialog and emptys the basket
function openConfirmationDialog() {
    CONFIRM_DIALOG_REF.showModal();
    clearBasket();
}

// empty basket completely when order has been confirmed
function clearBasket() {
    for (let basketIndex = 0; basketIndex < BASKET.length; basketIndex++) {
        BASKET[basketIndex].isInsideBasket = false
        BASKET[basketIndex].amountInBasket = 1;
    }
    BASKET.splice(0, BASKET.length)
    renderBasketItems();
    FINISH_ORDER_REF.innerHTML = "";
    RESPONSIVE_FINISH_ORDER_REF.innerHTML = "";
}

// closes the Order confirmation Dialog
function closeConfirmationDialog() {
    CONFIRM_DIALOG_REF.close();
}







