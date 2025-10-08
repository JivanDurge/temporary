const heading = document.querySelector('h1')
const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body')

buttons.forEach(function (button) {
    button.addEventListener('click', function (e) {
        console.log(e);
        console.log(e.target);

        switch (e.target.id) {
            case 'grey':
                body.style.backgroundColor = 'grey';
                heading.textContent = 'The background color is grey';
                break;
            case 'green':
                body.style.backgroundColor = 'white';
                heading.textContent = 'The background color is white';
                break;
            case 'blue':
                body.style.backgroundColor = 'blue';
                heading.textContent = 'The background color is blue';
                break;
            case 'yellow':
                body.style.backgroundColor = 'yellow';
                heading.textContent = 'The background color is yellow';
                break;

        }

    });

});


