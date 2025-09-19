const taskForm = document.querySelector("#budget-submit")
const row = document.querySelector(".form-group");
const full = document.querySelector(".row ");
const expense = document.querySelector("#expense-form");
const expenseinput = document.querySelector("#expense-input");
const expenseamount = document.querySelector("#expense");
const rows = document.querySelector("#budget-form");
const input = document.querySelector("#budget-amount");
const inputsecond = document.querySelector("#amount-input");
const budget = document.querySelector("#budget-input");
const price = document.querySelector(".asimraza");
const pluse = document.querySelector(".budget");

console.log(full);

rows.addEventListener("submit", usman)

function usman(event) {
  event.preventDefault();
  const asim = input.value
  const inputValue = budget.value



  if (inputValue === "") {
    alert("Please enter a task");
    return;
  }


  const li = document.createElement("span");
  li.className = "collection-item";
  li.innerHTML = ` <span id="budget-amount">${inputValue}</span>`;
  input.appendChild(li);


}
// function calculateTotal() {
//   console.log("calculateTotal");

//   const cartRows = document.querySelectorAll("#budget-input ");

//   let total = 0;
//   const cartPrice = document.querySelector("#budget-input").innerText;
//   const cartQty = document.querySelector("#budget-amount").value;
//   total += parseFloat(cartPrice);



// }
expense.addEventListener('submit', usman)
function usman
  (event) {

  event.preventDefault()
  const input = inputsecond.value
  const input1 = expenseinput.value
  const expense = document.querySelector("#expense")


  if (input === "") {
    alert("please fill the Expense Amount");
    return;
  }
  if (input1 === "") {
    alert("please fill the Expense");
    return;
  }
  const li = document.createElement("div");
  li.className = "expense-item d-flex justify-content-between align-items-baseline";
  li.innerHTML = `    <div
                    class="expense-item d-flex justify-content-between align-items-baseline"
                  >
                    <h6 class="expense-title mb-0 text-uppercase list-item">
                    ${input1}
                    </h6>
                    <h5 class="expense-amount mb-0 list-item"> ${input}</h5>

                    <div class="expense-icons list-item">
                      <a href="#" class="delete-icon" data-id="${expense.id}">
                        <i class="fas fa-trash"></i>
                      </a>
                    </div>
                  </div>`;
  price.appendChild(li);
}


price.addEventListener("click", deleteTask)
function deleteTask(event) {
  event.preventDefault();
  if (event.target.className === "fas fa-trash") {
    if (confirm("Are you sure you want to delete this task?")) {
      event.target.parentElement.parentElement.parentElement.parentElement.remove()
      console.log("working fine");
    }
  }
  console.log(event.target, "event.target");
}

// full.addEventListener('cheak', plusebudget)
// function plusebudget(event) {
//   event.target
//   console.log(event.target);

//   const input9 = inputsecond.value
//   const span = document.createElement("span");
//   span.className = "raza";
//   span.innerHTML = ` <span id="budget-amount">${input}</span>`;
//   input9.appendChild("#expense");
// }

full.addEventListener('cheak', budget)
function ali(e) {
  e.target
  const input9 = inputsecond.value
  console.log(input9, "input9");

  const span = document.createElement("span");
  span.className = "raza";
  span.innerHTML = ` <span id="budget-amount">${input}</span>`;
  input9.appendChild("#expense-amount");


}

