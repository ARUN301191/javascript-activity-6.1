// Initialize an empty array
let array = [];

// Function to add element to the start or end of the array
function addElement(position) {
    const elementInput = document.getElementById("elementInput").value.trim()

    if (elementInput === '') {
        alert('Please enter a valid element');
        return;
    }
    if (position === 'first') {
        array.unshift(elementInput);
    } else if (position === 'last') {
        array.push(elementInput);
    } else {
        alert('Invalid add position');
        return;
    }

    displayArray();
    document.getElementById("elementInput").value = '';
}

// Function to remove element from the beginning or end of the array
function removeElement(type) {

// Checking if value and type is the same
// Is the length of the array exactly equal to 0?
    if (array.length === 0) {

// If not the same an alert message will appear
        alert('Array is empty.');
        return;
    }

    switch (type) {
        case 'first':
    // array.shift removes the first element
            array.shift();
    // break tells the switch to stop here
            break;
        case 'last':
    // array.pop removes the last element
            array.pop();
    // break tells the switch to stop here
            break;
        default:
            alert('Invalid operation')

    }
    displayArray();
}

// Removing element by index number
function removeElementByIndex(index) {
    index = Number(index);

    if (isNaN(index) || index < 0 || index >= array.length) {
        alert('Invalid index');
        return;
    }
    array.splice(index, 1);

    displayArray();
}
// Function to display array elements
function displayArray() {
    const arrayContainer = document.getElementById('arrayElements');
    arrayContainer.innerHTML = '';

    if (array.length === 0) {
    arrayContainer.classList.remove('active'); // remove styling if empty
    return;
    }

    arrayContainer.classList.add('active'); // add styling if not empty

    array.forEach((element, index) => {
        const elementDiv = document.createElement('div');
        elementDiv.classList.add('array-item'); // individual box styling
        elementDiv.textContent = `Element ${index + 1}: ${element}`;
        arrayContainer.appendChild(elementDiv);
    });
}