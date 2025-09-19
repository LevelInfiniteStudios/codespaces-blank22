// Get references to the input and button (create them if not present)
let input = document.getElementById('urlInput');
if (!input) {
    input = document.createElement('input');
    input.type = 'text';
    input.id = 'urlInput';
    input.placeholder = 'Enter URL';
    document.body.appendChild(input);
}
let button = document.getElementById('saveUrlBtn');
if (!button) {
    button = document.createElement('button');
    button.id = 'saveUrlBtn';
    button.textContent = 'Save URL';
    document.body.appendChild(button);
}

// Load saved URL from localStorage
const savedUrl = localStorage.getItem('savedUrl');
if (savedUrl) {
    input.value = savedUrl;
} else {
    console.error(`error opening: ${'savedUrl'}`); // Default URL
}

// Save URL to localStorage on button click
button.addEventListener('click', function() {
    localStorage.setItem('savedUrl', input.value);
    alert('URL saved!');
});

// Listen for Shift+Q and redirect to saved URL
document.addEventListener('keydown', function(e) {
    if (e.shiftKey && (e.key === 'Q' || e.key === 'q')) {
        const url = localStorage.getItem('savedUrl');
        if (url) {
            window.location.href = url;
        } else {
            alert('No URL saved!');
        }
    }
});