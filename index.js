
       
        const buyButtons = document.querySelectorAll('.button-block button'); 
    const cartCount = document.getElementById('cart-count');
    let itemsInCart = 0;

    buyButtons.forEach(button => {
        button.addEventListener('click', () => {
            itemsInCart++;
            cartCount.textContent = itemsInCart;

            
            button.textContent = 'Added ✓';
            button.style.backgroundColor = '#28a745';

            setTimeout(() => {
                button.textContent = 'Buy Now';
                button.style.backgroundColor = '#007bff';
            }, 1500);
        });
    });

   
    const stars = document.querySelectorAll('.stars span');
stars.forEach(star => {
    star.addEventListener('click', () => {
        const rating = star.getAttribute('data-star');
        stars.forEach(s => {
            s.classList.remove('active');
            if (s.getAttribute('data-star') <= rating) {
                s.classList.add('active');
            }
        });
    });
    });
    
