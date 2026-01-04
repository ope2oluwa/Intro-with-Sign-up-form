const form = document.getElementById('notifyForm');
const inputFields = form.querySelectorAll('input');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


const errorColorClass = "border-[hsl(0,100%,74%)]";
const errorTextColorClass = "text-[hsl(0,100%,74%)]";


function clearError(inputElement) {
  // Remove Error Styling
  inputElement.classList.remove(errorColorClass);
  inputElement.classList.remove("placeholder-transparent");
  inputElement.style.backgroundImage = "none";

  // Remove dynamically inserted Error Message
  let errorElement = inputElement.nextElementSibling;
  if (errorElement && errorElement.classList.contains("input-error-message")) {
    errorElement.remove();
  }
}

// 2. Shows new errors (called when validation fails)
function showError(inputElement, message) {
  // 1. Add Error Styling to Input
  inputElement.classList.add(errorColorClass);
  inputElement.classList.add("placeholder-transparent");
  // Add the error icon (using inline style to bypass config issues)
  inputElement.style.backgroundImage = "url('images/icon-error.svg')";
  inputElement.style.backgroundRepeat = "no-repeat";
  inputElement.style.backgroundPosition = "right 1.5rem center";

  // 2. Create or Update Error Message Below Input
  let errorElement = inputElement.nextElementSibling;

  // Check if the next sibling is NOT a pre-existing error message element
  if (
    !errorElement ||
    !errorElement.classList.contains("input-error-message")
  ) {
    errorElement = document.createElement("small");
    // Apply Tailwind classes for styling the message text
    errorElement.classList.add(
      "input-error-message",
      "block",
      "text-right",
      "mt-1",
      "mb-5",
      "text-xs",
      "italic",
      errorTextColorClass
    );
    // Insert the new element right after the input
    inputElement.parentNode.insertBefore(
      errorElement,
      inputElement.nextSibling
    );
  }

  errorElement.textContent = message;
  errorElement.classList.remove("hidden");
}


function validateForm(e){
    e.preventDefault();

    let formIsValid = true;

    inputFields.forEach(input => {
        const value = input.value.trim();
        clearError(input);
        
        if(value === ""){
            const message = `${input.placeholder} cannot be empty.`;
            showError(input, message);
            formIsValid = false;
        }
        else if(input.type === "email" && !emailRegex.test(value)){
            const message = "This is not a valid email address.";
            showError(input, message);
            formIsValid = false;
        }
    });

    if(formIsValid){
        alert("Success, Claiming your free trial!");
        form.reset();
    }
}

form.addEventListener("submit", validateForm);