
    let currentPage = 0; // Track the current page number

    const facultyMember = document.querySelector('.faculty-member');
    const book = document.querySelector('.book');

    // Function to turn the page
    facultyMember.addEventListener('click', () => {
        if (currentPage < 10) {
            currentPage++;
            book.style.transform = `rotateY(${currentPage * -18}deg)`; // Adjust the rotation based on page number
        }
    });

