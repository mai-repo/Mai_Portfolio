class Navbar extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });

        fetch('navbar.html')
            .then(response => response.text())
            .then(html => {
                this.shadowRoot.innerHTML = html;

                const collapseButton = this.shadowRoot.querySelector('#menu-button');
                const navLinks = this.shadowRoot.querySelector('#navlinks');

                collapseButton.addEventListener('click', () => {
                    const isOpen = navLinks.classList.toggle('open');
                    collapseButton.setAttribute('aria-expanded', isOpen);
                });
            })
            .catch(error => {
                console.error('Error loading navbar:', error);
            });
    }
}

customElements.define('navbar-component', Navbar);